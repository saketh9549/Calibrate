export default function ShimmerLoader({ className = '' }) {
  return <div className={`relative overflow-hidden bg-panel ${className}`}><div className="absolute inset-y-0 -left-1/2 w-1/2 animate-[shimmer_1.6s_infinite] bg-gradient-to-r from-transparent via-mist/10 to-transparent" /></div>
}
