import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Clock, Calendar } from 'lucide-react';

const BlogPost19 = () => {
  useEffect(() => {
    document.title = 'Would You Rather Wheel: 100+ Questions - SpinWheel AI Blog';
    let meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', 'Spin a free would you rather wheel with 100+ questions for friends, kids, couples, classrooms and work. Copy-paste lists, rules and game variations. No signup.');
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-white to-pink-50 font-poppins">
      <nav className="bg-white border-b border-gray-100 px-4 py-4 sticky top-0 z-10 shadow-sm">
        <div className="max-w-3xl mx-auto flex items-center gap-4">
          <Link to="/blog" className="flex items-center gap-2 text-gray-600 hover:text-violet-600 transition-colors font-medium text-sm">
            <ArrowLeft size={16} /> Blog
          </Link>
          <span className="text-gray-300">|</span>
          <Link to="/" className="flex items-center gap-2">
            <span className="text-lg">🎡</span>
            <span className="font-black bg-gradient-to-r from-violet-600 to-pink-500 bg-clip-text text-transparent text-sm">SpinWheel AI</span>
          </Link>
        </div>
      </nav>

      <main className="max-w-3xl mx-auto px-4 py-12">
        <div className="mb-3">
          <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-pink-100 text-pink-700">Party Games</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-gray-900 mb-4 leading-tight">
          Would You Rather Wheel: 100+ Questions to Spin With Friends, Kids and Teams
        </h1>
        <div className="flex items-center gap-4 text-sm text-gray-400 mb-10 border-b border-gray-100 pb-6">
          <span className="flex items-center gap-1"><Clock size={14} /> 11 min read</span>
          <span className="flex items-center gap-1"><Calendar size={14} /> December 2026</span>
          <span>By Muhammad Burhan</span>
        </div>

        <article className="prose prose-gray max-w-none space-y-6 text-gray-700 leading-relaxed">

          <p className="text-lg font-medium text-gray-800">
            Would you rather be able to fly, or be invisible? Would you rather always whisper or always shout? The best would you rather questions have no right answer, and that is exactly why they work: everyone has to choose, everyone has a reason, and the argument afterwards is the real game. This guide gives you a free would you rather wheel setup plus more than 100 questions sorted by group, so you can start playing in under a minute.
          </p>

          <p>
            You do not need cards, an app, or a signup. Open the free wheel on <Link to="/" className="text-violet-600 hover:underline">SpinWheel AI</Link>, paste a list from this page with one question per line, and spin. The wheel picks the question, the group votes, and one person defends the less popular side. It works at a party, in a classroom, on a video call, in a car, and at the family dinner table. Below you will find the rules, copy-paste lists for funny questions, kids, friends, couples, classrooms and work teams, plus harder questions for groups that like a real debate, variations with scoring, and tips for writing your own questions that people actually argue about.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8">How to Play Would You Rather With a Spin Wheel</h2>
          <p>
            The classic game is simple: one person asks a question with two options, everyone must pick one, and then people explain why. The wheel version removes the two problems that usually kill the game. Nobody has to think of the next question under pressure, and nobody can steer the game toward questions that suit them. Chance hosts, so the group can just play. As this <a href="https://quirkygen.com/guides/would-you-rather-guide/" target="_blank" rel="noopener noreferrer" className="text-violet-600 hover:underline">guide to how to play would you rather</a> puts it, the rules are easy and the explaining is where the fun is.
          </p>
          <ol className="list-decimal pl-6 space-y-2">
            <li><strong>Choose a list for your group.</strong> Funny questions for a party, gentle ones for kids or work, deeper ones for close friends. Picking the right list matters more than any other rule.</li>
            <li><strong>Paste it into the wheel.</strong> Open <Link to="/" className="text-violet-600 hover:underline">SpinWheel AI</Link> on a phone, laptop or TV browser and paste one question per line. Delete any question that does not fit your group before you start.</li>
            <li><strong>Spin and read the question out loud.</strong> The host reads it once, clearly, and gives everyone about five seconds of silent thinking time.</li>
            <li><strong>Everyone votes at the same time.</strong> One finger for the first option, two fingers for the second, or stand on the left or right side of the room. Voting together stops people copying the loudest person.</li>
            <li><strong>The smaller side explains first.</strong> Their reasons are usually the ones nobody guessed. Keep each defence to about 30 seconds so the game keeps moving.</li>
            <li><strong>Ask one follow-up.</strong> What would make you switch sides? That single question turns a quick laugh into a real conversation.</li>
            <li><strong>Spin again.</strong> Remove the used question, or leave it in if your group enjoys repeats. Fifteen to twenty questions fill about half an hour.</li>
          </ol>
          <p>
            Agree two house rules before the first spin. First, no answering both or neither, because the forced choice is the whole point of the game. Second, everyone gets one free pass per round with no explanation needed. The pass rule sounds like it weakens the game, but it does the opposite: people relax, vote honestly, and stay in the game longer when they know they can skip the one question they dislike. The same rule keeps our <Link to="/blog/spin-the-bottle-alternatives" className="text-violet-600 hover:underline">spin the bottle alternatives</Link> and <Link to="/blog/truth-or-dare-wheel" className="text-violet-600 hover:underline">truth or dare wheel</Link> games fun for mixed groups.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8">Funny Would You Rather Questions (Copy-Paste List)</h2>
          <p>
            Funny questions work best when both options are equally ridiculous, so nobody can answer seriously. Start a party or family night with these, because early laughter makes every later question easier. Copy the list, paste it into the wheel, and spin.
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Would you rather always whisper or always shout?</li>
            <li>Would you rather have spaghetti for hair or marshmallows for fingers?</li>
            <li>Would you rather sneeze glitter or hiccup bubbles?</li>
            <li>Would you rather fight one horse-sized duck or one hundred duck-sized horses?</li>
            <li>Would you rather always have wet socks or always have a small stone in your shoe?</li>
            <li>Would you rather sing everything you say or dance everywhere you go?</li>
            <li>Would you rather have a personal theme song or a laugh track that follows you?</li>
            <li>Would you rather talk like a pirate or walk like a penguin for a year?</li>
            <li>Would you rather only eat food that is blue or only drink drinks that are green?</li>
            <li>Would you rather have fingers as long as legs or legs as short as fingers?</li>
            <li>Would you rather be chased by a swarm of bees or a flock of angry geese?</li>
            <li>Would you rather always be 10 minutes early or always be 10 minutes late?</li>
            <li>Would you rather have a tail that wags when you are happy or ears that wiggle when you lie?</li>
            <li>Would you rather brush your teeth with soap or wash your hair with toothpaste?</li>
            <li>Would you rather live in a treehouse or a houseboat?</li>
            <li>Would you rather only whisper to animals or only shout at plants?</li>
            <li>Would you rather have unlimited battery on your phone or free wifi everywhere forever?</li>
            <li>Would you rather wear clown shoes every day or a superhero cape every day?</li>
            <li>Would you rather burp confetti or sweat maple syrup?</li>
            <li>Would you rather always have to hop instead of walk or always walk backwards?</li>
          </ul>
          <p>
            Host tip: after each funny question, ask one person to act out their choice for five seconds. A volunteer whispering a dramatic speech, or hopping to the kitchen, gets a bigger laugh than the question itself and gives shy players an easy way to join in without talking much.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8">Would You Rather Questions for Kids</h2>
          <p>
            Kids answer best when they can picture both options instantly: animals, superpowers, sweets and school. Keep the choices concrete, avoid anything scary or embarrassing, and let children explain with drawings or acting if words are hard. Teachers also use these as a warm-up before writing, because choosing a side gives every student something to say. For more classroom methods, see our <Link to="/blog/spin-wheel-for-classroom" className="text-violet-600 hover:underline">spin wheel for classroom guide</Link>.
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Would you rather fly like a bird or swim like a fish?</li>
            <li>Would you rather have a pet dinosaur or a pet dragon?</li>
            <li>Would you rather eat pizza for breakfast or pancakes for dinner?</li>
            <li>Would you rather be able to talk to animals or speak every language?</li>
            <li>Would you rather live in a castle or on a pirate ship?</li>
            <li>Would you rather have super speed or super strength?</li>
            <li>Would you rather play in the snow or splash in the sea?</li>
            <li>Would you rather be a famous singer or a famous football player?</li>
            <li>Would you rather have a robot helper or a magic carpet?</li>
            <li>Would you rather eat only sweet food or only salty food for a week?</li>
            <li>Would you rather bounce like a kangaroo or swing like a monkey?</li>
            <li>Would you rather visit the moon or explore the deep ocean?</li>
            <li>Would you rather have rainbow hair or shoes that light up and sing?</li>
            <li>Would you rather read minds or turn invisible?</li>
            <li>Would you rather build the tallest tower or dig the deepest hole?</li>
          </ul>
          <p>
            With younger children, turn voting into movement: run to the left wall for option one and the right wall for option two. The running burns energy, the split is easy to count, and children who would never raise a hand happily join a game that looks like play. End with a calm question so the group settles before the next activity.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8">Would You Rather Questions for Friends</h2>
          <p>
            Friends can handle questions about habits, money, fame and loyalty, because they already know each other. The best friend questions reveal something new: a hidden talent, a strong opinion about a small thing, or a story nobody has heard. If a question lands flat, spin again quickly instead of forcing a debate that is not there.
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Would you rather know every language or play every musical instrument?</li>
            <li>Would you rather travel to the past or travel to the future?</li>
            <li>Would you rather be famous for something silly or unknown for something great?</li>
            <li>Would you rather give up your phone for a month or give up movies and shows for a year?</li>
            <li>Would you rather always know when someone is lying or always get away with lying?</li>
            <li>Would you rather have one best friend or ten good friends?</li>
            <li>Would you rather live without music or live without films?</li>
            <li>Would you rather be the funniest person in the room or the smartest?</li>
            <li>Would you rather win a small prize every week or one huge prize once?</li>
            <li>Would you rather explore space or explore every country on Earth?</li>
            <li>Would you rather have a pause button or a rewind button for your life?</li>
            <li>Would you rather always say everything on your mind or never speak again?</li>
            <li>Would you rather be stuck in a lift with your hero or with your best friend?</li>
            <li>Would you rather know the date of your biggest success or the date of your biggest failure?</li>
            <li>Would you rather have unlimited money for travel or unlimited time off work?</li>
          </ul>
          <p>
            A good scoring variation for friends is guess-the-vote: before everyone reveals, each player guesses how the person on their left will vote. Correct guesses score a point. It rewards actually knowing your friends, and the wrong guesses start the best conversations of the night. This collection of <a href="https://heytadam.com/en/blog/would-you-rather/" target="_blank" rel="noopener noreferrer" className="text-violet-600 hover:underline">funny and hard would you rather questions</a> is another source if your group burns through this list.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8">Would You Rather Questions for Couples and Dates</h2>
          <p>
            For couples and dates, the goal is not winning an argument. It is learning how the other person sees the world. Choose questions about lifestyle, memories and dreams rather than traps about exes or appearance. Take turns answering first, and treat a different answer as interesting rather than wrong. On a first date, stay with the light questions and save the deeper ones for later.
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Would you rather have a quiet night in or a big night out?</li>
            <li>Would you rather travel to a new city every year or return to one favourite place?</li>
            <li>Would you rather cook together or order your favourite food?</li>
            <li>Would you rather wake up early for sunrise or stay up late for the stars?</li>
            <li>Would you rather receive a thoughtful gift or a surprise experience?</li>
            <li>Would you rather live by the sea or in the mountains?</li>
            <li>Would you rather watch a comedy or a film that makes you cry?</li>
            <li>Would you rather plan every detail of a trip or decide as you go?</li>
            <li>Would you rather have a big celebration or a small gathering with close people?</li>
            <li>Would you rather always know what the other is thinking or keep some mystery?</li>
            <li>Would you rather grow old in the place you grew up or somewhere completely new?</li>
            <li>Would you rather have more time together or more money to spend together?</li>
          </ul>
          <p>
            With two players, the wheel matters even more, because neither person has to perform as the host. Spin, both answer, and ask the follow-up: what would make you switch? Couples often discover that the real difference is not the choice itself but the reason behind it, and that reason is the part worth hearing.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8">Would You Rather for Classrooms and Work Teams</h2>
          <p>
            Would you rather is one of the safest icebreakers for classrooms and work because nobody is singled out and there are no wrong answers. Everyone votes at once, so quiet students and new joiners take part without being put on the spot. Keep work questions away from health, money problems, dating and politics, and keep classroom questions away from anything about bodies or private life. Light questions about food, travel, superpowers and everyday choices work everywhere.
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Would you rather work four long days or five short days?</li>
            <li>Would you rather have a two-hour lunch break or leave work an hour early?</li>
            <li>Would you rather turn every meeting into an email or every email into a meeting?</li>
            <li>Would you rather work from a beach with slow wifi or a fast office with no windows?</li>
            <li>Would you rather present to a big group with no preparation or prepare for a month?</li>
            <li>Would you rather always have free coffee or always have free lunch?</li>
            <li>Would you rather learn a new skill every year or become an expert in one skill?</li>
            <li>Would you rather start work very early or finish work very late?</li>
            <li>Would you rather have a desk by a window or a desk near your friends?</li>
            <li>Would you rather do maths homework or write an essay?</li>
            <li>Would you rather read a book or watch the film version first?</li>
            <li>Would you rather have homework every day or one big project each month?</li>
            <li>Would you rather sit at the front of the class or the back?</li>
            <li>Would you rather learn about space or learn about animals?</li>
            <li>Would you rather have an extra hour of sleep or an extra hour of free time?</li>
          </ul>
          <p>
            Teachers can turn one spin into a five-minute writing task: vote, then write three sentences defending your choice. It practises persuasive writing with zero preparation, and students who struggle to start an essay rarely struggle to defend a strong opinion about pizza. Managers can open a team call with one spin; it takes two minutes and gets every voice into the room before the agenda starts. If you need to pick who speaks first, pair this with a <Link to="/blog/wheel-of-names" className="text-violet-600 hover:underline">wheel of names</Link> so the choice stays fair.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8">Food and Travel Would You Rather Questions</h2>
          <p>
            Food and travel questions are the universal warm-up. Everyone has opinions, nobody feels exposed, and the answers often decide real plans: where to eat, what to cook, or which trip to take next. If your group cannot decide on dinner, this list plus our <Link to="/blog/what-to-eat-dinner-wheel" className="text-violet-600 hover:underline">dinner wheel guide</Link> will settle it faster than another round of I do not mind.
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Would you rather have unlimited pizza or unlimited burgers?</li>
            <li>Would you rather only eat breakfast food or only eat dinner food?</li>
            <li>Would you rather give up cheese or give up chocolate?</li>
            <li>Would you rather cook a fancy meal at home or eat at a famous restaurant?</li>
            <li>Would you rather travel by train across a country or fly everywhere in an hour?</li>
            <li>Would you rather visit a busy famous city or a quiet hidden village?</li>
            <li>Would you rather camp under the stars or stay in a luxury hotel?</li>
            <li>Would you rather swim in the ocean or hike up a mountain?</li>
            <li>Would you rather take photos of everything or put the phone away on holiday?</li>
            <li>Would you rather eat the spiciest dish or the sourest dish?</li>
            <li>Would you rather have a picnic in a park or a barbecue at home?</li>
            <li>Would you rather travel alone or travel with a big group?</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mt-8">Hard Would You Rather Questions That Start Real Debates</h2>
          <p>
            Hard questions work when every choice costs something: time, money, comfort or certainty. There is no clever escape, so players have to reveal what they value most. Save these for close friends and late in the game, after the funny rounds have built trust. One hard question can carry ten minutes of conversation, so spin fewer of them and let the debate breathe.
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Would you rather know what the future holds or change one thing in the past?</li>
            <li>Would you rather have more time or more money?</li>
            <li>Would you rather be respected by everyone or loved by a few people deeply?</li>
            <li>Would you rather always tell the truth or always hear the truth?</li>
            <li>Would you rather live a long quiet life or a short exciting one?</li>
            <li>Would you rather forget your best friend birthday or have everyone forget yours?</li>
            <li>Would you rather know how you will succeed or when you will succeed?</li>
            <li>Would you rather give up your favourite hobby or your favourite food forever?</li>
            <li>Would you rather be able to stop time or travel through time?</li>
            <li>Would you rather have a job you love that pays little or a job you dislike that pays a lot?</li>
            <li>Would you rather relive the same day for a year or lose a year of your life?</li>
            <li>Would you rather always be slightly too hot or slightly too cold?</li>
          </ul>
          <p>
            If a hard question splits the group exactly in half, you have found the question of the night. Give each side 30 seconds to argue their case, then vote again and see who switched. Switching sides after a good argument should be praised, not teased, because it means people were actually listening.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8">Game Variations: Scoring, Hot Seat and Write Your Own</h2>
          <p>
            The basic game has no winner, which suits most groups. When your group wants points, these variations keep the same questions and add just enough competition. This <a href="https://playsnack.app/en/games/balance-game-daily/" target="_blank" rel="noopener noreferrer" className="text-violet-600 hover:underline">would you rather rules and variations guide</a> describes the same idea of counting the split out loud and asking the smaller side why first.
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Majority wins.</strong> Score a point whenever your vote matches most of the group. Simple, fast, and perfect for large groups.</li>
            <li><strong>Minority hero.</strong> The only person on one side scores two points if their defence convinces at least one person to switch.</li>
            <li><strong>Guess the vote.</strong> Predict how a chosen player will vote before the reveal. Correct guesses score a point.</li>
            <li><strong>Hot seat.</strong> One player answers five spins in a row while everyone else guesses each answer first. Then the hot seat moves on.</li>
            <li><strong>Write your own round.</strong> Each player writes one question, the questions go into the wheel anonymously, and the group guesses who wrote each one.</li>
            <li><strong>Two wheels.</strong> Spin a name wheel to pick who must defend their answer, then spin the question wheel. Nobody can hide, and chance keeps it fair.</li>
          </ul>
          <p>
            For a yes or no version of the same energy, try our <Link to="/blog/yes-or-no-wheel" className="text-violet-600 hover:underline">yes or no wheel guide</Link>. For a bigger party, combine would you rather rounds with the games in our <Link to="/blog/spin-the-bottle-alternatives" className="text-violet-600 hover:underline">spin the bottle alternatives guide</Link> so the evening changes pace every twenty minutes.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8">How to Write Would You Rather Questions People Argue About</h2>
          <p>
            The secret is a close call. If one option is obviously better, there is nothing to argue about and the round dies in five seconds. Both options should tempt the same person, or both should annoy them in different ways. Flying versus invisibility works because both are wonderful. Wet socks versus a stone in your shoe works because both are awful. A free holiday versus a free sandwich fails because nobody is torn.
          </p>
          <p>
            Order matters as much as the questions. Start light, with food and silly choices, while people are still deciding how honest to be. Move to everyday life and habits once the laughter starts. Save the hard and personal questions for the end, and finish on a funny one so everyone leaves laughing. Fifteen to twenty questions in that order will carry a party, a class warm-up series, or a long car journey without repeating.
          </p>
          <p>
            Match the list to the room in front of you, not the room you wish you had. A work team needs safe, inclusive questions. Kids need pictures they can see in their heads. Close friends can handle the hard list. When in doubt, choose the gentler question: a slightly easy round still gets laughs, while one question that embarrasses somebody can end the game for the whole group.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8">Common Mistakes to Avoid</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Letting people answer neither.</strong> The forced choice creates the debate. Allow one pass per round instead.</li>
            <li><strong>Voting one by one.</strong> Early voters anchor everyone else. Always vote at the same time.</li>
            <li><strong>Starting with the deepest question.</strong> Warm up with funny and food questions first.</li>
            <li><strong>Letting one person defend every time.</strong> Rotate who explains, or spin a name wheel to choose.</li>
            <li><strong>Arguing with a pass.</strong> A pass needs no reason. Protect it and people stay honest.</li>
            <li><strong>Using questions that target one player.</strong> Questions should test values, not embarrass a person in the room.</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mt-8">Frequently Asked Questions</h2>

          <h3 className="text-xl font-bold text-gray-900 mt-6">What are the rules of would you rather?</h3>
          <p>
            One person or a spin wheel presents a question with two options. Everyone must pick one option, with no answering both or neither, and then players explain why. Most groups allow one free pass per round. After the explanations, spin or ask the next question.
          </p>

          <h3 className="text-xl font-bold text-gray-900 mt-6">How many players do you need?</h3>
          <p>
            Two players works well for couples and friends taking turns. Four to ten players is the sweet spot for hearing everyone reasons. With a big group or a whole class, vote by standing on two sides of the room and let a few volunteers defend each side.
          </p>

          <h3 className="text-xl font-bold text-gray-900 mt-6">How do I make a would you rather wheel?</h3>
          <p>
            Open the free wheel on <Link to="/" className="text-violet-600 hover:underline">SpinWheel AI</Link>, copy a question list from this guide, and paste it with one question per line. Remove any question that does not fit your group, then spin. There is no signup and nothing to install, and it works on a phone, laptop or TV browser.
          </p>

          <h3 className="text-xl font-bold text-gray-900 mt-6">What makes a good would you rather question?</h3>
          <p>
            A close call where both options tempt you or both annoy you, so reasonable people split both ways. If everyone picks the same side instantly, the question was too easy. The best questions reveal a value: time or money, fame or privacy, comfort or adventure.
          </p>

          <h3 className="text-xl font-bold text-gray-900 mt-6">Can I play would you rather online or on a video call?</h3>
          <p>
            Yes. Share your screen with the wheel, spin, and let everyone vote in the chat with A or B, or with reactions. The host reads the split out loud and asks the smaller side to explain first, exactly as in person. It is one of the easiest icebreakers for remote teams and online classes.
          </p>

          <h3 className="text-xl font-bold text-gray-900 mt-6">Is would you rather suitable for kids and work?</h3>
          <p>
            Yes, with the right list. Use the kids list for children and the classroom and work list for teams, and skip hard or personal questions in those settings. More short answers are on the <Link to="/faq" className="text-violet-600 hover:underline">FAQ page</Link>, and every guide is collected on the <Link to="/blog" className="text-violet-600 hover:underline">blog index</Link>.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8">Conclusion</h2>
          <p>
            Would you rather endures because it needs nothing but two good options and honest people. The wheel makes it even easier: no host pressure, no repeated favourites, and a fair random question every spin. Pick the list that fits your group, agree the pass rule, vote together, and let the smaller side speak first.
          </p>
          <p>
            Ready to play? Open the wheel at <Link to="/" className="text-violet-600 hover:underline">spinwheelai.online</Link>, paste the funny list, and spin your first question. Fly or be invisible: choose one, and be ready to defend it. 🎡
          </p>
        </article>

        {/* CTA */}
        <div className="mt-12 bg-gradient-to-br from-violet-50 to-pink-50 rounded-3xl p-6 border border-violet-100">
          <p className="font-bold text-gray-900 mb-2">Ready to spin your would you rather wheel?</p>
          <p className="text-sm text-gray-600 mb-4">Paste questions, one per line, and let the wheel pick — free, no signup.</p>
          <Link to="/" className="inline-flex items-center gap-2 bg-gradient-to-r from-violet-600 to-pink-500 text-white font-bold px-6 py-3 rounded-xl hover:opacity-90 transition-opacity text-sm">
            🎡 Create Your Would You Rather Wheel
          </Link>
        </div>

        <div className="mt-8 pt-6 border-t border-gray-100">
          <Link to="/blog" className="flex items-center gap-2 text-violet-600 hover:underline font-medium text-sm">
            <ArrowLeft size={14} /> Back to all articles
          </Link>
        </div>
      </main>

      <footer className="bg-white border-t border-gray-100 py-6 px-4 mt-8 text-center">
        <p className="text-xs text-gray-400">
          © 2026 SpinWheel AI. |{' '}
          <Link to="/" className="hover:text-violet-600">Home</Link>{' | '}
          <Link to="/blog" className="hover:text-violet-600">Blog</Link>{' | '}
          <Link to="/contact" className="hover:text-violet-600">Contact</Link>
        </p>
      </footer>
    </div>
  );
};

export default BlogPost19;
