import type { Metadata } from "next";
import { Bricolage_Grotesque, Raleway } from "next/font/google";
import "./globals.css";
import Header from "./Components/Header/page";
import Footer from "./Components/Footer/Footer";
import Loading from "./Components/Loading/Loading";

const bricolageGrotesque = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
  preload: true,
});

const raleway = Raleway({
  variable: "--font-raleway",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL("https://thebeaconlab.com"),

  title: {
    default: "The Beacon Lab | Learn & Grow together",
    template: "%s | The Beacon Lab",
  },

  description:
    "The Beacon Lab is a learning and mentoring ecosystem empowering students and professionals through personalised MBA counselling, 1:1 mentorship, education coaching, and impact-driven learning programs.",

  keywords: [
    "The Beacon Lab",
    "MBA counselling India",
    "MBA counselling",
    "MBA",
    "C Programming",
    "Quantitative Aptitude",
    "Mathematics",
    "MBA Quantitative Aptitude",
    "MBA mentorship",
    "1:1 mentoring",
    "MBA interview preparation",
    "profile building for MBA",
    "education coaching",
    "learning ecosystem",
    "career mentoring",
    "CV Structure",
    "education consulting",
  ],

  authors: [{ name: "The Beacon Lab" }],
  creator: "The Beacon Lab",
  publisher: "The Beacon Lab",

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://thebeaconlab.com",
    siteName: "The Beacon Lab",
    title: "The Beacon Lab | Learn, Grow & Lead Together",
    description:
      "A modern learning ecosystem offering personalised MBA counselling, mentorship, and education programs focused on clarity, confidence, and long-term growth.",
  },

  twitter: {
    card: "summary",
    title: "The Beacon Lab | Education, Mentorship & Growth",
    description:
      "Personalised MBA counselling, 1:1 mentorship, and education coaching to help you learn, grow, and lead.",
  },

  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="overflow-x-hidden">
      <body
        className={`${bricolageGrotesque.variable} ${raleway.variable} antialiased overflow-x-hidden max-w-full`}
      >
        <Loading />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
