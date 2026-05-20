import { useEffect, useState } from "react";

import "./App.css";

import api from "./services/api";

import StatsCards from "./components/StatsCards";
import EquityChart from "./components/EquityChart";
import TradesTable from "./components/TradesTable";

function App() {
  const [trades, setTrades] = useState([]);

  const [stats, setStats] = useState(null);

  const [symbolFilter, setSymbolFilter] =
    useState("");

  const [directionFilter, setDirectionFilter] =
    useState("");
  
  const filteredTrades = trades.filter(
    (trade) => {
      const matchesSymbol =
        trade.symbol
          .toLowerCase()
          .includes(
            symbolFilter.toLowerCase()
          );

      const matchesDirection =
        directionFilter === ""
          ? true
          : trade.direction ===
            directionFilter;

      return (
        matchesSymbol &&
        matchesDirection
      );
    }
  );

  useEffect(() => {
    fetchTrades();
    fetchStats();
  }, []);

  async function fetchTrades() {
    try {
      const response =
        await api.get("/trades");

      setTrades(response.data);
    } catch (error) {
      console.error(error);
    }
  }

  async function fetchStats() {
    try {
      const response =
        await api.get("/trades/stats");

      setStats(response.data);
    } catch (error) {
      console.error(error);
    }
  }

  async function handleFileUpload(event) {
    const file = event.target.files[0];

    if (!file) return;

    const formData = new FormData();

    formData.append("file", file);

    try {
      await api.post(
        "/trades/upload",
        formData,
        {
          headers: {
            "Content-Type":
              "multipart/form-data",
          },
        }
      );

      await fetchTrades();

      await fetchStats();

      alert(
        "Trades imported successfully."
      );
    } catch (error) {
      console.error(error);

      alert("Upload failed.");
    }
  }

  return (
    <div className="app-container">
      <h1 className="page-title">
        Trade Dashboard
      </h1>

      <div className="upload-container">
        <input
          type="file"
          accept=".csv"
          onChange={handleFileUpload}
        />
      </div>

      <div
        style={{
          display: "flex",
          gap: "10px",
          marginBottom: "20px",
        }}
      >
        <input
          type="text"
          placeholder="Filter by symbol"
          value={symbolFilter}
          onChange={(e) =>
            setSymbolFilter(e.target.value)
          }
        />

        <select
          value={directionFilter}
          onChange={(e) =>
            setDirectionFilter(e.target.value)
          }
        >
          <option value="">
            All Directions
          </option>

          <option value="buy">
            Buy
          </option>

          <option value="sell">
            Sell
          </option>
        </select>
      </div>

      <StatsCards stats={stats} />

      <EquityChart trades={filteredTrades} />

      <TradesTable trades={filteredTrades} />
    </div>
  );
}

export default App;