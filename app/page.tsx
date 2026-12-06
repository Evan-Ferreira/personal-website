import { Instrument_Serif } from 'next/font/google';

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export const instrumentSerif = Instrument_Serif({
    weight: '400',
    subsets: ['latin'],
    style: 'italic',
    variable: '--font-instrument-serif',
});

export default async function Home() {
    return (
        <main className="flex flex-col gap-4 w-full">
            <div className="flex flex-col mb-2">
                <h1 className={`${instrumentSerif.className} italic text-5xl`}>
                    Evan Ferreira
                </h1>
                <p className="text-fg-tertiary">📍 Okinawa, Japan</p>
            </div>
            <p>
                I’m a final year Business & CS student at Queen’s University,
                interested in building thoughtful and intuitive software
                products.
            </p>
            <p>
                Currently, I’m building{' '}
                <a
                    href="https://usecounterquote.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-fg-secondary hover:text-fg-primary active:text-fg-primary transition-all ease-in-out duration-150 underline"
                >
                    CounterQuote
                </a>{' '}
                and{' '}
                <a
                    href="https://www.reviewmytherapy.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-fg-secondary hover:text-fg-primary active:text-fg-primary transition-all ease-in-out duration-150 underline"
                >
                    Review My Therapy
                </a>
                .
            </p>
            <p>
                Previously I co-founded and{' '}
                <a
                    href="https://betakit.com/taiv-acquihires-fellow-canadian-adtech-startup-local-reach-to-aid-expansion-plans/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-fg-secondary hover:text-fg-primary active:text-fg-primary transition-all ease-in-out duration-150 underline"
                >
                    sold a startup
                </a>
                , led an engineering team at Taiv (YC W20), interned at Uber and
                Shopify, and was a nationally-ranked freestyle wrestler.
            </p>
            <p>
                Today, I’m focusing on trying to balance my ambitions with being
                more spontaneous and appreciative for the life I get to live.
            </p>
        </main>
    );
}
