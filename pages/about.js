import Head from 'next/head';
import Layout from '../components/layout';

const skills = [
  { category: 'Languages', items: ['C++', 'JavaScript', 'Python', 'SQL'] },
  { category: 'Frameworks', items: ['Django', 'React', 'Next.js', 'FastAPI'] },
  { category: 'AI / ML', items: ['TensorFlow', 'Keras', 'scikit-learn', 'OpenCV'] },
  { category: 'Tools', items: ['Git', 'AWS', 'MySQL', 'REST APIs'] },
];

const experience = [
  {
    role: 'Web Development Intern',
    org: 'AI Pune',
    period: 'Jun 2024 – Aug 2024',
    desc: 'Contributed to backend development with a focus on chatbot integration by integrating Google Dialogflow into the existing system, configuring intents, entities, and responses for smooth conversational flow, and ensuring seamless communication between the chatbot and frontend interface',
  },
  {
    role: 'AI / ML Intern',
    org: 'Edunet Foundation',
    period: 'Jan 2024 – Mar 2024',
    desc: 'Collected and preprocessed healthcare data ensuring quality and readiness for analysis, developed and implemented machine learning models to predict outcomes for diabetic patients, and optimized models to improve accuracy and ensure reliable predictions.',
  },
  {
    role: 'Technical Writer',
    org: 'GeeksForGeeks',
    period: 'Jun 2024 – Aug 2024',
    desc: 'Researched, wrote, and published in-depth technical articles, created content tailored for beginners to advanced developers with clear explanations and best practices, and achieved 300+ impressions within the first month of publication.',
  },
];

export default function About() {
  return (
    <Layout>
      <Head>
        <title>About — Sujal Kale</title>
      </Head>

      <div className="max-w-6xl mx-auto px-6 py-20 md:py-28">
        {/* Header */}
        <div className="max-w-2xl mb-20 animate-slide-up">
          <p className="section-label">Get to know me</p>
          <h1 className="font-display font-extrabold text-4xl md:text-5xl text-white mb-6">
            About Me
          </h1>
          <p className="text-slate-400 text-lg leading-relaxed">
            I'm a final-year Electronics & Telecommunications Engineering student at{' '}
            <span className="text-slate-200">JSPM's Jayawantrao Sawant College of Engineering</span>,
            passionate about building things for the web and solving real-world problems with technology.
          </p>
        </div>

        <div className="grid md:grid-cols-5 gap-16 mb-20">
          {/* Story */}
          <div className="md:col-span-3 space-y-5 text-slate-400 leading-relaxed">
            <p>
              My journey into tech started with a curiosity about how software shapes the world. Over time,
              that curiosity evolved into a genuine love for building, whether it's a CNN model to detect plant
              diseases, an ERP system for a college department, or an interactive wedding card editor.
            </p>
            <p>
              I've had hands-on experience as both a Web Development Intern and an AI/ML Intern, working across
              the stack from integrating chatbots to training machine learning models for healthcare predictions.
              I enjoy the intersection of software engineering and intelligent systems.
            </p>
            <p>
              Beyond coding, I contribute to the developer community as a technical writer on GeeksForGeeks,
              making complex topics accessible for beginners and pros alike.
            </p>
            <p className="text-slate-300">
              I'm currently looking for opportunities where I can grow, contribute, and build meaningful software.
              Let's connect!
            </p>
          </div>

          {/* Quick facts */}
          <div className="md:col-span-2">
            <div className="card space-y-5">
              <p className="section-label">Education</p>
              {[
                { label: 'Degree', value: 'B.E. in Electronics & Telecommunications' },
                { label: 'College', value: "JSPM's Jayawantrao Sawant College of Engineering" },
                { label: 'Year', value: '2022 - 2026' },
                { label: 'Location', value: 'Pune, Maharashtra, India' },
                { label: 'Open To', value: 'Full-time & Internship roles' },
              ].map(({ label, value }) => (
                <div key={label} className="flex flex-col gap-0.5">
                  <span className="text-xs text-slate-400 uppercase tracking-wider">{label}</span>
                  <span className="text-sm text-slate-200 font-medium">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Skills */}
        <div className="mb-20">
          <p className="section-label">What I work with</p>
          <h2 className="font-display font-bold text-2xl text-white mb-8">Skills & Technologies</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {skills.map(({ category, items }) => (
              <div key={category} className="card">
                <p className="text-xs font-display font-semibold text-teal-400/80 uppercase tracking-widest mb-4">
                  {category}
                </p>
                <ul className="space-y-2">
                  {items.map((item) => (
                    <li key={item} className="text-sm text-slate-300 flex items-center gap-2">
                      <span className="w-1 h-1 rounded-full bg-teal-400/50 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Experience */}
        <div>
          <p className="section-label">Background</p>
          <h2 className="font-display font-bold text-2xl text-white mb-8">Experience</h2>
          <div className="relative pl-6 border-l border-white/5 space-y-10">
            {experience.map(({ role, org, period, desc }, i) => (
              <div key={i} className="relative">
                <span className="absolute -left-[25px] top-1 w-3 h-3 rounded-full bg-navy-700 border-2 border-teal-400/50" />
                <p className="text-xs text-slate-500 mb-1 font-mono">{period}</p>
                <h3 className="font-display font-semibold text-white text-lg">{role}</h3>
                <p className="text-teal-400/80 text-sm mb-3">{org}</p>
                <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}
