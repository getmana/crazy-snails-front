'use client';

import { useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { type CreateStoryPayload, createStoryWithRedirect } from '@/actions/createStory';
import { TextInput } from '@/components/fields/TextInput';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useDictionary, useToastMessageContext } from '@/context';
import { i18n, Locale } from '@/i18n-config';
import { getApiErrorMessage, getLocaleFromCookie, getLocalizedTitle } from '@/utils';

import { CreateStorySchema, CreateStorySchemaType } from './CreateStorySchema';

type CreateStoryFormProps = { locale: Locale };

export const CreateStoryForm = ({ locale }: CreateStoryFormProps) => {
    const [isPending, startTransition] = useTransition();

    const { setToastMessage } = useToastMessageContext();

    const {
        apiErrors,
        createStoryForm: { title, submitBtn },
    } = useDictionary();

    const {
        register,
        handleSubmit,
        formState: { errors, isValid, isDirty },
    } = useForm<CreateStorySchemaType>({
        resolver: zodResolver(CreateStorySchema),
        mode: 'onTouched',
        defaultValues: {
            titleEn: '',
            titleUk: '',
        },
    });

    const onSubmit = async (data: CreateStorySchemaType) => {
        const preferredLocale = getLocaleFromCookie();
        const title = (preferredLocale === 'en' ? data.titleEn || data.titleUk : data.titleUk || data.titleEn) || '';

        const payload: CreateStoryPayload = {
            title,
            titleEn: data.titleEn,
            titleUk: data.titleUk,
        };

        startTransition(async () => {
            const result = await createStoryWithRedirect(payload, locale);
            if (result) {
                setToastMessage({ message: getApiErrorMessage(result, apiErrors), type: 'error' });
            }
        });
    };

    const orderedLocales = [locale, ...i18n.locales.filter((l) => l !== locale)] as const;

    return (
        <div className="flex max-w-full flex-col pb-8">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <Tabs defaultValue={locale}>
                    <TabsList>
                        {orderedLocales.map((l) => (
                            <TabsTrigger key={l} value={l}>
                                {l.toUpperCase()}
                            </TabsTrigger>
                        ))}
                    </TabsList>
                    {orderedLocales.map((l) => (
                        <TabsContent key={l} value={l}>
                            <TextInput
                                label={title}
                                placeholder={`${l.toUpperCase()} ${title}`}
                                {...register(getLocalizedTitle(l))}
                                error={errors[getLocalizedTitle(l)]?.message}
                            />
                        </TabsContent>
                    ))}
                </Tabs>
                <Button type="submit" disabled={isPending || !isValid || !isDirty}>
                    {submitBtn}
                </Button>
            </form>
        </div>
    );
};
