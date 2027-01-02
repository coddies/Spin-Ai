import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, BookOpen, Clock, Calendar, ChevronRight, ArrowRight, Sparkles } from 'lucide-react';

/**
 * Blog Index Page — /blog
 * Practical spin-wheel guides: classroom, giveaways, dinner,
 * decisions, teams and parties. Featured post + category filters.
 */

const posts = [
  {
    slug: 'random-name-generator',
    title: 'Random Name Generator: Spin a Name Wheel for Baby, Character and Pet Names',
    excerpt: 'Spin a free random name generator wheel for baby names, character names, usernames and pet names. Copy-paste boy, girl, fantasy and unisex lists. No signup.',
    readTime: '10 min read',
    date: 'January 2027',
    category: 'Name Ideas',
    emoji: '🏷️',
    categoryColor: 'bg-indigo-100 text-indigo-700',
  },
  {
    slug: 'random-activity-generator',
    title: 'Random Activity Generator: Spin a What To Do Wheel When You Are Bored',
    excerpt: 'Spin a free random activity generator wheel when you are bored. Copy-paste at-home, outdoor, kids, couples and no-phone activity lists. No signup.',
    readTime: '10 min read',
    date: 'January 2027',
    category: 'Boredom Busters',
    emoji: '🎲',
    categoryColor: 'bg-teal-100 text-teal-700',
  },
  {
    slug: 'random-emoji-generator',
    title: 'Random Emoji Generator: Spin an Emoji Wheel for Games, Stories and Chat',
    excerpt: 'Spin a free random emoji generator wheel for emoji games, story prompts, charades and chat challenges. Copy-paste face, animal, food and symbol lists. No signup.',
    readTime: '10 min read',
    date: 'December 2026',
    category: 'Emoji Games',
    emoji: '😀',
    categoryColor: 'bg-yellow-100 text-yellow-700',
  },
  {
    slug: 'random-country-generator',
    title: 'Random Country Generator: Spin a Country Wheel for Travel, Class and Games',
    excerpt: 'Spin a free random country generator wheel to pick a country for travel dreams, geography class, quizzes and games. Copy-paste continent lists. No signup.',
    readTime: '10 min read',
    date: 'December 2026',
    category: 'Geography Games',
    emoji: '🌍',
    categoryColor: 'bg-sky-100 text-sky-700',
  },
  {
    slug: 'random-question-generator',
    title: 'Random Question Generator: Spin a Question Wheel for Friends, Couples and Class',
    excerpt: 'Spin a free random question generator wheel for friends, couples, classrooms and teams. Copy-paste fun, deep, kids and conversation questions. No signup.',
    readTime: '10 min read',
    date: 'December 2026',
    category: 'Conversation Games',
    emoji: '❓',
    categoryColor: 'bg-violet-100 text-violet-700',
  },
  {
    slug: 'random-animal-generator',
    title: 'Random Animal Generator: Spin an Animal Wheel for Kids, Class and Games',
    excerpt: 'Spin a free random animal generator wheel for kids, classrooms and games. Copy-paste farm, wild, ocean and bird lists for charades, drawing and animal facts. No signup.',
    readTime: '10 min read',
    date: 'December 2026',
    category: 'Kids and Classroom',
    emoji: '🦁',
    categoryColor: 'bg-amber-100 text-amber-700',
  },
  {
    slug: 'exercise-wheel',
    title: 'Exercise Wheel: Spin a Random Workout at Home (No Equipment Lists)',
    excerpt: 'Spin a free exercise wheel for a random workout at home. Copy-paste beginner, no-equipment, kids and desk-stretch lists, simple rules and safety tips. No signup.',
    readTime: '10 min read',
    date: 'December 2026',
    category: 'Fitness and Home',
    emoji: '💪',
    categoryColor: 'bg-green-100 text-green-700',
  },
  {
    slug: 'random-color-generator',
    title: 'Random Color Generator: Spin a Color Wheel for Art, Class and Games',
    excerpt: 'Spin a free random color generator wheel for art challenges, classroom color games, team colors and palettes. Copy-paste rainbow, basic and pastel lists, no signup.',
    readTime: '10 min read',
    date: 'December 2026',
    category: 'Art and Classroom',
    emoji: '🎨',
    categoryColor: 'bg-pink-100 text-pink-700',
  },
  {
    slug: 'random-word-generator',
    title: 'Random Word Generator: Spin a Word Wheel for Writing, Class and Games',
    excerpt: 'Spin a free random word generator wheel for writing prompts, vocabulary practice, Pictionary and charades. Copy-paste noun, verb and adjective lists, no signup.',
    readTime: '10 min read',
    date: 'December 2026',
    category: 'Classroom Tools',
    emoji: '📝',
    categoryColor: 'bg-blue-100 text-blue-700',
  },
  {
    slug: 'random-letter-generator',
    title: 'Random Letter Generator: Spin an Alphabet Wheel From A to Z',
    excerpt: 'Spin a free random letter generator and alphabet wheel A to Z for Name Place Animal Thing, classroom phonics, word games and spelling. Copy-paste lists, no signup.',
    readTime: '10 min read',
    date: 'December 2026',
    category: 'Classroom Tools',
    emoji: '🔤',
    categoryColor: 'bg-blue-100 text-blue-700',
  },
  {
    slug: 'decision-wheel',
    title: 'Decision Wheel: A Random Decision Maker for When You Cannot Decide',
    excerpt: 'Cannot decide? Use a free decision wheel and random decision maker with copy-paste lists for today, weekends, date night, work and family. No signup.',
    readTime: '10 min read',
    date: 'December 2026',
    category: 'Decision Tools',
    emoji: '🧭',
    categoryColor: 'bg-green-100 text-green-700',
  },
  {
    slug: 'icebreaker-questions-wheel',
    title: 'Icebreaker Questions Wheel: 80+ Questions for Work, Teams, Classrooms and Parties',
    excerpt: 'Spin a free icebreaker questions wheel with 80+ questions for work meetings, remote teams, classrooms and parties. Copy-paste lists, rules and tips. No signup.',
    readTime: '10 min read',
    date: 'December 2026',
    category: 'Team Tools',
    emoji: '🧊',
    categoryColor: 'bg-blue-100 text-blue-700',
  },
  {
    slug: 'would-you-rather-wheel',
    title: 'Would You Rather Wheel: 100+ Questions to Spin With Friends, Kids and Teams',
    excerpt: 'Spin a free would you rather wheel with 100+ questions for friends, kids, couples, classrooms and work. Copy-paste lists, rules and game variations. No signup.',
    readTime: '11 min read',
    date: 'December 2026',
    category: 'Party Games',
    emoji: '🤔',
    categoryColor: 'bg-pink-100 text-pink-700',
  },
  {
    slug: 'spin-the-bottle-alternatives',
    title: 'Spin the Bottle Alternatives: 12 Fun Party Games to Play With a Wheel',
    excerpt: 'Looking for spin the bottle alternatives? Try 12 fun, inclusive party games with a free spin wheel: truth or dare, would you rather, compliment spin and more.',
    readTime: '10 min read',
    date: 'December 2026',
    category: 'Party Games',
    emoji: '🍾',
    categoryColor: 'bg-pink-100 text-pink-700',
  },
  {
    slug: 'wheel-of-names',
    title: 'Wheel of Names: Free Random Name Picker Wheel (Pick a Name Fairly)',
    excerpt: 'Use a free wheel of names to pick a random name fairly for class, giveaways, teams and games. Copy-paste lists, no-repeat rules and fairness tips. No signup.',
    readTime: '12 min read',
    date: 'December 2026',
    category: 'Name Picker',
    emoji: '🎡',
    categoryColor: 'bg-violet-100 text-violet-700',
  },
  {
    slug: 'secret-santa-name-picker',
    title: 'Secret Santa Name Picker: Draw Names Fairly With a Spin Wheel',
    excerpt: 'Draw Secret Santa names fairly with a free spin wheel. Copy-paste rules, budget guide, gift ideas, couple exclusions and remote team tips. No signup.',
    readTime: '13 min read',
    date: 'December 2026',
    category: 'Gift Exchange',
    emoji: '🎅',
    categoryColor: 'bg-red-100 text-red-700',
  },
  {
    slug: 'movie-picker-wheel',
    title: 'Movie Picker Wheel: What Movie Should I Watch Tonight? Spin to Decide',
    excerpt: 'Cannot decide what movie to watch tonight? Use a free movie picker wheel with copy-paste lists for family night, date night, comedy, horror and classics. No signup.',
    readTime: '10 min read',
    date: 'December 2026',
    category: 'Movie Night',
    emoji: '🎬',
    categoryColor: 'bg-indigo-100 text-indigo-700',
  },
  {
    slug: 'chore-wheel',
    title: 'Chore Wheel: Spin to Assign Household Chores Fairly (Kids, Roommates and Families)',
    excerpt: 'Use a free chore wheel to assign household chores fairly. Copy-paste chore lists for kids, teens, roommates and families, plus rules that stop arguments. No signup.',
    readTime: '9 min read',
    date: 'December 2026',
    category: 'Family and Home',
    emoji: '🧹',
    categoryColor: 'bg-green-100 text-green-700',
  },
  {
    slug: 'prize-wheel',
    title: 'Prize Wheel: Create a Spin to Win Wheel (Prize Ideas and Free Lists)',
    excerpt: 'Create a free prize wheel online in minutes. Copy-paste prize lists for classrooms, events, parties and shops, spin to win ideas, and fair rules. No signup.',
    readTime: '9 min read',
    date: 'December 2026',
    category: 'Events and Prizes',
    emoji: '🏆',
    categoryColor: 'bg-amber-100 text-amber-700',
  },
  {
    slug: 'random-number-picker',
    title: 'Random Number Picker: Spin a Number Wheel (1-10, 1-100, and More)',
    excerpt: 'Use a random number picker wheel to pick a number from 1-10, 1-100 or any range. Copy-paste number lists, raffle and classroom tips, and a free number wheel. No signup.',
    readTime: '8 min read',
    date: 'December 2026',
    category: 'Number Tools',
    emoji: '🔢',
    categoryColor: 'bg-blue-100 text-blue-700',
  },
  {
    slug: 'truth-or-dare-wheel',
    title: 'Truth or Dare Wheel: 100+ Truth Questions and Dares to Spin',
    excerpt: 'Spin a truth or dare wheel for your next party or game night. 100+ truth or dare questions and dare ideas for friends, kids, and couples — plus rules to keep it fun and safe. Free, no signup.',
    readTime: '9 min read',
    date: 'December 2026',
    category: 'Party Games',
    emoji: '🎉',
    categoryColor: 'bg-pink-100 text-pink-700',
  },
  {
    slug: 'random-team-generator',
    title: 'Random Team Generator: 100+ Team Names + Fair Teams in Seconds',
    excerpt: 'Need fair teams fast? Use a random team generator to split names in seconds. 100+ team names for classroom, sports and work, 4 fair split methods, and team-size charts. Free, no signup.',
    readTime: '9 min read',
    date: 'December 2026',
    category: 'Team Tools',
    emoji: '👥',
    categoryColor: 'bg-blue-100 text-blue-700',
  },
  {
    slug: 'yes-or-no-wheel',
    title: 'Yes or No Wheel: Decide in Seconds — 50+ Questions to Spin',
    excerpt: 'Stuck on a yes or no question? Use a yes or no wheel to decide in seconds. 50+ ready questions, 7 rules to follow the result, and weighted wheel setups. Free, no signup.',
    readTime: '8 min read',
    date: 'December 2026',
    category: 'Decision Tools',
    emoji: '✅',
    categoryColor: 'bg-green-100 text-green-700',
  },
  {
    slug: 'what-to-eat-dinner-wheel',
    title: 'What to Eat Tonight? Spin the Dinner Wheel — 60+ Dinner Ideas',
    excerpt: 'What to eat tonight? Use a dinner wheel to decide in 10 seconds. 60+ dinner ideas, a 7-day dinner plan, and a free random dinner picker. No signup.',
    readTime: '9 min read',
    date: 'December 2026',
    category: 'Dinner Ideas',
    emoji: '🍽️',
    categoryColor: 'bg-violet-100 text-violet-700',
  },
  {
    slug: 'random-name-picker-giveaway',
    title: 'Random Name Picker for Giveaways: Pick a Winner Fairly in Seconds',
    excerpt: 'Use a random name picker for giveaways to pick a winner fairly in seconds. Step-by-step giveaway guide, fairness tips, and mistakes to avoid. Free, no signup.',
    readTime: '8 min read',
    date: 'December 2026',
    category: 'Giveaways',
    emoji: '🎁',
    categoryColor: 'bg-pink-100 text-pink-700',
  },
  {
    slug: 'spin-wheel-for-classroom',
    title: 'Spin Wheel for Classroom: Pick Students, Teams and Winners Fairly',
    excerpt: 'Use a spin wheel for classroom picks: a random student picker that chooses who answers, forms teams, and picks winners fairly. Free, no signup.',
    readTime: '9 min read',
    date: 'December 2026',
    category: 'For Teachers',
    emoji: '🎓',
    categoryColor: 'bg-violet-100 text-violet-700',
  },
];

