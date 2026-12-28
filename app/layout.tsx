import type { Metadata } from "next";
import { Playfair_Display, Source_Sans_3 } from "next/font/google";
import "./globals.css";

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dustin Life Insurance — Nationwide Family Protection",
  description:
    "Dustin McCormick helps families nationwide protect what matters most with life insurance options including Indexed Universal Life and Final Expense coverage.",
  icons: {
    icon: "/favicon.ico",
    apple: "/favicon_gold_180.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${sourceSans.variable} ${playfair.variable} h-full antialiased`}
    >
      <head>
        <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-T7BX6LMN"></script>
        <script dangerouslySetInnerHTML={{ __html: `
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
` }} />
        <script dangerouslySetInnerHTML={{ __html: `
 !function(f,b,e,v,n,t,s)
 {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
 n.callMethod.apply(n,arguments):n.queue.push(arguments)};
 if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
 n.queue=[];t=b.createElement(e);t.async=!0;
 t.src=v;s=b.getElementsByTagName(e)[0];
 s.parentNode.insertBefore(t,s)}(window,document,'script',
 'https://connect.facebook.net/en_US/fbevents.js');
 fbq('init', '25947417544946778');
 fbq('track', 'PageView');
` }} />
      </head>
      <body className="min-h-full flex flex-col">
        <noscript>
          <img alt="" height="1" width="1" style={{display:'none'}} src="https://www.facebook.com/tr?id=25947417544946778&ev=PageView&noscript=1" />
        </noscript>
        {children}
      </body>
    </html>
  );
}

/*
---
*Last updated: 2026-04-15 12:06 ET | Updated by: Forge*
*/
