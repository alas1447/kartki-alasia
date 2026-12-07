import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Kartki Alasia – piękne kartki na każdą okazję',
  description: 'Darmowe kartki online do pobrania na urodziny, imieniny, święta i wiele innych okazji.'
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pl"><body>{children}</body></html>;
}