// Category filters, in the order the posts appear
const categories = ['All', ...Array.from(new Set(posts.map((p) => p.category)))];

const BlogPage = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    document.title = 'SpinWheel AI Blog | Classroom, Giveaway, Dinner, Team & Party Guides';
    let meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', 'Practical spin wheel guides people actually search for: classroom name picker, giveaway winner picker, dinner wheel, yes or no wheel, random team generator, truth or dare and number picker. Free, no signup.');
    window.scrollTo(0, 0);
  }, []);

  const filtered = activeCategory === 'All'
    ? posts
    : posts.filter((p) => p.category === activeCategory);
  const featured = filtered[0];
  const rest = filtered.slice(1);

  const countFor = (cat) =>
    cat === 'All' ? posts.length : posts.filter((p) => p.category === cat).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-white to-pink-50 font-poppins">
      {/* Nav */}
      <nav className="bg-white border-b border-gray-100 px-4 py-4 sticky top-0 z-10 shadow-sm">
        <div className="max-w-5xl mx-auto flex items-center gap-4">
          <Link to="/" className="flex items-center gap-2 text-gray-600 hover:text-violet-600 transition-colors font-medium text-sm">
            <ArrowLeft size={16} />
            Back to SpinWheel AI
          </Link>
          <span className="text-gray-300">|</span>
          <div className="flex items-center gap-2">
            <span className="text-xl">🎡</span>
            <span className="font-black bg-gradient-to-r from-violet-600 to-pink-500 bg-clip-text text-transparent text-sm">SpinWheel AI</span>
          </div>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-100 text-violet-700 text-xs font-bold mb-4">
            <BookOpen size={14} />
            Practical guides — free to read
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-gray-900 mb-4">
            SpinWheel AI <span className="bg-gradient-to-r from-violet-600 to-pink-500 bg-clip-text text-transparent">Blog</span>
          </h1>
          <p className="text-gray-500 max-w-2xl mx-auto leading-relaxed">
            Practical guides for using a spin wheel in real life — pick students fairly in the
            classroom, draw giveaway winners, decide dinner, make yes-or-no decisions, split
            fair teams, and run party games.
          </p>
          <p className="text-gray-400 text-sm mt-4">
            {posts.length} guides · Updated January 2027
          </p>
        </div>

        {/* Featured post */}
        {featured && (
          <Link
            to={`/blog/${featured.slug}`}
            className="group block bg-white rounded-3xl border border-violet-100 shadow-md hover:shadow-lg hover:border-violet-300 transition-all overflow-hidden mb-10"
          >
            <div className="h-2 bg-gradient-to-r from-violet-500 via-pink-500 to-orange-400" />
            <div className="p-6 sm:p-8 flex flex-col sm:flex-row gap-6 items-start">
              <div className="text-6xl sm:text-7xl leading-none shrink-0">{featured.emoji}</div>
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full bg-violet-100 text-violet-700">
                    <Sparkles size={12} /> Featured guide
                  </span>
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${featured.categoryColor}`}>
                    {featured.category}
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-black text-gray-900 mb-2 group-hover:text-violet-700 transition-colors leading-snug">
                  {featured.title}
                </h2>
                <p className="text-sm text-gray-500 leading-relaxed mb-4">{featured.excerpt}</p>
                <div className="flex flex-wrap items-center gap-4 text-xs text-gray-400">
                  <span className="flex items-center gap-1"><Clock size={12} />{featured.readTime}</span>
                  <span className="flex items-center gap-1"><Calendar size={12} />{featured.date}</span>
                  <span className="text-violet-600 font-bold flex items-center gap-1 group-hover:gap-2 transition-all">
                    Read guide <ArrowRight size={14} />
                  </span>
                </div>
              </div>
            </div>
          </Link>
        )}

        {/* Category filters */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={
                activeCategory === cat
                  ? 'px-4 py-2 rounded-full text-sm font-bold bg-violet-600 text-white shadow-sm transition-colors'
                  : 'px-4 py-2 rounded-full text-sm font-semibold bg-white text-gray-600 border border-gray-200 hover:border-violet-300 hover:text-violet-700 transition-colors'
              }
            >
              {cat} <span className={activeCategory === cat ? 'text-violet-200' : 'text-gray-400'}>({countFor(cat)})</span>
            </button>
          ))}
        </div>

        {/* Result count */}
        <p className="text-sm text-gray-400 mb-6">
          Showing {filtered.length} {filtered.length === 1 ? 'guide' : 'guides'}
          {activeCategory !== 'All' && ` in ${activeCategory}`}
        </p>

        {/* Grid — remaining posts */}
        {rest.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {rest.map((post) => (
              <Link
                key={post.slug}
                to={`/blog/${post.slug}`}
                className="group bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-md hover:border-violet-200 transition-all overflow-hidden flex flex-col"
              >
                {/* Card Header Color Band */}
                <div className="h-2 bg-gradient-to-r from-violet-500 to-pink-500" />
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center justify-between mb-3">
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${post.categoryColor}`}>
                      {post.category}
                    </span>
                    <span className="text-2xl">{post.emoji}</span>
                  </div>
                  <h2 className="text-base font-bold text-gray-900 mb-2 group-hover:text-violet-700 transition-colors leading-snug">
                    {post.title}
                  </h2>
                  <p className="text-sm text-gray-500 flex-1 leading-relaxed mb-4">{post.excerpt}</p>
                  <div className="flex items-center justify-between text-xs text-gray-400 pt-4 border-t border-gray-100">
                    <div className="flex items-center gap-3">
                      <span className="flex items-center gap-1"><Clock size={12} />{post.readTime}</span>
                      <span className="flex items-center gap-1"><Calendar size={12} />{post.date}</span>
                    </div>
                    <span className="text-violet-600 font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                      Read guide <ChevronRight size={14} />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <p className="text-sm text-gray-500 bg-white rounded-3xl border border-gray-100 p-6 text-center">
            Only one guide in this category — it is shown above as the featured guide.
          </p>
        )}

        {/* Bottom CTA */}
        <div className="mt-12 bg-gradient-to-r from-violet-600 to-pink-500 rounded-3xl p-8 text-center text-white shadow-md">
          <h2 className="text-2xl font-black mb-2">Try the free wheel</h2>
          <p className="text-violet-100 text-sm mb-6 max-w-xl mx-auto">
            Done reading? Put the guide into practice — type any topic and let the AI fill
            your wheel in seconds. No signup, free forever.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-violet-700 font-bold text-sm hover:bg-violet-50 transition-colors"
            >
              🎡 Spin the Wheel — Free
            </Link>
            <Link
              to="/faq"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/15 text-white font-bold text-sm border border-white/40 hover:bg-white/25 transition-colors"
            >
              Read the FAQ
            </Link>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 py-6 px-4 mt-8 text-center">
        <p className="text-xs text-gray-400">
          © 2026 SpinWheel AI. |{' '}
          <Link to="/" className="hover:text-violet-600 transition-colors">Home</Link>{' | '}
          <Link to="/privacy-policy" className="hover:text-violet-600 transition-colors">Privacy Policy</Link>{' | '}
          <Link to="/contact" className="hover:text-violet-600 transition-colors">Contact</Link>
        </p>
      </footer>
    </div>
  );
};

export default BlogPage;
