// The performance stat tiles shown on the result page.
export default function ResultScreen({ stats }) {
  const tiles = [
    { label: 'प्रश्न प्रयास किए', en: 'Attempted', value: stats.attempted },
    { label: 'सही उत्तर', en: 'Correct', value: stats.correct, tone: '#4ade80' },
    { label: 'गलत उत्तर', en: 'Incorrect', value: stats.incorrect, tone: stats.incorrect ? '#f87171' : undefined },
    { label: 'अंतिम अंक', en: 'Final score', value: `${stats.score} / ${stats.total}`, gold: true },
  ];
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4">
      {tiles.map((t) => (
        <div
          key={t.en}
          className="rounded-xl px-4 py-3 text-center"
          style={{ background: 'rgba(10,5,45,.6)', border: '1px solid rgba(245,197,66,.3)' }}
        >
          <div className={`text-3xl sm:text-4xl font-extrabold ${t.gold ? 'gold-text' : ''}`} style={t.tone ? { color: t.tone } : undefined}>
            {t.value}
          </div>
          <div className="text-sm text-white/85 mt-1">{t.label}</div>
          <div className="text-[11px] uppercase tracking-widest text-white/45">{t.en}</div>
        </div>
      ))}
    </div>
  );
}
