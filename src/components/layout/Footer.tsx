'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { LocaleSwitcher } from '@/components/layout/LocaleSwitcher';
import { Icon } from '@/components/shared/Icon/Icon';
import { useDictionary } from '@/context';
import { Locale } from '@/i18n-config';

import { MenuItems } from './MenuItems';

type FooterProps = {
    locale: Locale;
};

export const Footer = ({ locale }: FooterProps) => {
    const pathname = usePathname();
    const { footer } = useDictionary();
    const isCustom = !!pathname.match(/^\/(en|uk)\/grandpa$/);
    const textStyle = isCustom ? 'text-foreground-custom font-caveat' : 'text-grey-footer-text';
    const currentYear = new Date().getFullYear();

    return (
        <footer className={`${isCustom ? 'bg-brown-light' : 'bg-background-footer'}`}>
            <div className="content">
                <div
                    className={`${isCustom ? 'border-brown-light-15' : 'border-grey-footer-text-15'} flex flex-col items-center gap-6 border-b py-8 lg:flex-row-reverse lg:justify-between lg:gap-0 lg:py-0`}
                >
                    <Link href={`/${locale}`}>
                        <Icon icon="Logo" className={`${textStyle} h-24 w-54 md:h-28 md:w-sm lg:h-32 xl:w-md`} />
                    </Link>
                    <div className="flex flex-col items-center gap-6 lg:flex-row lg:items-baseline lg:gap-4">
                        <nav aria-label={footer.navLabel}>
                            <MenuItems
                                locale={locale}
                                textClassName={textStyle}
                                hasDivider={isCustom}
                                isFooter={true}
                                className="flex-col items-center pt-0 md:flex-row lg:gap-2 lg:pt-6 xl:gap-4"
                            />
                        </nav>
                        <LocaleSwitcher locale={locale} className={textStyle} />
                    </div>
                </div>
                <p className={`${textStyle} py-6 text-center`}>Copyright CrazySnails {currentYear}</p>
            </div>
        </footer>
    );
};
