import { Icon } from '@/components/shared/Icon/Icon';
import { cn } from '@/lib/utils';

type EmptyStateProps = {
    icon: React.ComponentProps<typeof Icon>['icon'];
    heading: string;
    message: string;
    iconClassName?: string;
    headingClassName?: string;
    messageClassName?: string;
};

export const EmptyState = ({ icon, heading, message, iconClassName, headingClassName, messageClassName }: EmptyStateProps) => (
    <div className="content flex flex-col items-center gap-4 py-12 text-center md:py-16">
        <div aria-hidden="true" className="motion-safe:animate-bounce motion-safe:[animation-duration:2.5s]">
            <Icon icon={icon} className={cn('size-16 md:size-20', iconClassName)} />
        </div>
        <h2 className={cn('text-2xl md:text-3xl', headingClassName)}>{heading}</h2>
        <p className={cn('max-w-md text-base md:text-lg', messageClassName)}>{message}</p>
    </div>
);
