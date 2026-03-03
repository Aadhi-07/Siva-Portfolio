import type { Metadata, Viewport } from "next";
import localFont from 'next/font/local';
import "./globals.css";

const soriaFont = localFont({
  src: "../public/soria-font.ttf",
  variable: "--font-soria",
});

const vercettiFont = localFont({
  src: "../public/Vercetti-Regular.woff",
  variable: "--font-vercetti",
});

export const metadata: Metadata = {
  title: "Sivabalan J | .NET Full Stack Developer",
  description: "Software developer with 3+ years of experience in .NET Full Stack development, building secure and scalable web applications.",
  keywords: ".NET Full Stack Developer, Sivabalan J, ASP.NET Core, C#, Angular, Web API, Entity Framework, SQL Server, Portfolio",
  authors: [{ name: "Sivabalan J" }],
  creator: "Sivabalan J",
  publisher: "Sivabalan J",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: "Sivabalan J - .NET Full Stack Developer",
    description: "Software developer with practical experience in ASP.NET Core, Angular, Web APIs, and SQL Server.",
    url: "https://sivabalanj.github.io",
    siteName: "Sivabalan J Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sivabalan J - .NET Full Stack Developer",
    description: "Software developer with practical experience in ASP.NET Core, Angular, Web APIs, and SQL Server.",
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  initialScale: 1,
  minimumScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="overscroll-y-none">
      <body
        className={`${soriaFont.variable} ${vercettiFont.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
