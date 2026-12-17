const express = require("express");
const path = require("path");
const app = express();
const PORT = process.env.PORT || 3000;
const API_KEY = process.env.TWELVEDATA_API_KEY;

app.use(express.static(path.join(__dirname, "public")));

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, provider: "Twelve Data", keyConfigured: Boolean(API_KEY) });
});

app.get("/api/candles", async (req, res) => {
  try {
    if (!API_KEY) return res.status(503).json({ error: "Server API key is not configured. Add TWELVEDATA_API_KEY in Render Environment." });
    const allowed = ["EUR/USD","GBP/USD","USD/JPY","AUD/USD","USD/CAD","NZD/USD","EUR/JPY","GBP/JPY","USD/CHF","XAU/USD"];
    const symbol = String(req.query.symbol || "EUR/USD").toUpperCase();
    const interval = String(req.query.interval || "1min");
    if (!allowed.includes(symbol)) return res.status(400).json({ error: "Unsupported symbol" });
    if (!["1min","5min","15min"].includes(interval)) return res.status(400).json({ error: "Unsupported interval" });

    const url = new URL("https://api.twelvedata.com/time_series");
    url.searchParams.set("symbol", symbol);
    url.searchParams.set("interval", interval);
    url.searchParams.set("outputsize", "100");
    url.searchParams.set("apikey", API_KEY);

    const upstream = await fetch(url);
    const data = await upstream.json();
    if (!upstream.ok || data.status === "error" || !Array.isArray(data.values)) {
      return res.status(502).json({ error: data.message || "Market data provider returned no candles." });
    }
    const candles = data.values.slice().reverse().map(c => ({
      datetime: c.datetime,
      open: Number(c.open), high: Number(c.high),
      low: Number(c.low), close: Number(c.close)
    }));
    res.set("Cache-Control", "no-store");
    res.json({ symbol, interval, candles, provider: "Twelve Data", updatedAt: new Date().toISOString() });
  } catch (e) {
    res.status(500).json({ error: "Market data request failed: " + e.message });
  }
});

app.get("*", (_req, res) => res.sendFile(path.join(__dirname, "public", "index.html")));
app.listen(PORT, () => console.log(`FH BOT PRO running on ${PORT}`));
