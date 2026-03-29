import type { Dictionary } from '@/lib/get-dictionary';

interface AboutSectionProps {
  dictionary: Dictionary;
}

export function AboutSection({ dictionary }: AboutSectionProps) {
  return (
    <section className="container-shell py-20">
      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
        <div>
          <p className="eyebrow">{dictionary.about.eyebrow}</p>
          <h2 className="section-title mt-4">{dictionary.about.title}</h2>
          <p className="copy-muted mt-5 max-w-3xl">{dictionary.about.description}</p>
          <p className="mt-5 max-w-3xl text-sm leading-7 text-mist/60">{dictionary.about.note}</p>
        </div>

        <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-soft sm:p-8">
          <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
            {dictionary.about.points.map((point) => (
              <div key={point.title} className="rounded-[1.5rem] border border-white/10 bg-black/20 p-5">
                <p className="text-xs uppercase tracking-[0.32em] text-sand/80">{point.kicker}</p>
                <h3 className="mt-4 text-lg font-medium text-white">{point.title}</h3>
                <p className="mt-3 text-sm leading-7 text-mist/68">{point.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
