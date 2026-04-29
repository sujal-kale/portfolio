import Head from 'next/head';
import Layout from '../components/layout';
import Link from 'next/link';

const projects = [
  {
    title: 'Plant Disease Detection',
    description:
      'A CNN-based deep learning model that detects plant diseases from leaf images with high accuracy. Built using TensorFlow/Keras, trained on the PlantVillage dataset.',
    tags: ['Python', 'TensorFlow', 'CNN', 'OpenCV'],
    github: 'https://github.com/sujal-kale/plant_disease_detection',
    live: null,
    featured: true,
  },
  {
    title: 'College ERP System',
    description:
      'A full-featured ERP system for a college department — managing students, faculty, timetables, attendance, and results. Built with Django and PostgreSQL.',
    tags: ['Django', 'Python', 'PostgreSQL', 'HTML/CSS'],
    github: 'https://github.com/sujal-kale/JSPM_ENTC_ERP',
    live: null,
    featured: true,
  },
  {
    title: 'Interactive Wedding Card Editor',
    description:
      'A drag-and-drop wedding invitation editor allowing couples to personalise templates, add photos, and download print-ready cards.',
    tags: ['JavaScript', 'React', 'Canvas API', 'CSS'],
    github: 'https://github.com/sujal-kale/weddingcardeditor',
    live: null,
    featured: true,
  },
  {
    title: 'Healthcare Prediction Model',
    description:
      'An ML pipeline for predicting patient health outcomes using clinical data. Implemented during AI/ML internship with scikit-learn and data preprocessing pipelines.',
    tags: ['Python', 'scikit-learn', 'Pandas', 'ML'],
    github: 'https://github.com/sujal-kale/HealthcarePrediction',
    live: null,
    featured: false,
  },
  {
    title: 'Chatbot Integration',
    description:
      'Integrated a conversational AI chatbot into a production web application, enabling users to get contextual support and FAQs answered in real time.',
    tags: ['Python', 'Django', 'NLP', 'REST API'],
    github: 'https://github.com/sujal-kale',
    live: null,
    featured: false,
  },
];

function GitHubIcon() {
  return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function ExternalIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
    </svg>
  );
}

export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);

  return (
    <Layout>
      <Head>
        <title>Projects — Sujal Kale</title>
      </Head>

      <div className="max-w-6xl mx-auto px-6 py-20 md:py-28">
        {/* Header */}
        <div className="max-w-2xl mb-16 animate-slide-up">
          <p className="section-label">What I've built</p>
          <h1 className="font-display font-extrabold text-4xl md:text-5xl text-white mb-4">
            Projects
          </h1>
          <p className="text-slate-400 text-lg leading-relaxed">
            A selection of projects I've built from machine learning models to full-stack web applications.
          </p>
        </div>

        {/* Featured */}
        <div className="mb-16">
          <p className="section-label mb-6">Featured</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {featured.map(({ title, description, tags, github, live }) => (
              <div key={title} className="card group flex flex-col">
                <div className="flex items-start justify-between mb-4">
                  <div className="p-2 bg-teal-400/10 rounded-lg">
                    <svg className="w-5 h-5 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                    </svg>
                  </div>
                  <div className="flex gap-2">
                    {github && (
                      <a
                        href={github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-500 hover:text-teal-400 transition-colors"
                        aria-label="GitHub"
                      >
                        <GitHubIcon />
                      </a>
                    )}
                    {live && (
                      <a
                        href={live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-500 hover:text-teal-400 transition-colors"
                        aria-label="Live demo"
                      >
                        <ExternalIcon />
                      </a>
                    )}
                  </div>
                </div>

                <h2 className="font-display font-semibold text-white text-lg mb-2 group-hover:text-teal-400 transition-colors">
                  {title}
                </h2>
                <p className="text-slate-400 text-sm leading-relaxed flex-1 mb-5">{description}</p>

                <div className="flex flex-wrap gap-2 mt-auto">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs text-slate-500 bg-white/5 px-2 py-0.5 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Other Projects */}
        {others.length > 0 && (
          <div>
            <p className="section-label mb-6">Other noteworthy projects</p>
            <div className="grid md:grid-cols-2 gap-4">
              {others.map(({ title, description, tags, github, live }) => (
                <div key={title} className="card group flex gap-4 items-start">
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-display font-semibold text-white group-hover:text-teal-400 transition-colors">
                        {title}
                      </h3>
                      <div className="flex gap-2">
                        {github && (
                          <a
                            href={github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-slate-500 hover:text-teal-400 transition-colors"
                          >
                            <GitHubIcon />
                          </a>
                        )}
                        {live && (
                          <a
                            href={live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-slate-500 hover:text-teal-400 transition-colors"
                          >
                            <ExternalIcon />
                          </a>
                        )}
                      </div>
                    </div>
                    <p className="text-slate-400 text-sm leading-relaxed mb-3">{description}</p>
                    <div className="flex flex-wrap gap-2">
                      {tags.map((tag) => (
                        <span key={tag} className="text-xs text-slate-500 bg-white/5 px-2 py-0.5 rounded">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* GitHub CTA */}
        <div className="mt-16 text-center">
          <p className="text-slate-500 text-sm mb-4">Want to see more?</p>
          <a
            href="https://github.com/sujal-kale"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >
            <GitHubIcon />
            View GitHub Profile
          </a>
        </div>
      </div>
    </Layout>
  );
}
