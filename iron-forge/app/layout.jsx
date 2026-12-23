import { Bricolage_Grotesque, Hanken_Grotesk, Space_Mono } from "next/font/google";
import "./globals.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-display",
  display: "swap",
});

const body = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

const mono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata = {
  title: "Iron Forge, the gym for people the gym scares",
  description:
    "A small, bright gym for beginners. Walk in, a coach shows you around, you sign nothing. Your first session is free. No contract, ever.",
  icons: {
    icon: [
      {
        url:
          "data:image/svg+xml," +
          encodeURIComponent(
            `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' rx='7' fill='#0C0F0B'/><path d='M16 6c1 3 4 4 4 8a4 4 0 0 1-8 0c0-2 1-3 2-4 0 2 1 2 1 3a1.4 1.4 0 0 0 2-1c0-2-2-3-1-9Z' fill='#39FF88'/><rect x='9' y='23' width='14' height='2.4' rx='1.2' fill='#7DFFA6'/></svg>`
          ),
        type: "image/svg+xml",
      },
    ],
  },
  // <!-- DEPLOY STEP --> og:image and og:url need the live URL, filled in at deploy time.
  openGraph: {
    title: "Iron Forge, the gym for people the gym scares",
    description:
      "Walk in. That's the hard part. A coach shows you around, you sign nothing, your first session is free.",
    type: "website",
    // url: "https://REPLACE_AT_DEPLOY",
    // images: ["https://REPLACE_AT_DEPLOY/hero-ending.jpg"],
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0C0F0B",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
