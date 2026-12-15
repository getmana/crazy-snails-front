import { getIronSession } from 'iron-session';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

import { i18n } from '@/i18n-config';
import { SessionData, sessionOptions } from '@/lib';
import { getLocaleFromPathname } from '@/utils';

import { getCookieLocale } from './helpers';
import { MiddlewareFunction } from './index';

export const authPagesMiddleware: MiddlewareFunction = {
    run: async (request, response) => {
        const cookieStore = await cookies();
        const session = await getIronSession<SessionData>(cookieStore, sessionOptions);

        if (!session.user?.accessToken) return response;

        const locale = getCookieLocale(request) ?? getLocaleFromPathname(request.nextUrl.pathname);

        return NextResponse.redirect(new URL(`/${locale}/dashboard`, request.url));
    },
    match: `^/(${i18n.locales.join('|')})/(signin|signup)/?$`,
};
