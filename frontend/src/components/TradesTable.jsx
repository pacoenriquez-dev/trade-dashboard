function TradesTable({ trades }) {
  return (
    <div className="table-container">
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Symbol</th>
            <th>Direction</th>
            <th>PnL</th>
            <th>Date</th>
          </tr>
        </thead>

        <tbody>
          {trades.map((trade) => (
            <tr key={trade.id}>
              <td>{trade.symbol}</td>
              <td>{trade.direction}</td>
              <td>{trade.pnl}</td>
              <td>
                {new Date(
                  trade.openTimestamp
                ).toLocaleDateString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TradesTable;