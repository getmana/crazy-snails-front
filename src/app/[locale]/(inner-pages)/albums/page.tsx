import { getPublicAlbums } from '@/api/getPublicAlbums';
import { EmptyState, Heading } from '@/components';
import { Locale } from '@/i18n-config';
import { getDictionary } from '@/utils';

export default async function Albums(props: { params: Promise<{ locale: Locale }> }) {
    const { locale } = await props.params;

    const { title, subtitle, albumsPage } = await getDictionary(locale);

    const { items } = await getPublicAlbums();

    return (
        <div className="section">
            <Heading heading={title.albums} className="heading-3" headingTag="h1" subheading={subtitle.albums} />
            {items.length === 0 ? (
                <EmptyState
                    icon="Camping"
                    heading={albumsPage.emptyHeading}
                    message={albumsPage.emptyMessage}
                    iconClassName="text-common-green"
                    headingClassName="font-pacifico text-common-green"
                    messageClassName="text-grey-nav"
                />
            ) : null}
        </div>
    );
}
