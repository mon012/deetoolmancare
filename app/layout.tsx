import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://deetoolmancare.com"),
  title: { default: "DeeToolMan | Smart tools for everyday home fixes", template: "%s | DeeToolMan" },
  description: "Patented home-improvement tools designed in Thailand to make everyday fixes safer, faster, and easier.",
  icons: { icon: "/media/2019/05/cropped-mobile-icon2-32x32.png" },
  openGraph: {
    type: "website",
    siteName: "DeeToolMan",
    title: "DeeToolMan | Smart tools for everyday home fixes",
    description: "Practical, patented tools for the jobs hands cannot reach.",
    url: "/",
    images: [{ url: "/media/2019/05/stencil.default-3.jpg", width: 1200, height: 800, alt: "A bright, comfortable modern home" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/media/2019/05/stencil.default-3.jpg"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
