FH BOT PRO TV LIVE - SETUP

What this package does:
- TradingView Advanced Chart widget for visual charting.
- Twelve Data candle API through a small Node/Express backend.
- API key stays on the server (Render environment variable), not in the Android HTML.
- Analysis runs on returned candle data and refreshes every 60 seconds while connected.
- OTC is intentionally disabled because this package does not have a verified Quotex OTC feed.

Deploy to Render:
1. Create a GitHub repository and upload all files/folders from this ZIP.
2. Render -> New -> Web Service -> connect that repository.
3. Runtime: Node. Build command: npm install. Start command: npm start.
4. In Render -> Environment, add:
   TWELVEDATA_API_KEY = your Twelve Data API key
5. Deploy. Open the Render service URL on Android Chrome.
6. Chrome menu -> Add to Home screen.

Provider:
Get an API key from https://twelvedata.com/
Check the current plan's Forex coverage, 1-minute interval access, request quotas, and redistribution/display terms before use.

Important:
- TradingView widget chart and Twelve Data candle analysis are separate data services. Quotes may differ slightly.
- This is not a Quotex integration, does not execute trades, and cannot guarantee signal accuracy.
- Never put the API key into public HTML, GitHub, or screenshots.
