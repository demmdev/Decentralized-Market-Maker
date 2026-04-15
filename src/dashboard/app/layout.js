import './globals.css';

export const metadata = {
  title: 'Decentralized Market — Trade Collective Intelligence on Solana',
  description: 'The Solana-native prediction market protocol. Trade real-world event probabilities with sub-second execution, near-zero fees, transparent resolution, and community-built markets.',
  keywords: 'prediction market, Solana, crypto, decentralized, trading, forecasting, DeFi',
  openGraph: {
    title: 'Decentralized Market — Trade Collective Intelligence',
    description: 'The Solana-native prediction market protocol for trading real-world event probabilities.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Decentralized Market',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Decentralized Market — Trade Collective Intelligence',
    description: 'The Solana-native prediction market protocol.',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
