// Writes a daily Solana research and alerting formula to entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, "Daily Solana loop, 00:10 UTC: 1) Pull SOL/USD and top-pool prices from Birdeye and Pyth, DEX volume from DefiLlama, and large-wallet transfers from Helius. 2) Score a move only if price change exceeds 2.5x the 7-day hourly volatility and Birdeye volume is above its 7-day median; ignore single-source spikes. 3) Ask one model, Claude, to label the surviving moves with the on-chain cause in two sentences. 4) Alert Telegram once per token per 6 hours, and only if the cause is named. 5) On a 429 or missing feed, retry twice, then send one failure alert and skip that source.");
