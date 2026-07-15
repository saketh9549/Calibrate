export default function JDTextarea({ value, onChange }) {
  return (
    <label className="block">
      <span className="mb-3 block text-xs font-semibold uppercase tracking-[0.12em] text-muted">02 — Job description</span>
      <textarea
        className="min-h-[300px] w-full resize-none rounded-md border border-line bg-panel/60 px-5 py-4 text-base leading-6 text-mist outline-none transition placeholder:text-muted/60 focus:border-lime focus:ring-1 focus:ring-lime/30"
        value={value}
        onChange={onChange}
        placeholder="Paste the full job description here — responsibilities, requirements, and preferred qualifications."
      />
    </label>
  )
}
