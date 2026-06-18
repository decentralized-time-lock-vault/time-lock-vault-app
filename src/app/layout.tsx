import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Time-Lock Vault Dashboard',
  description: 'Stellar dApp dashboard for managing locked token vaults.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <body className="min-h-full bg-slate-950 text-slate-100">{children}</body>
    </html>
  );
}
