import React from 'react';
import { Link } from 'react-router-dom';
import {
  HelpCircle, Zap, ShieldCheck, ChevronDown,
  GraduationCap, Gift, UtensilsCrossed, CheckCircle2, Users, PartyPopper,
} from 'lucide-react';

/**
 * SEOSection — upgraded homepage content section for SEO and user guidance.
 *
 * REPLACES src/components/SEOSection.jsx (same component name, same export).
 * App.jsx already imports and renders <SEOSection /> between </main> and
 * the footer — no App.jsx change is needed.
 *
 * What this version adds over the old one:
 * - "What Is SpinWheel AI?" intro paragraphs (keyword-rich, indexable text)
 * - "Popular Ways to Use the Wheel" — 6 use-case cards, each linking to a
 *   matching blog post (internal links Google can follow)
 * - 2 extra FAQs (giveaway picker, classroom picker)
 * Everything the old version had (How to Use, Why Choose, FAQ) is kept.
 */
const SEOSection = () => {
  const faqs = [
    {
      q: "What is SpinWheel AI?",
      a: "SpinWheel AI is an advanced AI-powered wheel spinner and random picker tool. It allows you to instantly generate categories or item lists using AI, saving you time and making decision-making fun and effortless."
    },
    {
      q: "How does the AI Random Picker work?",
      a: "Simply enter a topic (like 'Dinner Ideas' or 'Team Names') into the AI Panel. Our integrated AI model will generate a high-quality list of options and automatically populate the wheel for you."
    },
    {
      q: "Is SpinWheel AI free to use?",
      a: "Yes! SpinWheel AI is completely free. We provide a daily baseline of AI generations, and you can unlock even more uses by watching a short rewarded ad."
    },
    {
      q: "Can I use SpinWheel AI on mobile?",
      a: "Absolutely. SpinWheel AI is fully responsive and optimized for all devices, including iPhones, Android phones, tablets, and desktops."
    },
    {
      q: "Can I use SpinWheel AI as a giveaway picker?",
      a: "Yes. Paste your entrants' names into the wheel, spin once, and the winner is picked live in front of everyone. Every name gets an equal-sized slice, so the draw is fair and transparent. See our giveaway guide for the full step-by-step process."
    },
    {
      q: "Can teachers use it as a classroom picker?",
      a: "Yes — that is one of its most popular uses. Load your class list into the wheel and spin to pick who answers, who presents, or who goes first. Nobody gets picked twice in a row, and every student has the same chance."
    }
  ];

  const uses = [
    {
      icon: <GraduationCap size={22} />,
      title: "Classroom Picker",
      desc: "Pick a random student to answer, present, or go first — fair, fast, and fun for the whole class.",
      to: "/blog/spin-wheel-for-classroom",
      linkText: "Classroom guide →",
    },
    {
      icon: <Gift size={22} />,
      title: "Giveaway Winner Picker",
      desc: "Draw a giveaway winner live from your entrants. Everyone watches the same fair spin.",
      to: "/blog/random-name-picker-giveaway",
      linkText: "Giveaway guide →",
    },
    {
      icon: <UtensilsCrossed size={22} />,
      title: "Dinner / What to Eat",
      desc: "Can't decide what to eat tonight? Put your meals on the wheel and let it choose in seconds.",
      to: "/blog/what-to-eat-dinner-wheel",
      linkText: "60+ dinner ideas →",
    },
    {
      icon: <CheckCircle2 size={22} />,
      title: "Yes or No Decisions",
      desc: "Stuck on a yes or no question? Spin the wheel and get an answer in seconds.",
      to: "/blog/yes-or-no-wheel",
      linkText: "50+ questions to spin →",
    },
    {
      icon: <Users size={22} />,
      title: "Random Teams",
      desc: "Split any group into fair teams in seconds — classroom, sports, or work teams.",
      to: "/blog/random-team-generator",
      linkText: "100+ team names →",
    },
    {
      icon: <PartyPopper size={22} />,
      title: "Truth or Dare",
      desc: "Turn game night into a spin: truth questions and dares for friends, kids, and couples.",
      to: "/blog/truth-or-dare-wheel",
      linkText: "100+ truths & dares →",
    },
    {
      icon: <Users size={22} />,
      title: "Wheel of Names",
      desc: "Pick a random name fairly for class, giveaways, meetings and games — everyone watches the same spin.",
      to: "/blog/wheel-of-names",
      linkText: "Name picker guide →",
    },
    {
      icon: <Gift size={22} />,
      title: "Prize Wheel",
      desc: "Create a spin to win prize wheel for events, classrooms, parties and shops in minutes.",
      to: "/blog/prize-wheel",
      linkText: "Prize ideas & lists →",
    },
    {
      icon: <CheckCircle2 size={22} />,
      title: "Random Number Picker",
      desc: "Pick a number from 1-10, 1-100 or any range for raffles, games and classroom turns.",
      to: "/blog/random-number-picker",
      linkText: "Number lists →",
    },
  ];

  return (
    <section className="mt-16 w-full max-w-4xl mx-auto px-4 pb-12 space-y-16">

      {/* 0. What Is SpinWheel AI? — keyword-rich intro for Google */}
      <div className="bg-white/60 backdrop-blur-sm rounded-3xl p-8 border border-white/40 shadow-sm">
        <h2 className="text-2xl font-black text-gray-900 mb-4">What Is SpinWheel AI?</h2>
        <p className="text-gray-600 leading-relaxed mb-4">
          SpinWheel AI is a free AI-powered <strong>spin wheel</strong> and <strong>random name picker</strong> you can
          use online — no signup, no download. Type any topic, and our AI fills your wheel instantly: names,
          dinner ideas, team names, prizes, questions, anything. Then spin the wheel online and let it pick
          one result at random. Every entry gets an equal slice, so every spin is fair.
        </p>
        <p className="text-gray-600 leading-relaxed">
          People use it as a <strong>wheel of names</strong> for classrooms and giveaways, a <strong>wheel spinner</strong> for
          decisions like what to eat or yes or no, and a <strong>giveaway picker</strong> and <strong>classroom picker</strong> that
          works on any phone or computer. If a group needs a decision without an argument, the wheel decides.
        </p>
      </div>

      {/* 1. Popular Ways to Use the Wheel — internal links to blog posts */}
      <div>
        <h2 className="text-2xl font-black text-gray-900 mb-8 text-center uppercase tracking-tight">
          Popular Ways to Use the Wheel
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {uses.map((use) => (
            <div key={use.to} className="p-6 rounded-2xl bg-gradient-to-br from-white to-violet-50 border border-violet-100 transition-transform hover:scale-[1.02]">
              <div className="text-violet-600 mb-3">{use.icon}</div>
              <h3 className="font-bold text-gray-800 mb-1">{use.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed mb-3">{use.desc}</p>
              <Link to={use.to} className="text-sm font-bold text-violet-600 hover:text-violet-800 transition-colors">
                {use.linkText}
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* 2. How to Use Section */}
      <div className="bg-white/60 backdrop-blur-sm rounded-3xl p-8 border border-white/40 shadow-sm">
        <h2 className="text-2xl font-black text-gray-900 mb-6 flex items-center gap-3">
          <HelpCircle className="text-violet-600" size={28} />
          How to Use the Spin Wheel
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { step: "1", title: "Enter Topic", desc: "Type a theme or use our AI Panel to generate ideas instantly." },
            { step: "2", title: "Customize", desc: "Add, remove, or edit items manually to get your wheel just right." },
            { step: "3", title: "Spin to Pick", desc: "Click 'SPIN' and let our random picker decide for you!" }
          ].map((item) => (
            <div key={item.step} className="relative">
              <span className="absolute -top-4 -left-2 text-6xl font-black text-violet-100/50 -z-10">{item.step}</span>
              <h3 className="font-bold text-gray-800 text-lg mb-2">{item.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Key Features */}
      <div>
        <h2 className="text-2xl font-black text-gray-900 mb-8 text-center uppercase tracking-tight">
          Why SpinWheel AI?
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { icon: <Zap />, title: "AI-Powered", desc: "The first random picker that thinks for you — type a topic, AI fills the wheel." },
            { icon: <ShieldCheck />, title: "Fair & Random", desc: "Advanced algorithms ensure 100% unbiased results, every spin." },
            { icon: <ShieldCheck />, title: "No Sign-up", desc: "Start spinning immediately without any registration." },
            { icon: <Zap />, title: "Free Forever", desc: "Unlimited spins, free. Extra AI generations unlock with a short ad." }
          ].map((feature, i) => (
             <div key={i} className="p-6 rounded-2xl bg-gradient-to-br from-white to-violet-50 border border-violet-100 transition-transform hover:scale-[1.02]">
                <div className="text-violet-600 mb-3">{feature.icon}</div>
                <h3 className="font-bold text-gray-800 mb-1">{feature.title}</h3>
                <p className="text-xs text-gray-500">{feature.desc}</p>
             </div>
          ))}
        </div>
        <ul className="mt-6 space-y-2 text-sm text-gray-600 max-w-xl mx-auto">
          <li>✓ <strong>Free</strong> — unlimited spins, no payment, no account.</li>
          <li>✓ <strong>No signup</strong> — open the site and spin in seconds.</li>
          <li>✓ <strong>AI-powered</strong> — Groq AI builds your wheel from any topic.</li>
          <li>✓ <strong>Works on phone</strong> — fully responsive on iPhone, Android, and desktop.</li>
        </ul>
      </div>

      {/* 4. FAQ Section */}
      <div className="space-y-6">
        <h2 className="text-2xl font-black text-gray-900 text-center">Frequently Asked Questions</h2>
        <dl className="space-y-4">
          {faqs.map((faq, i) => (
            <details key={i} className="group bg-white border border-gray-100 rounded-2xl overflow-hidden transition-all">
              <summary className="flex items-center justify-between p-5 cursor-pointer list-none font-bold text-gray-800 hover:bg-violet-50 transition-colors">
                {faq.q}
                <ChevronDown size={18} className="text-gray-400 transition-transform group-open:rotate-180" />
              </summary>
              <div className="px-5 pb-5 text-sm text-gray-500 leading-relaxed animate-fade-in">
                {faq.a}
              </div>
            </details>
          ))}
        </dl>
        <p className="text-center text-sm text-gray-500">
          Still curious? Read the full guides on our{" "}
          <Link to="/blog" className="font-bold text-violet-600 hover:text-violet-800">blog</Link>
          {" "}or check the{" "}
          <Link to="/faq" className="font-bold text-violet-600 hover:text-violet-800">FAQ page</Link>.
        </p>
      </div>

    </section>
  );
};

export default SEOSection;
