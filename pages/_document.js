import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta name="description" content="Appscrip Product Listing Page built by Your Name" />
        <meta name="keywords" content="Next.js, React, SSR, E-commerce, Appscrip Task" />
        <meta name="author" content="Your Name" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebPage",
              "name": "Appscrip Product Listing",
              "description": "Responsive SSR Product Listing Page built using Next.js",
            }),
          }}
        />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
