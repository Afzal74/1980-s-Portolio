import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Afzal Basheer",
  description: "Afzal Basheer portfolio window",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, maximum-scale=1"
        />
        <link rel="preload" href="/assets/background.webp" as="image" />
        <link rel="preload" href="/assets/Project/Project%28before%29.webp" as="image" />
        <link rel="preload" href="/assets/achievements/ach1.webp" as="image" />
        <link rel="preload" href="/assets/sleep.webp" as="image" />
        <link rel="preload" href="/assets/terminal/terminal%201.webp" as="image" />
        <link rel="preload" href="/assets/flappy%20bird/bird1.webp" as="image" />
        <link rel="preload" href="/assets/music/music1.webp" as="image" />
        <link rel="preload" href="/assets/contact/c1.webp" as="image" />
        <link rel="preload" href="/assets/rating/rate%201%20(before).webp" as="image" />
      </head>
      <body>{children}</body>
    </html>
  );
}
