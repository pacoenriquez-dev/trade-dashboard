import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function EquityChart({ trades }) {
  const equityCurveData = trades.reduce(
    (acc, trade, index) => {
      const previous =
        index === 0
          ? 0
          : acc[index - 1].equity;

      acc.push({
        trade: index + 1,
        equity: previous + trade.pnl,
      });

      return acc;
    },
    []
  );

  return (
    <div className="chart-container">
      <h2>Equity Curve</h2>

      <div className="chart-wrapper">
        <ResponsiveContainer
          width="100%"
          height="100%"
        >
          <LineChart data={equityCurveData}>
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="trade" />

            <YAxis />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="equity"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default EquityChart;