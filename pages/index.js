import Head from 'next/head';
import Layout, { siteTitle } from '../components/layout';
import Link from 'next/link';
import Date from '../components/date';
import { getSortedPostsData } from '../lib/posts';

export async function getStaticProps() {
  const allPostsData = getSortedPostsData();
  return {
    props: { allPostsData },
  };
}

export default function Home({ allPostsData }) {
  return (
    <Layout home>
      <Head>
        <title>{siteTitle}</title>
      </Head>

      {/* ─── Hero ─── */}
      <section className="max-w-6xl mx-auto px-6 py-24 md:py-36">
        <div className="max-w-3xl animate-slide-up">
          <p className="section-label">Hello, world 👋</p>
          <h1 className="font-display font-extrabold text-4xl md:text-6xl text-white leading-tight mb-6">
            I'm Sujal Kale
            <span className="block gradient-text">Developer & Builder</span>
          </h1>
          <p className="text-slate-400 text-lg leading-relaxed mb-10 max-w-2xl">
            Final-year Electronics & Telecommunications Engineering student, passionate about crafting
            full-stack web applications, training machine learning models, and turning ideas into
            working products. Currently open to opportunities.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/projects" className="btn-primary">
              View My Work
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
            <Link href="/about" className="btn-outline">
              About Me
            </Link>
          </div>
        </div>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-2.5 mt-14">
          {['Python', 'Django', 'JavaScript', 'React', 'Next.js', 'C++', 'TensorFlow', 'MySQL'].map(
            (tag) => (
              <span
                key={tag}
                className="text-xs font-body font-medium text-teal-400/80 bg-teal-400/5 border border-teal-400/10 px-3 py-1.5 rounded-full"
              >
                {tag}
              </span>
            )
          )}
        </div>
      </section>

      {/* ─── Blog Preview ─── */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="section-label">Writing</p>
            <h2 className="font-display font-bold text-2xl md:text-3xl text-white">Latest Posts</h2>
          </div>
          <Link
            href="/blog"
            className="text-sm text-teal-400 hover:text-teal-300 font-medium transition-colors duration-200 hidden sm:block"
          >
            View all →
          </Link>
        </div>

        <div className="grid gap-4">
          {allPostsData.slice(0, 4).map(({ id, date, title }) => (
            <Link
              key={id}
              href={`/posts/${id}`}
              className="card flex items-center justify-between group"
            >
              <div>
                <h3 className="font-display font-semibold text-white group-hover:text-teal-400 transition-colors duration-200 mb-1">
                  {title}
                </h3>
                <p className="text-slate-500 text-sm">
                  <Date dateString={date} />
                </p>
              </div>
              <svg
                className="w-5 h-5 text-slate-600 group-hover:text-teal-400 group-hover:translate-x-1 transition-all duration-200 shrink-0 ml-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          ))}
        </div>

        <Link
          href="/blog"
          className="btn-outline mt-6 sm:hidden self-start"
        >
          View all posts
        </Link>
      </section>
    </Layout>
  );
}
