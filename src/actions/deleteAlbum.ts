'use server';

import { revalidateTag } from 'next/cache';
import { redirect } from 'next/navigation';

import { fetchWithAuth } from '@/api/authFetch';
import { readErrorResponse, toUnexpectedError } from '@/api/readErrorResponse';
import { CACHE_TAGS } from '@/constants';
import type { Locale } from '@/i18n-config';
import { toLocale } from '@/utils';

export const deleteAlbum = async (id: number) => {
    try {
        const response = await fetchWithAuth(`/albums/${id}`, { method: 'DELETE' });

        if (!response.ok) {
            return { error: await readErrorResponse(response) };
        }

        revalidateTag(CACHE_TAGS.PUBLIC_ALBUMS);

        return { error: null };
    } catch (e: unknown) {
        return { error: toUnexpectedError(e) };
    }
};

export const deleteAlbumWithRedirect = async (id: number, locale: Locale) => {
    const { error } = await deleteAlbum(id);
    if (error) {
        return error;
    }

    redirect(`/${toLocale(locale)}/dashboard/albums?toast=album-deleted`);
};
