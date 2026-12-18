'use server';

import { revalidateTag } from 'next/cache';
import { redirect } from 'next/navigation';

import { fetchWithAuth } from '@/api/authFetch';
import { readErrorResponse, toUnexpectedError } from '@/api/readErrorResponse';
import { CACHE_TAGS } from '@/constants';
import type { Locale } from '@/i18n-config';
import { toLocale } from '@/utils';

export const deleteStory = async (id: number) => {
    try {
        const response = await fetchWithAuth(`/stories/${id}`, { method: 'DELETE' });

        if (!response.ok) {
            return { error: await readErrorResponse(response) };
        }

        revalidateTag(CACHE_TAGS.PUBLIC_STORIES);

        return { error: null };
    } catch (e: unknown) {
        return { error: toUnexpectedError(e) };
    }
};

export const deleteStoryWithRedirect = async (id: number, locale: Locale) => {
    const { error } = await deleteStory(id);
    if (error) {
        return error;
    }

    redirect(`/${toLocale(locale)}/dashboard/stories?toast=story-deleted`);
};
