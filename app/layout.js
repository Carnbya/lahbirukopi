import { Gaegu, DM_Sans } from "next/font/google";
import "./globals.css";

const gaegu = Gaegu({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-hand" });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-body" });

export const metadata = {
  title: "Lahbirukopi — Katalog Produk",
  description: "Katalog produk Lahbirukopi, tugas Cloud Computing di-deploy di Vercel.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={`${gaegu.variable} ${dmSans.variable}`}>
      <body>
        {/* Filter untuk garis bergelombang ala gambar tangan */}
        <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
          <filter id="wobble" x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="2" seed="7" result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale="16" />
          </filter>
          <filter id="wobbleSm" x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="3" result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale="5" />
          </filter>
        </svg>
        {children}
      </body>
    </html>
  );
}
