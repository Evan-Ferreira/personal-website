import { Project } from '@/components/project';
import counterQuote from '@/public/counterquote.png';
import localReach from '@/public/krp.png';
import reviewMyTherapy from '@/public/reviewmytherapy.png';

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

const projects = [
    {
        title: '[IN PROGRESS] CounterQuote',
        description: 'Intuitive quoting software for stone fabricators.',
        date: '2026',
        imageInfo: {
            src: counterQuote,
            alt: 'CounterQuote',
        },
        otherLink: 'https://www.usecounterquote.com/',
    },
    {
        title: '[IN PROGRESS] Review My Therapy',
        description:
            'A platform to host and share anonymous reviews of therapists.',
        date: '2024',
        imageInfo: {
            src: reviewMyTherapy,
            alt: 'Review My Therapy',
        },
        otherLink: 'https://www.reviewmytherapy.com/',
    },
    {
        title: 'Local Reach (Acquired)',
        description:
            'AI for restaurants & bars, replacing TV commercials with more targeted ads.',
        date: '2024',
        imageInfo: {
            src: localReach,
            alt: 'Local Reach',
        },
        otherLink:
            'https://betakit.com/taiv-acquihires-fellow-canadian-adtech-startup-local-reach-to-aid-expansion-plans/',
    },
];

function ProjectsPage() {
    return (
        <div className="grid lg:grid-cols-2 grid-cols-1 gap-6 h-full">
            {projects.map((p, i) => (
                <Project
                    key={i}
                    title={p.title}
                    description={p.description}
                    date={p.date}
                    imageInfo={p.imageInfo}
                    otherLink={p.otherLink}
                    // githubLink={p.githubLink}
                />
            ))}
        </div>
    );
}

export default ProjectsPage;
