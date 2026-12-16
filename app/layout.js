import { Archivo_Black, DM_Sans } from 'next/font/google';
import './globals.css';

const archivo = Archivo_Black({ weight: '400', subsets: ['latin'], variable: '--font-archivo' });
const dm = DM_Sans({ subsets: ['latin'], variable: '--font-dm' });

export const metadata = {
  title: 'Fahad Ullah – Portfolio',
  description: 'Full-stack developer portfolio drawn as a gallery wall.',
};
export const viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover' };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${archivo.variable} ${dm.variable}`}>
      <body className="bg-wall font-body text-ink">
        {children}
        {/* night overlay: fades in when the lamp is switched off */}
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-50 bg-[#080c1e]/60 opacity-0 mix-blend-multiply transition-opacity duration-500 night:opacity-100" />
      </body>
    </html>
  );
}
