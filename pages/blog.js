import Head from 'next/head';
import Link from 'next/link';
import Layout from '../components/layout';
import Date from '../components/date';
import { getSortedPostsData } from '../lib/posts';

export async function getStaticProps() {
  const allPostsData = getSortedPostsData();
  return { props: { allPostsData } };
}

export default function Blog({ allPostsData }) {
  return (
    <Layout>
      <Head>
        <title>Blog — Sujal Kale</title>
      </Head>

      <div className="max-w-6xl mx-auto px-6 py-20 md:py-28">
        <div className="max-w-2xl mb-14 animate-slide-up">
          <p className="section-label">Writing</p>
          <h1 className="font-display font-extrabold text-4xl md:text-5xl text-white mb-4">
            Blog
          </h1>
          <p className="text-slate-400 text-lg leading-relaxed">
            Thoughts on web development, machine learning, and software engineering. I also write on{' '}
            <a
              href="https://auth.geeksforgeeks.org/user/sujalkale"
              target="_blank"
              rel="noopener noreferrer"
              className="text-teal-400 hover:underline"
            >
              GeeksForGeeks
            </a>
            .
          </p>
        </div>

        {allPostsData.length === 0 ? (
          <div className="card text-center py-16">
            <p className="text-slate-500 text-lg mb-2">No posts yet.</p>
            <p className="text-slate-600 text-sm">Check back soon!</p>
          </div>
        ) : (
          <div className="grid gap-4">
            {allPostsData.map(({ id, date, title }) => (
              <Link
                key={id}
                href={`/posts/${id}`}
                className="card flex items-center justify-between group"
              >
                <div>
                  <h2 className="font-display font-semibold text-white group-hover:text-teal-400 transition-colors duration-200 mb-1 text-lg">
                    {title}
                  </h2>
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
        )}
      </div>
    </Layout>
  );
}
