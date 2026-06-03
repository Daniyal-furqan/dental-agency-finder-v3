import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Dental Agency Finder Pro — AI-Powered Lead Intelligence',
  description: 'Find dental marketing agencies with verified founder emails, LinkedIn profiles, WhatsApp numbers, and decision maker contacts.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: 'Poppins, sans-serif' }}>{children}</body>
    </html>
  );
}
