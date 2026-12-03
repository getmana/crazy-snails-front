'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { useDictionary } from '@/context';
import { Locale } from '@/i18n-config';
import { cn } from '@/lib/utils';
import { getMenuItems } from '@/utils';

type MenuItemsProps = {
    locale: Locale;
    textClassName: string;
    isFooter?: boolean;
    hasDivider?: boolean;
    className?: string;
    onItemClick?: () => void;
};

export const MenuItems = ({ locale, textClassName, isFooter = false, hasDivider = false, className, onItemClick }: MenuItemsProps) => {
    const { menu } = useDictionary();
    const menuItems = getMenuItems(menu, locale);
    const pathname = usePathname();
    const allowActiveStyle = !['/uk', '/en'].includes(pathname) && !isFooter;

    return (
        <ul className={cn('flex gap-4 pt-6', className)}>
            {menuItems.map(({ link, text }, i, arr) => (
                <li key={text} className="flex">
                    <Link
                        href={link}
                        onClick={onItemClick}
                        className={`${textClassName} ${pathname === link && allowActiveStyle ? 'border-common-green border-b-4' : ''} font-extrabold uppercase`}
                    >
                        {text}
                    </Link>
                    {hasDivider && i !== arr.length - 1 ? (
                        <span className="font-caveat text-custom-blue hidden px-4 md:inline">/</span>
                    ) : null}
                </li>
            ))}
        </ul>
    );
};
