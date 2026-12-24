# Multi Wallet

An early setup for a web app that connects to several crypto wallets: Aptos, Solana, Ethereum and Cosmos.

## Status

The project and its wallet libraries are set up, but nothing is built yet. The home page is empty.

## Libraries included

| Network | Packages |
| --- | --- |
| Aptos | Aptos wallet adapter, Petra plugin |
| Solana | Solana wallet adapter, `@solana/web3.js` |
| Ethereum | wagmi, viem |
| Cosmos | CosmJS |

It's built on Next.js 15, React 19, TypeScript and Tailwind CSS v4.

## Run it

```bash
git clone https://github.com/thedirtyastro/multi-wallet.git
cd multi-wallet
npm install
npm run dev        # http://localhost:3000
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Creates a production build |
| `npm start` | Serves the production build |

The build needs internet access, because it downloads fonts from Google.
