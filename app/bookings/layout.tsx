import type { Metadata } from "next";
import { getSiteUrl } from "@/lib/site";

const baseUrl = getSiteUrl();

export const metadata: Metadata = {
  title: "Speak with Mike",
  description: "Schedule a free consultation to discuss your go-to-market strategy and product growth needs. Pick a time that works for you.",
  openGraph: {
    title: "Speak with Mike | MKG Lab",
    url: `${baseUrl}/bookings`,
    type: "website",
    images: [
      {
        url: `${baseUrl}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "MKG Product Lab - GTM and Product Growth Consulting",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Speak with Mike | MKG Lab",
    images: [`${baseUrl}/og-image.png`],
  },
  alternates: {
    canonical: `${baseUrl}/bookings`,
  },
};

export default function BookingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

