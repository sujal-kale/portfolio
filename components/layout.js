import Head from 'next/head';
import Navbar from './navbar';
import Footer from './footer';

export const siteTitle = 'Sujal Kale — Developer Portfolio';

export default function Layout({ children, home }) {
  return (
    <div className="min-h-screen flex flex-col bg-navy-900">
      <Head>
        <meta name="description" content="Sujal Kale — Full Stack Developer & AI/ML Engineer" />
        <meta name="og:title" content={siteTitle} />
        <meta name="twitter:card" content="summary_large_image" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Navbar />

      {/* Page content — pt-16 clears fixed navbar */}
      <main className="flex-1 pt-16">
        {children}
      </main>

      <Footer />
    </div>
  );
}
