'use client';

import { MenuIcon } from 'lucide-react';
import { useState } from 'react';

import { MenuItems } from '@/components/layout/MenuItems';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { useDictionary } from '@/context';
import { Locale } from '@/i18n-config';
import { cn } from '@/lib/utils';

type MobileMenuProps = {
    locale: Locale;
    bgClassName: string;
    textClassName: string;
};

export const MobileMenu = ({ locale, bgClassName, textClassName }: MobileMenuProps) => {
    const [isOpen, setIsOpen] = useState(false);
    const { mobileMenu } = useDictionary();

    const close = () => setIsOpen(false);

    return (
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
                <Button variant="ghost" size="icon" aria-label={mobileMenu.open} className={textClassName}>
                    <MenuIcon className="size-6" />
                </Button>
            </SheetTrigger>
            <SheetContent side="right" className={cn('px-6 pt-10', bgClassName)}>
                <SheetTitle className="sr-only">{mobileMenu.title}</SheetTitle>
                <nav aria-label={mobileMenu.title}>
                    <MenuItems locale={locale} textClassName={textClassName} className="flex-col" onItemClick={close} />
                </nav>
            </SheetContent>
        </Sheet>
    );
};
