import "./globals.css";

export const metadata = {
  title: "Sage — Serenity Health Virtual Guide",
  description:
    "Sage, the virtual health guide for Serenity Health Care Center. Educational guidance and next steps — not a human provider.",
  robots: { index: false, follow: false },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
