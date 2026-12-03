import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Clock, Calendar } from 'lucide-react';

const BlogPost8 = () => {
  useEffect(() => {
    document.title = 'What to Eat Tonight? Spin the Dinner Wheel — 60+ Dinner Ideas - SpinWheel AI Blog';
    let meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', 'What to eat tonight? Use a dinner wheel to decide in 10 seconds. 60+ dinner ideas, a 7-day dinner plan, and a free random dinner picker. No signup.');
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
          <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-violet-100 text-violet-700">Dinner Ideas</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-gray-900 mb-4 leading-tight">
          What to Eat Tonight? Spin the Dinner Wheel — 60+ Dinner Ideas
        </h1>
        <div className="flex items-center gap-4 text-sm text-gray-400 mb-10 border-b border-gray-100 pb-6">
          <span className="flex items-center gap-1"><Clock size={14} /> 9 min read</span>
          <span className="flex items-center gap-1"><Calendar size={14} /> December 2026</span>
          <span>By Muhammad Burhan</span>
        </div>

        <article className="prose prose-gray max-w-none space-y-6 text-gray-700 leading-relaxed">

          <p className="text-lg font-medium text-gray-800">
            It is 6 pm. You are hungry, the fridge is half full, and someone asks the question you hear every single day: "What should I eat for dinner?" You open the fridge, close it, open a food app, scroll for ten minutes, close that too — and somehow you are still deciding. The problem is not a lack of food. The problem is deciding. A dinner wheel solves that problem in ten seconds: you put your options on a wheel, spin it, and cook what it picks.
          </p>

          <p>
            This guide is the dinner wheel in full. You will learn why "what to eat tonight" is so hard to answer, how to use a random dinner picker step by step, and you will get 60+ dinner ideas you can copy straight onto your own wheel — 15 weeknight dinners under 30 minutes, 10 cuisines, 10 quick lunches, 10 takeout options, 10 vegetarian ideas, and 10 budget dinners — plus a ready-made 7-day dinner plan. Every list in this article is built to be used, not just read.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8">Why "What's for Dinner?" Is the Hardest Question of the Day</h2>
          <p>
            Deciding what to eat tonight feels small, but it happens every day, and it is the same decision every time. Psychologists call this decision fatigue: after a full day of choices at work, school, or home, your brain has less energy left for one more decision — so even a simple choice feels heavy. That is why the same question at 6 pm feels ten times harder than it would at 10 am.
          </p>
          <p>
            The second problem is that everyone wants something different. One person wants something light, another wants something filling, a third wants what they had yesterday, and the fourth wants "anything, just not that." When four people have four different answers, the group cannot pick one — so nobody picks anything, and the evening is spent scrolling instead of eating.
          </p>
          <p>
            The third problem is the paradox of choice. A food app with 500 restaurants does not make dinner easier; it makes it harder, because now you have to compare 500 options instead of five. The more options you have, the longer you take — and the less happy you are with the one you finally choose, because you keep wondering about the 499 you did not pick.
          </p>
          <p>
            A dinner wheel fixes all three problems at once. It limits the choice to the options you actually like, it makes the decision random instead of a negotiation, and it makes the answer final. You spin, the wheel picks, and dinner is decided. The ten minutes you used to spend arguing or scrolling are now spent cooking — or relaxing.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8">How to Use SpinWheel AI for Dinner in 10 Seconds</h2>
          <p>
            You do not need an account, and you do not need to install anything. Here is the whole process:
          </p>
          <ol className="list-decimal pl-6 space-y-2">
            <li><strong>Open the dinner wheel.</strong> Go to <Link to="/" className="text-violet-600 hover:underline">SpinWheel AI</Link> on your phone or laptop. It works in the browser — no download, no signup.</li>
            <li><strong>Add your dinner options.</strong> Type in the meals you are choosing between, or copy a list from this article — for example, the 15 weeknight dinners below. You can also type a topic like "quick vegetarian dinners" in the AI panel and let it fill the wheel for you, then edit the list to match what you actually have at home.</li>
            <li><strong>Spin the wheel.</strong> Press spin and watch the wheel pick one dinner. That is your dinner tonight.</li>
            <li><strong>Cook it — or spin again once.</strong> If the wheel picks something you genuinely cannot cook tonight (you are missing an ingredient, for example), remove that one and spin again. One re-spin is fine; five re-spins mean you are not letting the wheel decide.</li>
            <li><strong>Remove the winner and keep the list.</strong> If you are planning the week, remove the winning meal from the wheel and spin again for tomorrow. Your list stays saved, so next week you can spin the same wheel in seconds.</li>
          </ol>
          <p>
            One honest tip: the wheel works best when every option on it is something you would be happy to eat. Do not put a meal on the wheel that you hate, just to fill space — the wheel will find it, and you will blame the wheel instead of the list. Put only real options on the wheel, and every spin is a good result.
          </p>
          <p>
            The same wheel works for more than dinner. Teachers use it to pick students fairly — see our guide on the <Link to="/blog/spin-wheel-for-classroom" className="text-violet-600 hover:underline">spin wheel for classroom</Link> — and the same idea picks giveaway winners too, as we explain in our <Link to="/blog/random-name-picker-giveaway" className="text-violet-600 hover:underline">random name picker for giveaways</Link> guide. One tool, many decisions.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8">15 Weeknight Dinners Under 30 Minutes</h2>
          <p>
            These are the dinners for busy evenings: one pan, one pot, or one tray, and food on the table in under half an hour. Copy the whole list onto your wheel, or pick your favourites and spin from those.
          </p>
          <ol className="list-decimal pl-6 space-y-2">
            <li><strong>Chicken stir-fry with rice</strong> — chicken strips, frozen mixed veg, soy sauce, and rice. Ten minutes of cooking, one pan to wash.</li>
            <li><strong>Spaghetti with garlic and olive oil</strong> — pasta, garlic, chilli flakes, parmesan. Ready in the time the pasta takes to boil.</li>
            <li><strong>Chicken wraps</strong> — leftover or grilled chicken, salad, and sauce in a tortilla wrap. No cooking at all if the chicken is ready.</li>
            <li><strong>Egg fried rice</strong> — cold leftover rice, two eggs, soy sauce, spring onions. Faster than ordering takeout.</li>
            <li><strong>One-pot tomato pasta</strong> — pasta, tinned tomatoes, garlic, and basil cooked in the same pot. One pot, no draining.</li>
            <li><strong>Grilled cheese and tomato soup</strong> — a grilled cheese sandwich with a bowl of tinned or homemade tomato soup. Comfort food in 15 minutes.</li>
            <li><strong>Beef or chicken tacos</strong> — seasoned mince or chicken strips, taco shells, salsa, and cheese. Everyone builds their own.</li>
            <li><strong>Salmon with roasted vegetables</strong> — salmon fillet and chopped vegetables on one tray in the oven. Fifteen minutes, no watching the stove.</li>
            <li><strong>Chicken curry with naan</strong> — a jar of curry sauce, chicken, and shop-bought naan. It tastes slow-cooked, but it took 20 minutes.</li>
            <li><strong>Vegetable noodle soup</strong> — instant noodles, frozen vegetables, an egg, and a little soy sauce. The fastest hot dinner on this list.</li>
            <li><strong>Stuffed baked potatoes</strong> — baked potatoes with cheese, beans, or tuna. Microwave the potato, add the filling, done.</li>
            <li><strong>Pesto pasta with peas</strong> — pasta, a spoon of pesto, frozen peas, and parmesan. Four ingredients, twelve minutes.</li>
            <li><strong>Chicken and vegetable traybake</strong> — chicken thighs, potatoes, and carrots on one tray, roasted together. Prep in five minutes.</li>
            <li><strong>Bean and cheese quesadillas</strong> — tinned beans, cheese, and tortillas, fried in a pan until crisp. Cheap, fast, and filling.</li>
            <li><strong>Shakshuka</strong> — eggs poached in a spiced tomato sauce, served with bread. One pan, and it looks far fancier than it is.</li>
          </ol>
          <p>
            If you want full recipes for fast weeknight meals, Allrecipes has a tested list of <a href="https://www.allrecipes.com/easy-30-minute-dinners-11952086" target="_blank" rel="noopener noreferrer" className="text-violet-600 hover:underline">20 easy dinners you can make in 30 minutes or less</a> — a good place to find the recipe once the wheel has picked your dinner.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8">10 Cuisines to Spin When You Want Something Different</h2>
          <p>
            Sometimes the problem is not which dish, but which kind of food. Spin a cuisine first, then spin a dish from that cuisine — or just order from a restaurant of the winning cuisine. Ten cuisines, ten different evenings:
          </p>
          <ol className="list-decimal pl-6 space-y-2">
            <li><strong>Italian</strong> — pasta, pizza, risotto. The safest choice when the group cannot agree.</li>
            <li><strong>Chinese</strong> — stir-fry, dumplings, fried rice. Fast, cheap, and everyone has a favourite.</li>
            <li><strong>Indian</strong> — curry, daal, biryani. Big flavour, and easy to make vegetarian.</li>
            <li><strong>Mexican</strong> — tacos, burritos, quesadillas. Fun to build yourself, and great for groups.</li>
            <li><strong>Thai</strong> — green curry, pad thai, tom yum soup. Sweet, sour, spicy, and salty in one meal.</li>
            <li><strong>Japanese</strong> — sushi, ramen, teriyaki chicken. Light, clean flavours when you want something different.</li>
            <li><strong>Middle Eastern</strong> — shawarma, falafel, hummus, grilled kebabs. Perfect for sharing plates.</li>
            <li><strong>Turkish</strong> — kebabs, pide, lentil soup. Hearty, simple, and very filling.</li>
            <li><strong>Greek</strong> — souvlaki, Greek salad, moussaka. Fresh, healthy, and easy to make at home.</li>
            <li><strong>American</strong> — burgers, fried chicken, mac and cheese. The classic comfort-food night.</li>
          </ol>

          <h2 className="text-2xl font-bold text-gray-900 mt-8">10 Quick Lunches to Put on the Wheel Too</h2>
          <p>
            The dinner wheel works for lunch as well — especially on weekends, when the same "what should we eat?" argument starts all over again at midday.
          </p>
          <ol className="list-decimal pl-6 space-y-2">
            <li><strong>Chicken Caesar salad</strong> — lettuce, chicken, croutons, parmesan, Caesar dressing.</li>
            <li><strong>Tuna sandwich with salad</strong> — tuna, mayonnaise, sweetcorn, and a side salad.</li>
            <li><strong>Avocado toast with egg</strong> — toast, mashed avocado, a fried or boiled egg, chilli flakes.</li>
            <li><strong>Chicken noodle soup</strong> — homemade or tinned, with bread. Warm and quick.</li>
            <li><strong>Falafel wrap</strong> — falafel, salad, and sauce in a wrap. Filling, and easy to take away.</li>
            <li><strong>Pasta salad</strong> — cold pasta, tomatoes, cheese, and dressing. Make it the night before.</li>
            <li><strong>Grilled chicken sandwich</strong> — grilled chicken, salad, and sauce in a roll or bread.</li>
            <li><strong>Vegetable omelette</strong> — three eggs, cheese, and whatever vegetables are in the fridge.</li>
            <li><strong>Hummus and salad plate</strong> — hummus, bread, cucumber, tomatoes, and olives.</li>
            <li><strong>Leftover dinner, reheated</strong> — the honest answer, and often the best lunch of the week.</li>
          </ol>

          <h2 className="text-2xl font-bold text-gray-900 mt-8">10 Takeout and Order-In Options for Nights You Do Not Cook</h2>
          <p>
            Some nights, cooking is not happening — and that is fine. Put these on a separate wheel for takeout nights, so you still decide in ten seconds instead of scrolling for half an hour.
          </p>
          <ol className="list-decimal pl-6 space-y-2">
            <li><strong>Pizza</strong> — the default takeout, and the easiest group decision.</li>
            <li><strong>Burgers and fries</strong> — fast, filling, and everyone knows what they want.</li>
            <li><strong>Chinese takeaway</strong> — fried rice, noodles, and a shared main dish or two.</li>
            <li><strong>Indian takeaway</strong> — curry, rice, and naan, ordered for the whole table to share.</li>
            <li><strong>Sushi</strong> — a light takeout night, and a treat when you want something different.</li>
            <li><strong>Fried chicken</strong> — the weekend takeout classic.</li>
            <li><strong>Shawarma or kebab</strong> — cheap, fast, and very filling.</li>
            <li><strong>Thai takeaway</strong> — pad thai, green curry, and spring rolls.</li>
            <li><strong>Pasta delivery</strong> — a restaurant pasta when you want Italian without cooking it.</li>
            <li><strong>Family meal deal</strong> — whatever your local restaurant offers as a set menu. One price, no decisions.</li>
          </ol>

          <h2 className="text-2xl font-bold text-gray-900 mt-8">10 Vegetarian Dinner Ideas</h2>
          <p>
            A good vegetarian dinner is not a side dish pretending to be a meal. These ten are filling, complete dinners — and they work on the same wheel, mixed in with meat dishes or on a vegetarian-only wheel.
          </p>
          <ol className="list-decimal pl-6 space-y-2">
            <li><strong>Vegetable curry with rice</strong> — chickpeas, potatoes, and spinach in a spiced sauce.</li>
            <li><strong>Margherita pizza</strong> — tomato, mozzarella, and basil. Simple, and always good.</li>
            <li><strong>Lentil soup with bread</strong> — red lentils, onion, and spices, blended smooth. Cheap and healthy.</li>
            <li><strong>Vegetable stir-fry with noodles</strong> — mixed vegetables, noodles, and soy sauce. Ten minutes.</li>
            <li><strong>Stuffed peppers</strong> — peppers filled with rice, beans, tomatoes, and cheese, baked in the oven.</li>
            <li><strong>Mushroom risotto</strong> — rice, mushrooms, parmesan, and stock, stirred slowly. Worth the stirring.</li>
            <li><strong>Bean chilli with rice</strong> — three kinds of beans, tomatoes, and spices. Make a big pot and eat it twice.</li>
            <li><strong>Spinach and feta pie</strong> — spinach, feta, and filo pastry. A complete meal with a salad on the side.</li>
            <li><strong>Vegetable biryani</strong> — spiced rice with mixed vegetables, served with yoghurt.</li>
            <li><strong>Grilled halloumi salad</strong> — grilled halloumi, salad, and bread. Salty, warm, and filling.</li>
          </ol>
          <p>
            For more ideas when the wheel lands on something new, BBC Good Food's <a href="https://www.bbcgoodfoodme.com/collections/everyday/" target="_blank" rel="noopener noreferrer" className="text-violet-600 hover:underline">everyday recipes collection</a> has plenty of tested weeknight dinners, including vegetarian options.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8">10 Budget Dinners That Cost Almost Nothing</h2>
          <p>
            Dinner does not need to be expensive to be good. These ten meals cost very little, use ingredients you probably already have, and still taste like a real dinner — not a compromise.
          </p>
          <ol className="list-decimal pl-6 space-y-2">
            <li><strong>Beans on toast with cheese</strong> — the cheapest hot dinner, and genuinely good.</li>
            <li><strong>Egg and chips</strong> — fried eggs, oven chips, and beans. A classic for a reason.</li>
            <li><strong>Pasta with tomato sauce</strong> — pasta, tinned tomatoes, garlic. Under a dollar a serving.</li>
            <li><strong>Lentil daal with rice</strong> — lentils, onion, spices, and rice. Feeds four for almost nothing.</li>
            <li><strong>Vegetable soup with bread</strong> — whatever vegetables are left in the fridge, blended into soup.</li>
            <li><strong>Rice and fried egg</strong> — rice, a fried egg, and soy sauce. Five minutes, one pan.</li>
            <li><strong>Potato and cheese bake</strong> — sliced potatoes, cheese, and milk, baked until golden.</li>
            <li><strong>Tuna pasta</strong> — pasta, tinned tuna, sweetcorn, and mayonnaise. Cold or warm, both work.</li>
            <li><strong>Homemade pizza on flatbread</strong> — flatbread, tomato sauce, cheese, and any topping you have.</li>
            <li><strong>Chicken drumsticks with rice</strong> — the cheapest cut of chicken, roasted with rice and seasoning.</li>
          </ol>
          <p>
            If money is tight and time is short, Allrecipes' list of <a href="https://www.allrecipes.com/quick-dinners-for-busy-nights-12275059" target="_blank" rel="noopener noreferrer" className="text-violet-600 hover:underline">15 quick and easy dinners for busy nights</a> is built around minimal prep and ingredients you likely already have.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8">A Simple 7-Day Dinner Plan, Made by Spinning</h2>
          <p>
            Here is what a week looks like when you let the wheel plan it. We spun the lists above seven times, once per day, and removed each winner so no dinner repeats. Steal this plan as it is, or spin your own:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Monday — Chicken stir-fry with rice.</strong> A fast start to the week, and the leftovers make Tuesday's lunch.</li>
            <li><strong>Tuesday — One-pot tomato pasta.</strong> One pot to wash, and the kids can help stir.</li>
            <li><strong>Wednesday — Vegetable curry with rice.</strong> Midweek vegetarian night, and the spices wake up a tired Wednesday.</li>
            <li><strong>Thursday — Beef or chicken tacos.</strong> Everyone builds their own, so nobody complains.</li>
            <li><strong>Friday — Pizza (takeout).</strong> The end of the week deserves a night off cooking.</li>
            <li><strong>Saturday — Salmon with roasted vegetables.</strong> A slightly nicer dinner for the weekend, still on one tray.</li>
            <li><strong>Sunday — Chicken and vegetable traybake.</strong> A slow, easy roast-style dinner to end the week — and the leftovers start Monday again.</li>
          </ul>
          <p>
            Notice the pattern: two chicken nights, one pasta night, one vegetarian night, one takeout night, and two tray nights. That balance — not too much of anything, and one night off — is what a good week looks like. If your spin gives you five pasta nights in a row, add the veto rule below and re-spin the extras.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8">5 Tips to Make the Dinner Wheel Work Every Night</h2>
          <p>
            <strong>1. The veto rule.</strong> Each person gets one veto per week: they can remove one meal from the wheel before the spin. It stops the "I hate that one" argument, and one veto is not enough to break the system.
          </p>
          <p>
            <strong>2. No repeats in the same week.</strong> Remove the winner from the wheel after it is picked, and put it back next Monday. This is how you stop eating the same three dinners every week.
          </p>
          <p>
            <strong>3. Keep two wheels.</strong> One wheel for cooking at home, one for takeout nights. Spin the "cook" wheel on normal nights and the "takeout" wheel on tired nights — and never mix them, or the wheel will keep picking takeout.
          </p>
          <p>
            <strong>4. Save your list.</strong> Write your favourite meals down once — in the wheel, in a note, or on the fridge — and reuse the list every week. The list is the real time-saver; the spin is just the fun part.
          </p>
          <p>
            <strong>5. Let the wheel be final.</strong> The wheel only works if you accept the result. If you re-spin until you get the answer you wanted, you did not need a wheel — you needed a menu. Spin once, cook it, and move on. Most nights, the result is better than the argument would have been.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8">Frequently Asked Questions</h2>

          <h3 className="text-xl font-bold text-gray-900 mt-6">Is the dinner wheel free?</h3>
          <p>
            Yes. Spinning the wheel is free and unlimited, with no signup. AI generation — for example, asking AI to make a dinner list for you — is free up to 10 times per day. If you have a question about how it works, the <Link to="/faq" className="text-violet-600 hover:underline">FAQ page</Link> has the short answers.
          </p>

          <h3 className="text-xl font-bold text-gray-900 mt-6">What if I hate what the wheel picks?</h3>
          <p>
            Then the meal should not have been on the wheel. Only put options on the wheel that you would be happy to eat. If the wheel picks something you cannot cook tonight — a missing ingredient, for example — remove that one and spin again, once. If you keep re-spinning, use the veto rule instead: remove the meal from the list before you spin.
          </p>

          <h3 className="text-xl font-bold text-gray-900 mt-6">Can I use the dinner wheel for vegetarian meals?</h3>
          <p>
            Yes. Make a vegetarian-only wheel from the 10 vegetarian ideas above, or mix vegetarian and meat dishes on one wheel and let the spin decide. You can also spin a cuisine first — Indian, for example — and then pick a vegetarian dish from that cuisine.
          </p>

          <h3 className="text-xl font-bold text-gray-900 mt-6">Can I add my own meals to the wheel?</h3>
          <p>
            Yes, and you should. The lists in this article are a starting point. Add your family's favourite meals, the dishes you cook well, and the recipes your grandmother taught you. Your own list is what makes the wheel yours — and it is the list you will actually use every week.
          </p>

          <h3 className="text-xl font-bold text-gray-900 mt-6">Does the dinner wheel work on my phone?</h3>
          <p>
            Yes. SpinWheel AI runs in the browser on phones, tablets, and laptops. Open <Link to="/" className="text-violet-600 hover:underline">spinwheelai.online</Link> on your phone in the kitchen, add your meals, and spin. No app to download, no account to create.
          </p>

          <h3 className="text-xl font-bold text-gray-900 mt-6">Can I use it for dinner for one person?</h3>
          <p>
            Yes — it might help even more. Cooking for one has the same "what should I eat?" problem, with nobody else to argue with. The wheel decides, and you cook one portion of one meal instead of staring at the fridge for ten minutes. The budget dinners above are especially good for one person, because most of them are single-serving friendly.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8">Conclusion</h2>
          <p>
            "What should I eat for dinner?" is not a food problem — it is a decision problem. And decision problems have a simple fix: make the decision smaller, make it random, and make it final. A dinner wheel does all three. You put the meals you like on a wheel, you spin, and dinner is decided in ten seconds.
          </p>
          <p>
            Start tonight. Take the 15 weeknight dinners from this article, put them on the wheel, and spin. Whatever it picks, cook it. Tomorrow, remove it and spin again. By Sunday, you will have a week of dinners, no arguments, and ten minutes of your evening back every single day.
          </p>
          <p>
            Try the free dinner wheel at <Link to="/" className="text-violet-600 hover:underline">spinwheelai.online</Link> — no signup, no download, just spin. 🍽️
          </p>
        </article>

        {/* CTA */}
        <div className="mt-12 bg-gradient-to-br from-violet-50 to-pink-50 rounded-3xl p-6 border border-violet-100">
          <p className="font-bold text-gray-900 mb-2">What to eat tonight? Spin and find out!</p>
          <p className="text-sm text-gray-600 mb-4">Add your dinner options and spin — free, no signup.</p>
          <Link to="/" className="inline-flex items-center gap-2 bg-gradient-to-r from-violet-600 to-pink-500 text-white font-bold px-6 py-3 rounded-xl hover:opacity-90 transition-opacity text-sm">
            🎡 Spin the Dinner Wheel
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

export default BlogPost8;
