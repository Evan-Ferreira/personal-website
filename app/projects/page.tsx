import { Project } from '@/components/project';

const projects = [
    {
        title: '[IN PROGRESS] CounterQuote',
        description: 'Intuitive quoting software for stone fabricators.',
        date: '2026',
        imageInfo: {
            src: '/counterquote.png',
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
            src: '/reviewmytherapy.png',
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
            src: '/krp.png',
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
