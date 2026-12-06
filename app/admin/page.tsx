import Link from 'next/link';

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export default function AdminPage() {
    return (
        <div className="flex flex-col mt-2 gap-4">
            <nav className="flex flex-col gap-2">
                <Link
                    href="/admin/photos"
                    className="text-fg-secondary hover:text-fg-primary active:text-fg-primary transition-all ease-in-out duration-150"
                >
                    Add a /life photo →
                </Link>
            </nav>
        </div>
    );
}
