import { apiFetch } from '@/api/apiFetch';
import { readErrorResponse, toErrorJsonResponse, toUnexpectedError } from '@/api/readErrorResponse';
import { i18n } from '@/i18n-config';
import { isValidLocale } from '@/utils';

export async function POST(request: Request) {
    try {
        const body = await request.json();

        const locale = isValidLocale(body.locale) ? body.locale : i18n.defaultLocale;

        const response = await apiFetch(`/users`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ ...body, locale }),
        });
        if (!response.ok) {
            return toErrorJsonResponse(await readErrorResponse(response));
        }
        const responseData = await response.json();

        return Response.json({ message: 'Account is created', data: responseData });
    } catch (e) {
        return toErrorJsonResponse(toUnexpectedError(e));
    }
}
