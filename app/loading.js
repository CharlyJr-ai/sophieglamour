export default function Loading() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        {/* Animated gold ring */}
        <div className="relative w-14 h-14">
          <div className="w-14 h-14 rounded-full border-2 border-gold/20" />
          <div
            className="absolute inset-0 w-14 h-14 rounded-full border-2 border-transparent border-t-gold animate-spin"
          />
        </div>
        <span className="font-display text-lg text-gold tracking-widest">Sophie Glamour</span>
        <span className="text-[10px] text-muted tracking-ultra uppercase">Chargement…</span>
      </div>
    </div>
  )
}
