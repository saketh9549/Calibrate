export default function GapCard({ gap }) {
  const required = gap.importance === 'required'
  return <article className="border border-line bg-panel p-5 transition hover:border-violet"><div className="flex items-start justify-between gap-4"><h3 className="font-display text-lg font-semibold tracking-[-0.01em] text-mist">{gap.requirement}</h3><span className={`shrink-0 border px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] ${required ? 'border-danger/30 bg-danger/10 text-danger' : 'border-lime/25 bg-lime/10 text-lime'}`}>{required ? 'Required' : 'Preferred'}</span></div><p className="mt-3 text-sm leading-6 text-muted">{gap.explanation}</p></article>
}
