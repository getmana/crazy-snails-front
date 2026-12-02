import { getPublicStories } from '@/api/getPublicStories';
import { About, AlbumsSection, Footer, GrandpaSection, Header, StoriesSection } from '@/components';
import { Locale } from '@/i18n-config';
import { getDictionary } from '@/utils';

export default async function Home(props: { params: Promise<{ locale: Locale }> }) {
    const { locale } = await props.params;
    const dictionary = await getDictionary(locale);

    const { items } = await getPublicStories();
    const previewItems = items.slice(0, 3);

    return (
        <div className="w-full">
            <div className="bg-home aspect-[4/3] w-full bg-cover bg-top bg-no-repeat pb-36">
                <Header locale={locale} hasBorder={true} />
                <About />
            </div>
            <main className="">
                <StoriesSection locale={locale} dictionary={dictionary} previewItems={previewItems} />
                <GrandpaSection locale={locale} dictionary={dictionary} />
                <AlbumsSection locale={locale} dictionary={dictionary} />
            </main>
            <Footer locale={locale} />
        </div>
    );
}
