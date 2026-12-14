'use server';

import { getIronSession } from 'iron-session';
import { cookies } from 'next/headers';

import { SessionData, sessionOptions } from '@/lib';

import { updateUser, UpdateUserPayload } from './updateUser';

type UserPreferences = Pick<UpdateUserPayload, 'locale' | 'adminTheme'>;

export const saveUserPreferences = async (preferences: UserPreferences) => {
    const cookieStore = await cookies();
    const { user } = await getIronSession<SessionData>(cookieStore, sessionOptions);

    if (!user) {
        return { error: null };
    }

    const { error } = await updateUser(preferences);

    return { error };
};
