import { NextResponse } from 'next/server';

import { getLocaleFromPathname, getPathWithLocale } from '@/utils';

import { DASHBOARD_MATCH, getCookieLocale } from './helpers';
import { MiddlewareFunction } from './index';

export const adminLocaleMiddleware: MiddlewareFunction = {
    run: (request, response) => {
        if (request.method !== 'GET') return response;

        const { pathname, search } = request.nextUrl;
        const userLocale = getCookieLocale(request);

        if (!userLocale || userLocale === getLocaleFromPathname(pathname)) return response;

        return NextResponse.redirect(new URL(`${getPathWithLocale(pathname, userLocale)}${search}`, request.url));
    },
    match: DASHBOARD_MATCH,
};
