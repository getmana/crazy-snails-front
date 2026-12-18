import { apiFetch } from '@/api/apiFetch';
import { CACHE_TAGS, PUBLIC_PAGES_REVALIDATE_SECONDS } from '@/constants';
import { PublicStoriesResponse } from '@/types';

export const getPublicStories = async (): Promise<PublicStoriesResponse> => {
    if (!process.env.CS_API) {
        console.error('CS_API is not configured, skipping public stories fetch and falling back to an empty list.');
        return { items: [], nextCursor: null };
    }

    const response = await apiFetch(`/users/${process.env.SITE_OWNER_ID}/stories`, {
        next: { tags: [CACHE_TAGS.PUBLIC_STORIES], revalidate: PUBLIC_PAGES_REVALIDATE_SECONDS },
    });

    if (!response.ok) {
        throw new Error(`Public stories request failed with status ${response.status}`);
    }

    return response.json();
};
