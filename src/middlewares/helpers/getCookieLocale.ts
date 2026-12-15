import type { NextRequest } from 'next/server';

import { Locale, LOCALE_COOKIE_NAME } from '@/i18n-config';
import { isValidLocale } from '@/utils';

export const getCookieLocale = (request: NextRequest): Locale | undefined => {
    const cookieLocale = request.cookies.get(LOCALE_COOKIE_NAME)?.value;

    return cookieLocale && isValidLocale(cookieLocale) ? cookieLocale : undefined;
};
