---
covers:
  - i18n-config.ts
  - src/middlewares/index.ts
  - src/middlewares/localeMiddleware.ts
  - src/middlewares/adminLocaleMiddleware.ts
  - src/middlewares/authPagesMiddleware.ts
  - src/middlewares/helpers/getCookieLocale.ts
  - src/utils/getLocale.ts
  - src/components/layout/LocaleSwitcher.tsx
  - src/actions/saveUserPreferences.ts
  - src/actions/updateUser.ts
  - src/app/api/sign-in/route.ts
  - src/app/api/_sign-up/route.ts
  - src/components/auth/SignInForm/SignInForm.tsx
  - src/components/auth/SignUpForm/SignUpForm.tsx
  - cs-nest: src/modules/users/dto/users.dto.ts
  - cs-nest: src/modules/auth/auth.service.ts
last-reviewed: 2026-12-15
---

# Locale

Which language the site is shown in, and how a user's own language is remembered.

> **Status (2026-12-15):** built: the URL and fallback rules, the switcher (cookie and
> saving to the DB), sign-in (cookie and redirect to the user's language), and sign-up
> storing the sign-up page's language, the redirect of admin pages to the user's language,
> and redirecting signed-in users away from sign-in and sign-up. Planned, not built yet:
> resetting the cookie at sign-out (there is no sign-out yet).

## The big picture

Every page URL starts with a locale (`/uk/...`, `/en/...`). The supported locales and the
default are in `i18n` (`i18n-config.ts`).

Three places hold a language:

| Where | What it means | Who writes it |
|---|---|---|
| The URL | The language of the page being shown | Links, the switcher, redirects |
| The `locale` cookie (`LOCALE_COOKIE_NAME`) | The language last chosen on purpose in this browser. For a signed-in user it is this browser's copy of the language stored in the DB | The switcher, sign-in, the frontend middleware when the cookie is missing |
| `users.locale` in the DB | The user's own language | Sign-up, and the switcher while signed in |

The cookie works for the language the way localStorage works for the admin theme: a copy of
the stored value kept in the browser. It has to be a cookie rather than localStorage because
the language decides what the server renders, and the server can read cookies but not
localStorage.

Opening a link never changes the cookie or the DB. Only the switcher changes the user's
language.

## What language a page is shown in

| Situation | Shown |
|---|---|
| Public page with a locale in the URL (anyone) | The URL locale, as is |
| No locale in the URL (anyone) | Redirect to the first match of: the cookie, the browser's `Accept-Language`, the default. If the cookie was missing, it is set to the result |
| Signed in, admin page (`/dashboard...`) | The user's language. If the URL locale differs from the cookie, redirect to the same path in the cookie's locale. Only page loads (`GET`) are redirected, never Server Action calls |

The "no locale in the URL" case needs no special rule for signed-in users. Their cookie was set
to their own language at sign-in, so the chain gives their language. For anonymous visitors it
gives their last choice in this browser, otherwise their browser language, otherwise the default locale.

## Changing the language

The language switcher is the only way to change a user's language.

1. It writes the new locale to the cookie.
2. It navigates to the same path in the new locale.
3. Signed in: it saves the locale to the DB (`PATCH /users/:id`, through the
   `saveUserPreferences` action). Anonymous: the action does nothing.

The cookie is written before navigating, so the admin redirect always sees the new value.

## Sign-up, sign-in, sign-out

- **Sign-up** *(hidden)*: the new user's language is the locale of the sign-up page they're on. The
  form sends it, and the route falls back to the default if it is missing or not supported.
  Registration is closed, so the sign-up page and route sit in private (`_`-prefixed) folders that
  Next.js doesn't route; the code is kept for the future platform site.
- **Sign-in**: the API returns the user's `locale`. The frontend's sign-in route sets the cookie
  to it and passes it back, and the form redirects to the dashboard in that locale (falling
  back to the sign-in page's locale if the API returned none).
- **Signed-in user opening sign-in or sign-up**: redirected to the dashboard in the user's
  locale (the cookie, otherwise the page's locale).
- **Sign-out and session expiry** *(planned)*: the cookie is removed, so the next visitor in this
  browser starts from `Accept-Language` and the default rather than the previous user's language.

## Known limits of this design

The admin language follows the cookie, not the DB, so it can disagree with the DB until the
next sign-in when:
- saving to the DB fails after the switcher already wrote the cookie;
- the user changes the language on another device;
- the user deletes the cookie. Then there is nothing to compare against, and admin pages show the URL locale.

Reading the user from the API on every admin request would avoid this but cost a request per
page. These cases were judged acceptable.

## Where it lives in the code

- Locales, default, cookie name and lifetime: `i18n`, `LOCALE_COOKIE_NAME`,
  `LOCALE_COOKIE_MAX_AGE` in `i18n-config.ts`.
- Admin redirect and sign-in/sign-up redirect: `adminLocaleMiddleware` and `authPagesMiddleware`
  (`src/middlewares/`), both reading the cookie through `getCookieLocale`. `adminLocaleMiddleware`
  doesn't check the session itself: it relies on coming after `sessionMiddleware` and
  `refreshTokenMiddleware` in the `middlewares` list, which send anonymous users to sign-in first.
- Fallback chain and cookie setting: `localeMiddleware` (`src/middlewares/`), using
  `getLocaleFromAcceptLanguage` and `isValidLocale` (`src/utils/getLocale.ts`).
- Switcher: `LocaleSwitcher` (`src/components/layout/`); saving: `saveUserPreferences`,
  which calls `updateUser` (`src/actions/`).
- Sign-in cookie: `src/app/api/sign-in/route.ts`; redirect after sign-in: `SignInForm`.
- Sign-up language: `src/app/api/_sign-up/route.ts`.
- API (cs-nest): the stored `locale` and what it accepts in `createUserSchema` and
  `updateUserSchema` (`src/modules/users/dto/users.dto.ts`); the sign-in response in `AuthService`.
