import { apiFetch } from '@/api/apiFetch';
import { CACHE_TAGS, PUBLIC_PAGES_REVALIDATE_SECONDS } from '@/constants';
import { PublicAlbumsResponse } from '@/types';

export const getPublicAlbums = async (): Promise<PublicAlbumsResponse> => {
    if (!process.env.CS_API) {
        console.error('CS_API is not configured, skipping public albums fetch and falling back to an empty list.');
        return { items: [], nextCursor: null };
    }

    const response = await apiFetch(`/users/${process.env.SITE_OWNER_ID}/albums`, {
        next: { tags: [CACHE_TAGS.PUBLIC_ALBUMS], revalidate: PUBLIC_PAGES_REVALIDATE_SECONDS },
    });

    if (!response.ok) {
        throw new Error(`Public albums request failed with status ${response.status}`);
    }

    return response.json();
};
