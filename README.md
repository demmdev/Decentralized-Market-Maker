# DEMM

DEMM, short for `Decentralized Market Maker`, is a Solana-native prediction market protocol designed to turn market pricing into a live signal for real-world outcomes. It is built for fast execution, low transaction costs, transparent resolution, and open market creation.

This repository contains the public-facing product experience for DEMM: the landing page, documentation surface, and trading dashboard prototype used to present the protocol clearly to users, partners, and investors.

## What DEMM Is

DEMM is a marketplace where participants trade the probability of future events. Each market produces a price that reflects crowd conviction in real time, creating a transparent signal for topics such as crypto, macro, politics, sports, culture, and science.

At a product level, DEMM aims to combine:

- Solana speed for high-frequency market activity
- low fees that make small trades economically viable
- transparent onchain settlement and dispute handling
- permissionless market creation with clear resolution criteria
- a reputation layer that rewards credible participation over time

## Why It Matters

Most information channels are noisy, opinion-heavy, and difficult to price. Prediction markets create a stronger signal because participants back their view with capital, not just commentary.

DEMM is positioned to make that model more usable by bringing together:

- real-time pricing
- community-driven market expansion
- auditable settlement
- consumer-friendly trading flows

## Product Surface

The current app experience in this repository includes:

- a landing page that explains the protocol thesis and value proposition
- a documentation page covering market flow, architecture, economics, and security
- a dashboard prototype for browsing markets and simulating user trading flows
- Solana wallet connectivity for the app experience

## Usage

### Requirements

- Node.js 18+
- npm

### Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### Production build

```bash
npm run build
npm start
```

## Project Structure

```text
src/
  app/
    page.js          Main landing page
    docs/page.js     Protocol and usage documentation
    dashboard/page.js Trading dashboard prototype
    layout.js        Global metadata and app shell
    globals.css      Design system, tokens, and animations
  components/
    Header.js
    HeroDashboard.js
    Cards.js
    WalletProvider.js
    ui.js
  hooks/
    useInView.js
```

## Notes

- This codebase currently presents the DEMM product and protocol experience.
- Some protocol details in the documentation are directional and may evolve as the product matures.
