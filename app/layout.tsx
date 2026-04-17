import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jesse The Handyman | Merced & Modesto's 5-Star Handyman",
  description: "Jesse The Handyman — 8 years, 28 five-star reviews. Plumbing, electrical, fencing, gutters, appliances, and more. Open 7 days a week in Merced and Modesto, CA.",
  openGraph: {
    title: "Jesse The Handyman | Merced's 5-Star Handyman",
    description: "8 years of trusted craftsmanship. Plumbing, electrical, fencing, gutters, and more — 7 days a week.",
    images: [
      {
        url: "https://s3-media0.fl.yelpcdn.com/bphoto/2knekcuI_nrra2J92wrXPA/l.jpg",
        width: 1200,
        height: 630,
        alt: "Jesse The Handyman work photo",
      },
    ],
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
