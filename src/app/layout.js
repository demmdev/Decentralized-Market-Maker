import './globals.css';
import { SolanaWalletProvider } from '@/components/WalletProvider';

export const metadata = {
  title: 'Decentralized Market Maker : Trade Collective Intelligence (DEMM) on Solana',
  icons: {
    icon: '/logo.png',
    apple: '/logo.png',
  },
  description: 'The Solana-native prediction market protocol. Trade real-world event probabilities with sub-second execution, near-zero fees, transparent resolution, and community-built markets.',
  keywords: 'prediction market, Solana, crypto, decentralized, trading, forecasting, DeFi',
  openGraph: {
    title: 'Decentralized Market Maker : Trade Collective Intelligence (DEMM)',
    description: 'The Solana-native prediction market protocol for trading real-world event probabilities.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Decentralized Market Maker',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Decentralized Market Maker : Trade Collective Intelligence (DEMM)',
    description: 'The Solana-native prediction market protocol.',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <SolanaWalletProvider>{children}</SolanaWalletProvider>
      </body>
    </html>
  );
}
