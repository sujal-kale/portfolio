import Head from 'next/head';
import Layout, { siteTitle } from '../components/layout';
import utilStyles from '../styles/utils.module.css';
import Link from 'next/link';
import Date from '../components/date';

import { getSortedPostsData } from '../lib/posts';

export async function getStaticProps(params) {
  const allPostsData = getSortedPostsData();
  return{
    props: {
      allPostsData, // blog posts will be passed to the Home component as a prop
  },
  };
}

export default function Home({ allPostsData }) {
  return (
    <Layout home>
      <Head>
        <title>{siteTitle}</title>
      </Head>
      <section className={utilStyles.headingMd}>
        <p>Hi, I'm Sujal Kale 👋
I'm a final-year Electronics & Telecommunications Engineering student at JSPM's Jayawantrao Sawant College of Engineering, passionate about building things for the web and solving real-world problems with technology.
I work with Python, Django, JavaScript, and C++, and I've had hands-on experience as a Web Development Intern and an AI/ML Intern — from integrating chatbots to training machine learning models for healthcare predictions.
Whether it's crafting a CNN model to detect plant diseases, building an ERP system for a college department, or creating an interactive wedding card editor — I love turning ideas into working products.
I also contribute to the developer community as a technical writer on GeeksForGeeks, making complex topics accessible for beginners and pros alike.
I'm currently looking for opportunities where I can grow, contribute, and build meaningful software. Let's connect!</p>
        <p>
          (This is a sample website - you’ll be building a site like this on{' '}
          <a href="https://nextjs.org/learn">our Next.js tutorial</a>.)
        </p>
      </section>
    <section className={`${utilStyles.headingMd} ${utilStyles.padding1px}`}>
        <h2 className={utilStyles.headingLg}>Blog</h2>
        <ul className={utilStyles.list}>
          {allPostsData.map(({ id, date, title }) => (
            <li className={utilStyles.listItem} key={id}>
  <Link href={`/posts/${id}`}>{title}</Link>
  <br />
  <small className={utilStyles.lightText}>
    <Date dateString={date} />
  </small>
</li>
          ))}
        </ul>
      </section>
    </Layout>
  );
}