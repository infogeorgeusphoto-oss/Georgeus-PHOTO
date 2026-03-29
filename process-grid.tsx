import type { Dictionary } from '@/lib/get-dictionary';

interface ProcessGridProps {
  dictionary: Dictionary;
}

export function ProcessGrid({ dictionary }: ProcessGridProps) {
  return (
    <div className="grid gap-5 lg:grid-cols-3">
      {dictionary.process.items.map((item, index) => (
        <article key={item.title} className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6 shadow-soft">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-sm text-sand">
            0{index + 1}
          </div>
          <h3 className="mt-5 text-xl font-medium text-white">{item.title}</h3>
          <p className="mt-3 text-sm leading-7 text-mist/68">{item.description}</p>
        </article>
      ))}
    </div>
  );
}
