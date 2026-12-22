import {
    ppNeueMontreal,
    goodMonolith,
    bigShouldersDisplay,
    pangramSans,
} from './fonts';
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

export const metadata = {
  metadataBase: new URL("https://www.adsoc6.in"),
  alternates: { canonical: "./" },
  title: "ADSoC 6.0 | AI-Driven Smart Healthcare for Society 6.0",
  description: "International Conference on AI-Driven Smart Healthcare for Society 6.0, Hosted by GNIT Kolkata & IEEE Kolkata Section.",
  openGraph: {
    type: "website",
    siteName: "ADSoC 6.0",
    images: ["/hero_medical_ai.png"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${goodMonolith.variable} ${ppNeueMontreal.variable} ${bigShouldersDisplay.variable} ${pangramSans.variable} antialiased`}
    >
      <body className="min-h-full flex flex-col font-body" suppressHydrationWarning>
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
