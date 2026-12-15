import { NextRequest, NextResponse } from 'next/server';

import { adminLocaleMiddleware } from './adminLocaleMiddleware';
import { authPagesMiddleware } from './authPagesMiddleware';
import { localeMiddleware } from './localeMiddleware';
import { pathnameMiddleware } from './pathnameMiddleware';
import { refreshTokenMiddleware } from './refreshTokenMiddleware';
import { sessionMiddleware } from './sessionMiddleware';

export type MiddlewareFunction = {
    run: (request: NextRequest, response: NextResponse) => NextResponse | Promise<NextResponse>;
    match?: string | RegExp;
};

export const middlewares: MiddlewareFunction[] = [
    localeMiddleware,
    sessionMiddleware,
    authPagesMiddleware,
    refreshTokenMiddleware,
    adminLocaleMiddleware,
    pathnameMiddleware,
];
