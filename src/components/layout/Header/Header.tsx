'use client';

import Link from 'next/link';

import { LocaleSwitcher } from '@/components/layout/LocaleSwitcher';
import { MenuItems } from '@/components/layout/MenuItems';
import { Icon } from '@/components/shared/Icon/Icon';
import { Locale } from '@/i18n-config';

import { MobileMenu } from './components/MobileMenu';

type HeaderProps = {
    locale: Locale;
    bgClassName?: string;
    hasBorder?: boolean;
    textClassName?: string;
    hasDivider?: boolean;
    hideLocaleSwitcher?: boolean;
};

export const Header = ({
    hasBorder = false,
    locale,
    bgClassName = '',
    textClassName = 'text-grey-nav',
    hasDivider = false,
    hideLocaleSwitcher = false,
}: HeaderProps) => {
    const localeSwitcher = hideLocaleSwitcher ? null : <LocaleSwitcher locale={locale} />;

    return (
        <header className={bgClassName}>
            <div className="content">
                <div className={`${hasBorder ? 'border-grey-blue-border border-b' : ''} flex items-center justify-between gap-4`}>
                    <Link href={`/${locale}`}>
                        <Icon icon="Logo" className={`${textClassName} h-24 w-36 sm:w-48 lg:h-32 lg:w-md`} />
                    </Link>
                    <div className="hidden flex-col items-end gap-4 lg:flex">
                        <MenuItems locale={locale} textClassName={textClassName} hasDivider={hasDivider} />
                        {localeSwitcher}
                    </div>
                    <div className="flex items-center gap-2 lg:hidden">
                        {localeSwitcher}
                        <MobileMenu locale={locale} bgClassName={bgClassName} textClassName={textClassName} />
                    </div>
                </div>
            </div>
        </header>
    );
};
