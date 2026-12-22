import type { Metadata, Viewport } from "next";
import { Schibsted_Grotesk } from "next/font/google";
import Link from "next/link";
import { site } from "@/lib/site";
import "./globals.css";

const font = Schibsted_Grotesk({ subsets: ["latin"], variable: "--font" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: site.name,
    title: site.title,
    description: site.description,
    url: "/",
    images: [{ url: "/images/og.png", width: 1200, height: 630, alt: site.title }],
  },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/favicon.ico", apple: "/apple-touch-icon.png" },
};

export const viewport: Viewport = { themeColor: "#ffd02e" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={font.variable}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <header className="top band">
          <Link className="name" href="/">{site.name}</Link>
          <nav aria-label="Main">
            <Link href="/works">Work</Link>
            <Link href="/about">About</Link>
            <a href={`mailto:${site.email}`}>Email</a>
          </nav>
        </header>
        <main id="main">{children}</main>
        <footer className="foot band">
          <p className="foot-lead">
            Hiring someone who ships with AI? <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
          <ul>
            <li><a href={site.github}>GitHub</a></li>
            <li><a href={site.linkedin}>LinkedIn</a></li>
            <li><a href={site.source}>Source of this site</a></li>
          </ul>
        </footer>
      </body>
    </html>
  );
}
