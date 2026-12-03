import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { User, ArrowLeft } from 'lucide-react';

/**
 * About Page — /about
 * Standalone crawlable page for Google AdSense approval.
 * Tells visitors who built SpinWheel AI and why.
 */
const AboutPage = () => {
  useEffect(() => {
    document.title = 'About SpinWheel AI - Free AI Wheel Spinner by Muhammad Burhan';
    // Update meta description dynamically
    let meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', 'About SpinWheel AI: a free AI-powered spin wheel and random picker built by Muhammad Burhan, a Full-Stack AI Developer. No signup, no personal data collected.');
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-white to-pink-50 font-poppins">
      {/* Top Nav Bar */}
      <nav className="bg-white border-b border-gray-100 px-4 py-4 sticky top-0 z-10 shadow-sm">
        <div className="max-w-4xl mx-auto flex items-center gap-4">
          <Link
            to="/"
            className="flex items-center gap-2 text-gray-600 hover:text-violet-600 transition-colors font-medium text-sm"
          >
            <ArrowLeft size={16} />
            Back to SpinWheel AI
          </Link>
          <span className="text-gray-300">|</span>
          <div className="flex items-center gap-2">
            <span className="text-xl">🎡</span>
            <span className="font-black bg-gradient-to-r from-violet-600 to-pink-500 bg-clip-text text-transparent text-sm">
              SpinWheel AI
            </span>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <div className="p-3 bg-violet-100 rounded-2xl">
            <User className="text-violet-600" size={32} />
          </div>
          <div>
            <h1 className="text-3xl font-black text-gray-900">About SpinWheel AI</h1>
            <p className="text-gray-500 text-sm mt-1">A free tool, built by a developer, for everyone who needs a fair pick.</p>
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 space-y-8 leading-relaxed">

          {/* Section 1 */}
          <section aria-labelledby="section-1">
            <h2 id="section-1" className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
              <span className="w-7 h-7 rounded-full bg-violet-100 text-violet-700 text-sm font-black flex items-center justify-center">1</span>
              What is SpinWheel AI?
            </h2>
            <p className="text-gray-600 mb-3">
              <strong>SpinWheel AI</strong> (<a href="https://spinwheelai.online" className="text-violet-600 hover:underline">spinwheelai.online</a>) is a free, AI-powered spin wheel and random picker. You type any topic — for example "Dinner Ideas", "Team Names", or "Classroom Groups" — and AI instantly fills the wheel with options. Then you spin, and the wheel picks one for you.
            </p>
            <p className="text-gray-600">
              There is no signup, no login, and no download. It works in your browser on a phone, tablet, or computer. Spins are unlimited, and you get 10 free AI generations per day.
            </p>
          </section>

          {/* Section 2 */}
          <section aria-labelledby="section-2">
            <h2 id="section-2" className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
              <span className="w-7 h-7 rounded-full bg-violet-100 text-violet-700 text-sm font-black flex items-center justify-center">2</span>
              Who built it?
            </h2>
            <p className="text-gray-600 mb-3">
              SpinWheel AI was built by <strong>Muhammad Burhan</strong>, a Full-Stack AI Developer from Pakistan. Burhan builds AI web apps with React, FastAPI, and Python, and works with large language models, retrieval-augmented generation (RAG), and AI agents.
            </p>
            <p className="text-gray-600 mb-3">
              His other projects include Faceless AI Studio, an automated AI video generation tool that won the AWS Nova Hackathon, and FINISH AI, a career and skill-building platform he led as backend team lead.
            </p>
            <p className="text-gray-600">
              You can see more of his work at{' '}
              <a href="https://www.mburhan.tech/" target="_blank" rel="noopener noreferrer" className="text-violet-600 hover:underline">
                mburhan.tech
              </a>
              {' '}and on{' '}
              <a href="https://github.com/coddies" target="_blank" rel="noopener noreferrer" className="text-violet-600 hover:underline">
                GitHub
              </a>
              .
            </p>
          </section>

          {/* Section 3 */}
          <section aria-labelledby="section-3">
            <h2 id="section-3" className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
              <span className="w-7 h-7 rounded-full bg-violet-100 text-violet-700 text-sm font-black flex items-center justify-center">3</span>
              Why was it built?
            </h2>
            <p className="text-gray-600 mb-3">
              Most spin wheel tools make you type every item by hand. That is slow, and it is hard to think of good options on the spot — especially for teachers picking students, hosts running a giveaway, or a family that cannot decide what to eat.
            </p>
            <p className="text-gray-600">
              SpinWheel AI removes that work. You describe what you need in one line, AI suggests the options, and the wheel makes a fair, random pick. The goal is simple: a decision in seconds, with no setup and no fuss.
            </p>
          </section>

          {/* Section 4 */}
          <section aria-labelledby="section-4">
            <h2 id="section-4" className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
              <span className="w-7 h-7 rounded-full bg-violet-100 text-violet-700 text-sm font-black flex items-center justify-center">4</span>
              What can you use it for?
            </h2>
            <ul className="list-disc pl-6 text-gray-600 space-y-2">
              <li><strong>Teachers:</strong> pick a student to answer, form teams, or choose a presenter.</li>
              <li><strong>Giveaways and events:</strong> pick a winner fairly, in front of everyone.</li>
              <li><strong>Everyday decisions:</strong> dinner ideas, movie night, weekend plans.</li>
              <li><strong>Teams at work:</strong> assign tasks, pick a topic, or break a tie.</li>
              <li><strong>Games and parties:</strong> truth or dare, quiz topics, and challenges.</li>
            </ul>
          </section>

          {/* Section 5 */}
          <section aria-labelledby="section-5">
            <h2 id="section-5" className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
              <span className="w-7 h-7 rounded-full bg-violet-100 text-violet-700 text-sm font-black flex items-center justify-center">5</span>
              Is it really free?
            </h2>
            <p className="text-gray-600 mb-3">
              Yes. Spinning the wheel is free and unlimited. AI generation is free up to 10 times per day, and resets every 24 hours. The site is supported by advertising, which is why you may see ads while you use it.
            </p>
            <p className="text-gray-600">
              We do not collect your personal data. Your wheel items are saved only in your own browser, and you never need to create an account. Read the full{' '}
              <Link to="/privacy-policy" className="text-violet-600 hover:underline">Privacy Policy</Link> for details.
            </p>
          </section>

          {/* Section 6 - Contact */}
          <section aria-labelledby="section-6" className="bg-gradient-to-br from-violet-50 to-pink-50 rounded-2xl p-6 border border-violet-100">
            <h2 id="section-6" className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
              <span className="w-7 h-7 rounded-full bg-violet-100 text-violet-700 text-sm font-black flex items-center justify-center">6</span>
              Contact
            </h2>
            <p className="text-gray-600 mb-3">
              Questions, feedback, or a feature you would like to see? Send an email — we read every message.
            </p>
            <p className="text-gray-700 font-medium">
              📧 Email:{' '}
              <a href="mailto:spinwheelai@spinwheelai.online" className="text-violet-600 hover:underline">
                spinwheelai@spinwheelai.online
              </a>
            </p>
            <p className="text-gray-500 text-sm mt-2">We aim to respond within 24–48 business hours.</p>
          </section>

        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 py-6 px-4 mt-8 text-center">
        <p className="text-xs text-gray-400">
          © 2026 SpinWheel AI. All rights reserved. |{' '}
          <Link to="/" className="hover:text-violet-600 transition-colors">Home</Link>{' | '}
          <Link to="/blog" className="hover:text-violet-600 transition-colors">Blog</Link>{' | '}
          <Link to="/contact" className="hover:text-violet-600 transition-colors">Contact</Link>
        </p>
      </footer>
    </div>
  );
};

export default AboutPage;
