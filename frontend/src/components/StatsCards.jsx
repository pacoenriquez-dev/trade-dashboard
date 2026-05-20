function StatsCards({ stats }) {
  if (!stats) return null;

  const cards = [
    {
      title: "Total Trades",
      value: stats.totalTrades,
    },
    {
      title: "Total PnL",
      value: stats.totalPnl,
    },
    {
      title: "Win Rate",
      value:
        stats.winRate.toFixed(2) + "%",
    },
    {
      title: "Average Win",
      value: stats.averageWin,
    },
    {
      title: "Average Loss",
      value: stats.averageLoss,
    },
  ];

  return (
    <div className="stats-grid">
      {cards.map((card) => (
        <div
          key={card.title}
          className="stat-card"
        >
          <h3>{card.title}</h3>

          <p>{card.value}</p>
        </div>
      ))}
    </div>
  );
}

export default StatsCards;