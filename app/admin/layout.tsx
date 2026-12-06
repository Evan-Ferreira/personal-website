import type { Metadata } from 'next';
import { AdminHeader } from './admin-header';

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export const metadata: Metadata = {
    title: {
        template: '%s | Admin',
        default: 'Admin',
    },
    robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex flex-col relative">
            <AdminHeader />
            {children}
        </div>
    );
}
