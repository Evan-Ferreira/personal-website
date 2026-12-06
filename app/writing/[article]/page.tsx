// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export default async function Article({
    params,
}: {
    params: Promise<{ article: string }>;
}) {
    const { article } = await params;
    // Import the MDX file - frontmatter becomes named exports, content is default export
    const PostModule = await import(`@/app/writing/posts/${article}.mdx`);

    const Post = PostModule.default;

    // Frontmatter fields (title, subtitle, date, visibility) are available as named exports
    // but we only render the content component
    return <Post />;
}

export function generateStaticParams() {
    return [
        { article: 'how-to-write-cold-emails' },
        { article: 'my-favourite-quotes' },
    ];
}

export const dynamicParams = false;
