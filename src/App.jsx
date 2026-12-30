import { useEffect, useMemo, useRef, useState } from 'react';
import './styles.css';
import HomeHero from "./components/HomeHero";
import MemoryProject from "./components/MemoryProject";
import Book3D from "./components/Book3D";

const AMAZON_AUTHOR_URL = 'https://www.amazon.com/Tedrick-Holmes/e/B0CHDWZK48';
const GOOGLE_FORM_ENDPOINT =
  "https://script.google.com/macros/s/AKfycbygIXoS29fUsDhnNVcB5eYQBzstIdu8F0dCTIF3p_R6B246mmcavmFBzH455evmJ6su/exec";

const books = [
  {
    slug: 'unfit-for-formation',
    genre: 'Military Fiction',
    title: 'Unfit for Formation',
    subtitle: 'Book One \u2014 A Novel of the Army at Peace',
    eyebrow: 'Book One of Present and Accounted For',
    status: 'Published',
    publisher: 'Holmes Publishing',
    meta: 'Kindle $4.99 \u00b7 Paperback $16.99',
    accent: '#1C2A13',
    cover: '/covers/unfit-for-formation.jpg',
    fallback: 'UFF',
    summary:
      'Six strangers step off a bus at Fort Jackson in the summer of 1998 \u2014 into the last peacetime Army America would know for a generation \u2014 and learn to count themselves, and each other.',
    long:
      'Fort Jackson, July 1998. Six strangers step off a bus at midnight into the last peacetime Army America would know for a generation. Marcus Bennett left a wife, a baby daughter, and a Houston freight dock to become a cable dawg. Travis Whitaker is running toward the Army and away from his father\u2019s house in the same motion. Simone Price intends to be underestimated exactly once. Jerome Washington can find anything in a supply room except the two night-vision goggles the paperwork swears are there. Luis Santiago sends his pay home in three directions. And Evan Holloway is keeping the one secret that, in 1998, could end his career before it starts. Across three years \u2014 basic training, Fort Gordon, Fort Hood, and the families holding the line at home \u2014 one company\u2019s paperwork, promises, and people are counted and recounted, until the morning the counting turns deadly serious. Fiction, not memoir \u2014 a love letter to service, with the comedy left in.',
    themes: ['Military fiction', 'Army life', 'Basic training', 'Family', 'Service'],
    buyUrl: 'https://www.amazon.com/dp/B0HXCDNSS8',
    buyLabel: 'Available now on Amazon',
  },
  {
    slug: 'beyond-the-prompt',
    genre: 'Business & AI',
    title: 'Beyond the Prompt',
    subtitle: 'Stop Using AI Like a Search Engine: How to Build Real Systems With an AI Team You Lead',
    eyebrow: 'Book 1 of the Beyond the Prompt series',
    status: 'Published',
    publisher: 'Holmes Publishing',
    meta: 'Kindle $9.99 · Paperback $19.99',
    accent: '#C9A227',
    cover: '/covers/beyond-the-prompt.jpg',
    fallback: 'BTP',
    summary:
      'Stop using AI like a search engine. Start using it like a team you lead. Book 1 of the Beyond the Prompt series shows how to build real systems with an AI team — with you in charge.',
    long:
      'Beyond the Prompt is Book 1 of the Beyond the Prompt series. Its premise is simple: stop using AI like a search engine, and start using it like a team you lead. Tedrick Holmes lays out how to define the work, organize an AI team around it, and build systems that hold up in the real world — the same approach behind his work in education, publishing, and operations.',
    themes: ['Artificial intelligence', 'AI teams', 'Systems', 'Productivity', 'Leadership'],
    buyUrl: 'https://www.amazon.com/dp/B0HVKBDQQZ',
    buyLabel: 'Available now on Amazon',
    directUrl: 'https://payhip.com/b/04OVc',
    directLabel: 'Buy Direct — Ebook $9.99 (EPUB + PDF)',
  },
  {
    slug: 'from-kitty-hawk',
    genre: 'Literary Fiction',
    title: 'From Kitty Hawk',
    eyebrow: 'A literary coming-of-age novel',
    status: 'Published',
    publisher: 'Holmes Publishing',
    meta: '250 pp · $16.99 · ISBN 9798188032203',
    accent: '#8C2F38',
    cover: '/covers/from-kitty-hawk.jpg',
    fallback: 'FKH',
    summary:
      'A Houston story about memory, family, survival, and the apartment community that helped shape a boy into a man.',
    long:
      'Set in a Houston apartment community, From Kitty Hawk follows Malcolm as he grows up inside a world that is loving, dangerous, funny, and complicated. The story explores the people and places that stay with us long after we leave them behind.',
    themes: ['Coming of age', 'Houston', 'Family', 'Community', 'Memory'],
    buyUrl: 'https://www.amazon.com/dp/B0H9JLBKB7',
  },
  {
    slug: 'our-shades-of-black-history',
    genre: 'Black History & Memoir',
    title: 'Our Shades of Black History',
    eyebrow: 'Anthology contribution',
    status: 'Published',
    publisher: 'JumpTime Publishing',
    accent: '#6E2C22',
    cover: '/covers/our-shades-of-black-history.png',
    fallback: 'OSBH',
    summary:
      'Individual stories from Black men and women, including Tedrick Holmes’s reflections on perseverance, service, and community. A collaborative anthology published by JumpTime Publishing.',
    long:
      'This collaborative anthology, published by JumpTime Publishing in 2023, gathers personal accounts from Black contributors who chose to preserve a piece of their history. Tedrick Holmes contributes “From Trials to Triumph: A Journey of Perseverance and Community,” a story shaped by family, military service, education, leadership, and the communities that helped him keep moving forward.',
    themes: ['Black history', 'Memoir', 'Service', 'Perseverance', 'Community'],
    buyUrl: 'https://www.amazon.com/dp/B0CJH46CQS',
  },
  {
    slug: 'introductory-guide-to-autism',
    genre: 'Family & Autism',
    title: 'Introductory Guide to Autism',
    eyebrow: 'Nonfiction guide',
    status: 'Published',
    accent: '#2F5D62',
    cover: '/covers/introductory-guide-to-autism.jpg',
    fallback: 'IGA',
    summary:
      'A published introductory guide to autism for families, educators, and anyone beginning the journey of understanding and support.',
    long:
      'Introductory Guide to Autism offers an accessible starting point for understanding autism — written for families, educators, and community members who want to support autistic children with knowledge, patience, and care.',
    themes: ['Autism', 'Family guide', 'Education', 'Support'],
    buyUrl: 'https://www.amazon.com/dp/B0BTP2XR79',
  },
  {
    slug: 'smart-money',
    genre: 'Money & Finance',
    title: 'Smart Money',
    subtitle: '10 Steps to Mastering Your Personal Finances',
    eyebrow: 'Personal finance',
    status: 'Published',
    accent: '#1F3A5F',
    cover: '/covers/smart-money.jpg',
    fallback: 'SM',
    summary:
      'Smart Money: 10 Steps to Mastering Your Personal Finances — a published, plain-talk guide to taking control of your money, one step at a time.',
    long:
      'Smart Money lays out ten practical steps for mastering personal finances — the habits, decisions, and systems that move a household from getting by to getting ahead. Published on Kindle (ASIN B0BTW66BYN).',
    themes: ['Personal finance', 'Budgeting', 'Saving', 'Financial literacy'],
    buyUrl: 'https://www.amazon.com/dp/B0BTW66BYN',
  },
  {
    slug: 'inheritance-protocol',
    genre: 'Speculative Fiction',
    title: 'The Inheritance Protocol',
    eyebrow: 'Speculative fiction',
    status: 'Coming Soon',
    accent: '#3A1712',
    cover: '/covers/inheritance-protocol.jpg',
    fallback: 'TIP',
    summary:
      'The debt was never forgotten. It was recorded. In a future where a system can calculate exactly what nations, institutions, and families owe for the past, one inheritance becomes impossible to ignore — and collecting it will cost more than money.',
    long:
      'What if history sent a bill — itemized, verified, and enforceable? The Inheritance Protocol imagines a future system that can trace what was taken, what was promised, and what was never repaid, then follows the people who have to live with the answer. Part speculative thriller, part family reckoning, it asks who pays, who resists, and what justice costs the living. The story has grown into a trilogy: Book I, Book II — The Archive of Breath, and Book III — The Firewall Covenant.',
    themes: ['Science fiction', 'Reparations', 'Inheritance', 'Technology', 'Justice'],
    buyUrl: null,
  },
  {
    slug: 'what-i-brought-with-me',
    genre: 'Literary Fiction',
    title: 'What I Brought With Me',
    eyebrow: 'Literary fiction',
    status: 'Coming Soon',
    accent: '#4A3226',
    cover: '/covers/what-i-brought-with-me.jpg',
    fallback: 'WIBWM',
    summary:
      'Every journey starts at a gate. What do you carry through it? A literary novel about the weight we pack without choosing it — family, memory, old addresses, old wounds — and the long road toward the stop where a person finally decides what is theirs to set down.',
    long:
      'Some luggage you can see. The rest travels with you anyway. What I Brought With Me follows a life of departures and returns — gates passed, roads taken, rides that never came — and asks the question underneath all of it: what did you bring with you, who handed it to you, and what would your life look like if you finally put it down?',
    themes: ['Memory', 'Family', 'Journey', 'Belonging'],
    buyUrl: null,
  },
  {
    slug: 'the-unbroken',
    genre: 'Historical Fantasy',
    title: 'The Unbroken: Riders of the Forgotten',
    eyebrow: 'Historical fantasy · Book One',
    status: 'Coming Soon',
    accent: '#5C3A21',
    cover: '/covers/the-unbroken.jpg',
    fallback: 'TU',
    summary:
      'The ground listens. And it remembers every rider history tried to forget. A historical fantasy of survival, loyalty, and time itself — where a band of riders crosses land that keeps its own record, and the past is never as far behind them as they think.',
    long:
      'They were written out of the story. They rode anyway. The Unbroken: Riders of the Forgotten — Book One of The Unbroken series — blends history and fantasy into a tale of riders the world moved past, bound by a code of loyalty and endurance, crossing ground that listens and remembers everything done on it. Some histories get buried. Theirs learned to ride.',
    themes: ['Historical fantasy', 'Time', 'Survival', 'Loyalty', 'Memory'],
    buyUrl: null,
  },
  {
    slug: 'project-northstar',
    genre: 'Academy Fiction',
    title: 'Project Northstar: The Invitation',
    eyebrow: 'Academy novel · Book 1',
    status: 'Coming Soon',
    accent: '#274156',
    cover: '/covers/project-northstar.jpg',
    fallback: 'PN',
    summary:
      'The invitation was sealed. No return address. For one boy, the envelope is a door — to Northstar Academy, a school that selects its students in secret and tests them on something harder than grades: character.',
    long:
      'Nobody applies to Northstar Academy. You are chosen — and nobody tells you why. Project Northstar: The Invitation opens the series as one student steps through the academy gates into a world built on character, inquiry, service, and brotherhood, where every lesson hides a test and the first question is whether he belongs there at all.',
    themes: ['Academy', 'Brotherhood', 'Coming of age', 'Character'],
    buyUrl: null,
  },
  {
    slug: 'the-roads-not-taken',
    genre: 'Alternate History',
    title: 'The Roads Not Taken',
    eyebrow: 'Literary alternate-history novel',
    status: 'Coming Soon',
    accent: '#2E4038',
    cover: '/covers/the-roads-not-taken.jpg',
    fallback: 'TRNT',
    summary:
      'History was never inevitable. It just looks that way afterward. Daniel steps off the life he knows and into the eras that might have been — a colonial shoreline, a 1930s main street, a present day that never happened — and every crossing home costs him a memory he can never get back.',
    long:
      'One turn. That is all history ever needed. The Roads Not Taken follows Daniel across branching lives and eras — each one built on a single moment where the world went the other way — in a literary alternate-history novel about choice, consequence, and the price of seeing how it could have gone. He can visit every road. He just cannot keep them all.',
    themes: ['Alternate history', 'Memory', 'Choice', 'Identity'],
    buyUrl: null,
  },
  {
    slug: 'ai-for-teachers',
    genre: 'Education & AI',
    title: "AI for Teachers: The Complete Beginner's Guide",
    eyebrow: 'Nonfiction · The AI Teacher Playbook (ATP-001)',
    status: 'Coming Soon',
    accent: '#7A4E1D',
    cover: '/covers/ai-for-teachers.jpg',
    fallback: 'AIT',
    summary:
      'AI is already in your classroom. The only question is whether it works for you. A plain-language, beginner-friendly guide that takes teachers from curious — or cautious — to confident, with practical ways to plan, teach, and save time every week.',
    long:
      "You do not need a technical background. You need a starting point. AI for Teachers: The Complete Beginner's Guide (the AI Teacher Playbook, ATP-001) walks teachers step by step through using AI practically and responsibly — planning lessons, building materials, and handling the everyday work that eats a teacher's evening.",
    themes: ['Artificial intelligence', 'Teaching', 'EdTech', 'Practical guide'],
    buyUrl: null,
  },
];

// In the Works — public shelf approved by the owner 2026-12-08. No covers on
// file for these yet: they render as designed typographic 3D books.
const worksInProgress = [
  {
    slug: 'claiming-our-power',
    genre: 'Empowerment',
    title: 'Claiming Our Power',
    eyebrow: 'Nonfiction',
    status: 'In the Works',
    stage: 'Blueprint & outline',
    accent: '#52211B',
    cover: null,
    fallback: 'COP',
    summary:
      'What does power look like when we claim it on purpose? A work of empowerment nonfiction in the making — strategies, history, and hard-won lessons for Black readers building on every front at once. Currently in blueprint, and being built to earn its title.',
  },
  {
    slug: 'the-ancestral-paradox',
    genre: 'Speculative Fiction',
    title: 'The Ancestral Paradox',
    eyebrow: 'Science-fantasy series',
    status: 'In the Works',
    stage: 'Foundation package',
    accent: '#232946',
    cover: null,
    fallback: 'TAP',
    summary:
      'The universe remembers what history forgets. A Black-centered science-fantasy series in foundation — ancestors, paradox, and a cosmos where the past is not past at all. The world, cast, and series architecture are built; the manuscript comes next.',
  },
  {
    slug: 'holmes-family-reunion-book',
    genre: 'Family History',
    title: 'Holmes Family Reunion Book',
    eyebrow: 'Family history',
    status: 'In the Works',
    stage: 'In progress — partial',
    accent: '#6B4226',
    cover: null,
    fallback: 'HFRB',
    summary:
      'Every family has stories that only get told at the reunion. This one is being written down — a keepsake in progress, gathered from photographs, slides, and the memories of the people who lived them, before any of it is lost.',
  },
  {
    slug: 'untitled-memoir',
    genre: 'Black History & Memoir',
    title: 'Untitled Memoir',
    eyebrow: 'Memoir',
    status: 'In the Works',
    stage: 'Partial draft',
    accent: '#41444B',
    cover: null,
    fallback: 'UM',
    summary:
      'A life, told plainly. A memoir in progress — Army years, classrooms, businesses, and the road between them — drawn from a personal draft begun in 2023.',
  },
];

const publishedBooks = books.filter((book) => book.status === 'Published');
const writtenBooks = books.filter((book) => book.status !== 'Published');

const journalPosts = [
  {
    slug: 'places-never-leave-us',
    category: 'Author Notes',
    title: 'Why the places we leave never really leave us',
    excerpt: 'Some neighborhoods become more than a setting. They become a witness, a teacher, and part of the family.',
    body: [
      'Some places never stop living inside us. We remember the sounds, the shortcuts, the people sitting outside, and the rules nobody had to explain.',
      'That is the emotional center of my work. I am interested in what a neighborhood gives us, what it takes from us, and what we carry into adulthood without realizing it.',
      'Writing about place is not just describing buildings. It is writing about memory, pressure, humor, danger, love, and the people who made a difficult place feel like home.',
    ],
  },
  {
    slug: 'screen-to-novel',
    category: 'Behind the Story',
    title: 'From a television idea to a literary novel',
    excerpt: 'The first version of the story was built for the screen. The book gave it room to slow down and breathe.',
    body: [
      'The original idea was visual. I imagined a television story that showed the part of the neighborhood people remembered but rarely saw represented with care.',
      'The novel changed the pace. It allowed me to stay inside a character’s thoughts and let memory work the way it really works: unevenly, emotionally, and with small details that return years later.',
      'The screen version may still come. The book became the foundation that lets the characters, setting, and emotional truth exist on their own first.',
    ],
  },
  {
    slug: 'writing-memory-honestly',
    category: 'Writing Life',
    title: 'Writing memory without cleaning it up',
    excerpt: 'The truth is rarely neat. The work is learning how to tell it with honesty, care, and enough distance to see it clearly.',
    body: [
      'Memory can make us protect people, blame people, or turn hard years into simple stories. Good writing has to resist that temptation.',
      'I want the people in my stories to be fully human. They can be wrong and still loved. They can be funny during painful moments. They can survive something without becoming a symbol.',
      'Honesty does not mean cruelty. It means refusing to flatten real lives into easy heroes and villains.',
    ],
  },
];

function useHashRoute() {
  const getHash = () => window.location.hash.replace(/^#/, '') || '/';
  const [route, setRoute] = useState(getHash);

  useEffect(() => {
    const onChange = () => {
      setRoute(getHash());
      window.scrollTo({ top: 0, behavior: 'instant' });
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  return route;
}

function NavLink({ to, children, onClick }) {
  return <a href={`#${to}`} onClick={onClick}>{children}</a>;
}

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const close = () => setOpen(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className={`site-header ${scrolled ? "site-header-scrolled" : ""}`}
    >
      <div className="container nav-shell">
        <NavLink to="/" onClick={close}>
          <span className="brand">
            <span className="brand-mark">TH</span>

            <span className="brand-copy">
              <strong>Tedrick Holmes</strong>
              <small>Author · Educator · Veteran</small>
            </span>
          </span>
        </NavLink>

        <button
          className="menu-button"
          type="button"
          onClick={() => setOpen((current) => !current)}
          aria-label="Toggle navigation menu"
          aria-expanded={open}
        >
          {open ? "Close" : "Menu"}
        </button>

        <nav className={open ? "nav open" : "nav"}>
          <NavLink to="/books" onClick={close}>
            Books
          </NavLink>

          <NavLink to="/journal" onClick={close}>
            Journal
          </NavLink>

          <NavLink to="/about" onClick={close}>
            About
          </NavLink>

          <NavLink to="/speaking" onClick={close}>
            Speaking
          </NavLink>

          <NavLink to="/contact" onClick={close}>
            Contact
          </NavLink>

          <a href="/blog/" onClick={close}>
            Blog
          </a>
        </nav>

        <NavLink to="/books" onClick={close}>
          <span className="header-project-link">
            <small>The full shelf</small>
            <strong>All the books →</strong>
          </span>
        </NavLink>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <span className="brand footer-brand"><span className="brand-mark">TH</span><span><strong>Tedrick Holmes</strong><small>Author & Storyteller</small></span></span>
          <p>Stories rooted in truth, memory, service, and possibility.</p>
        </div>
        <div>
          <h4>Explore</h4>
          <NavLink to="/books">Books</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/journal">Journal</NavLink>
        </div>
        <div>
          <h4>Connect</h4>
          <NavLink to="/speaking">Speaking</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </div>
        <div>
          <h4>Find the books</h4>
          <a href={AMAZON_AUTHOR_URL} target="_blank" rel="noreferrer">Amazon Author Page ↗</a>
        </div>
      </div>
      <div className="container copyright">© {new Date().getFullYear()} Tedrick Holmes. All rights reserved.</div>
    </footer>
  );
}

function BookCard({ book }) {
  return (
    <article
  className="book-card"
  onMouseMove={(e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();

    card.style.setProperty("--x", `${e.clientX - rect.left}px`);
    card.style.setProperty("--y", `${e.clientY - rect.top}px`);
  }}
>
      <div className="book-card-cover">
        <Book3D book={book} />
      </div>
      <div className="book-card-copy">
        <span className="eyebrow">{book.status}</span>
        <h3>{book.title}</h3>
        {book.subtitle && <p className="book-subtitle">{book.subtitle}</p>}
        <p>{book.summary}</p>
        {book.publisher && <p><strong>Publisher:</strong> {book.publisher}</p>}
        {book.meta && <p className="book-meta">{book.meta}</p>}
        <div className="card-actions">
          <NavLink to={`/books/${book.slug}`}><span className="text-link">Book details →</span></NavLink>
          {book.status === 'Published' && book.buyUrl && <a href={book.buyUrl} target="_blank" rel="noreferrer">{book.buyLabel || 'Buy on Amazon'} ↗</a>}
          {book.status === 'Published' && book.directUrl && <a href={book.directUrl} target="_blank" rel="noreferrer">{book.directLabel || 'Buy Direct'} ↗</a>}
        </div>
      </div>
    </article>
  );
}

function WorkCard({ work }) {
  return (
    <article className="work-card">
      <Book3D book={work} />
      <div className="work-card-copy">
        <span className="eyebrow light">{work.stage}</span>
        <h3>{work.title}</h3>
        <p>{work.summary}</p>
        <div className="card-actions">
          <NavLink to={`/books/${work.slug}`}><span className="text-link">Book details →</span></NavLink>
        </div>
      </div>
    </article>
  );
}

function InWorksGrid({ works = worksInProgress }) {
  return (
    <div className="works-grid">
      {works.map((work) => (
        <WorkCard key={work.slug} work={work} />
      ))}
    </div>
  );
}

function ScrollAnimations() {
  useEffect(() => {
    // Fail-safe: if IntersectionObserver is unavailable, content is never
    // hidden in the first place (the hidden state is gated on the
    // `reveal-armed` class, which is only added here).
    if (!("IntersectionObserver" in window)) return;

    document.documentElement.classList.add("reveal-armed");

    const elements = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal-visible");
          }
        });
      },
      {
        threshold: 0.15,
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return null;
}
function StoryQuote() {
  return (
    <section className="story-quote reveal" aria-label="Author quote">
      <div className="story-quote-glow" aria-hidden="true" />

      <div className="container story-quote-inner">
        <span className="story-quote-mark" aria-hidden="true">
          “
        </span>

        <blockquote>
          The places we leave
          <span>never really leave us.</span>
        </blockquote>

        <p>— Tedrick Holmes</p>
      </div>
    </section>
  );
}
function AuthorJourney() {
  const milestones = [
    {
      number: "01",
      title: "Houston",
      text: "Born and shaped by the neighborhoods, families, humor, pressure, and possibility of Houston.",
    },
    {
      number: "02",
      title: "Army",
      text: "Twenty years of military service built a foundation of leadership, responsibility, resilience, and service.",
    },
    {
      number: "03",
      title: "Technology",
      text: "A career managing systems, operations, infrastructure, teams, and complex organizational challenges.",
    },
    {
      number: "04",
      title: "Education",
      text: "Bringing leadership and systems thinking into schools, classrooms, and community-centered work.",
    },
    {
      number: "05",
      title: "Author",
      text: "Writing stories about memory, history, justice, family, place, and the lives people too often misunderstand.",
    },
  ];

  return (
    <section className="author-journey">
      <div className="container">
        <div className="author-journey-heading reveal">
          <span className="eyebrow">The journey</span>

          <h2>
            Every chapter shaped
            <span>the stories that followed.</span>
          </h2>

          <p>
            Tedrick Holmes writes from a life lived across neighborhoods,
            military installations, technology systems, classrooms, leadership
            roles, and community work.
          </p>
        </div>

        <div className="journey-track">
          <div className="journey-line" aria-hidden="true" />

          {milestones.map((milestone) => (
            <article className="journey-stop reveal" key={milestone.title}>
              <div className="journey-marker">
                <span>{milestone.number}</span>
              </div>

              <div className="journey-copy">
                <h3>{milestone.title}</h3>
                <p>{milestone.text}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="journey-action reveal">
          <NavLink to="/about">
            <span className="button secondary">
              Read the full biography →
            </span>
          </NavLink>
        </div>
      </div>
    </section>
  );
}
function TeacherResourcesCallout() {
  return (
    <section className="section" aria-labelledby="teacher-resources-heading">
      <div className="container">
        <div className="start-card">
          <span className="eyebrow">Tedrick Holmes Resources</span>
          <h2 id="teacher-resources-heading">Practical AI tools for K–12 teachers</h2>
          <p>Plan Less. Teach More. The upcoming AI-Powered Weekly Planner helps teachers turn their learning goals and available class time into a five-day draft they can check, adapt, and make their own. It includes editable planning templates, a time-check dashboard, and examples across three grade bands.</p>
          <p>While the planner is being prepared for release, explore my current teacher resources and practical guides.</p>
          <div className="start-links">
            <a className="text-link" href="https://resources.tedrickholmes.com/blog">Explore teacher AI guides →</a>
            <a className="text-link" href="https://www.teacherspayteachers.com/store/tedrick-holmes-resources">Visit my Teachers Pay Teachers store →</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function HomePage() {
  return (
    <>
     <div className="announcement-bar">
       <div className="container">
         <p>New book — Unfit for Formation, Book One of Present and Accounted For: now available on Amazon. <a href="https://www.amazon.com/dp/B0HXCDNSS8" target="_blank" rel="noreferrer">Get it on Amazon ↗</a></p>
       </div>
     </div>

     <HomeHero books={books} />

<StoryQuote />

<section className="section" id="featured-work">
        <div className="container">
<SectionHeading
    kicker="Published"
    title="On the shelf now"
    text="Six published books — every one of them, side by side. No single spotlight."
/>

<div className="books-grid">
    {publishedBooks.map(book => (
        <BookCard
            key={book.slug}
            book={book}
        />
    ))}
</div>

<SectionHeading
    kicker="Coming Soon"
    title="Coming Soon"
    text="Six finished books, written and waiting their turn to publish — coming soon."
/>

<div className="books-grid">
    {writtenBooks.map(book => (
        <BookCard
            key={book.slug}
            book={book}
        />
    ))}
</div>
        </div>
      </section>

      <TeacherResourcesCallout />
      <AuthorJourney />

      <section className="section">
        <div className="container">
          <MemoryProject />
          <SectionHeading
            kicker="From the journal"
            title="Notes on writing, memory, and the work"
          />

          <div className="journal-grid">
            {journalPosts.map((post) => (
              <JournalCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>

      <Newsletter />
    </>
  );
}

function SectionHeading({ kicker, title, text }) {
  return <div className="section-heading"><div><span className="eyebrow">{kicker}</span><h2>{title}</h2></div>{text && <p>{text}</p>}</div>;
}

function WhereToStart() {
  const bySlug = (slug) => books.find((book) => book.slug === slug);
  const paths = [
    {
      kicker: 'Start with the story',
      text: 'For readers who love Houston, family, and coming-of-age stories.',
      picks: ['from-kitty-hawk'],
    },
    {
      kicker: 'Start with the future',
      text: 'For speculative fiction readers. Coming Soon — honestly labeled, and worth the wait.',
      picks: ['inheritance-protocol'],
    },
    {
      kicker: 'Start with the practical',
      text: 'For readers who want guides that help at home — money, and navigating autism with your child.',
      picks: ['smart-money', 'introductory-guide-to-autism'],
    },
  ];
  return (
    <>
      <SectionHeading kicker="New here?" title="Where to start" text="Three doors into the shelf. Pick the one that sounds like you." />
      <div className="start-grid">
        {paths.map((path) => (
          <article className="start-card" key={path.kicker}>
            <span className="eyebrow">{path.kicker}</span>
            <p>{path.text}</p>
            <div className="start-links">
              {path.picks.map((slug) => {
                const book = bySlug(slug);
                return (
                  <NavLink key={slug} to={`/books/${slug}`}>
                    <span className="text-link">{book.title}{book.status !== 'Published' ? ' (Coming Soon)' : ''} →</span>
                  </NavLink>
                );
              })}
            </div>
          </article>
        ))}
      </div>
    </>
  );
}

function BooksPage() {
  const [genreFilter, setGenreFilter] = useState('All');
  const allGenres = ['All', ...new Set([...books, ...worksInProgress].map((item) => item.genre).filter(Boolean))];
  const inGenre = (item) => genreFilter === 'All' || item.genre === genreFilter;
  const pub = publishedBooks.filter(inGenre);
  const written = writtenBooks.filter(inGenre);
  const works = worksInProgress.filter(inGenre);
  return (
    <PageShell kicker="The books" title="Every book — published, written, and in the works." intro="The full shelf: six published books, six coming soon, and four in the works. Nothing held back, nothing singled out.">
      <WhereToStart />
      <div className="genre-filter" role="group" aria-label="Filter books by genre">
        {allGenres.map((genre) => (
          <button key={genre} type="button" className={`genre-chip${genreFilter === genre ? ' active' : ''}`} onClick={() => setGenreFilter(genre)}>{genre}</button>
        ))}
      </div>
      {pub.length > 0 && (
        <>
          <SectionHeading kicker="Published" title="On the shelf now" />
          <div className="books-grid">{pub.map(book => <BookCard key={book.slug} book={book} />)}</div>
        </>
      )}
      {written.length > 0 && (
        <>
          <SectionHeading kicker="Coming Soon" title="Coming Soon" />
          <div className="books-grid">{written.map(book => <BookCard key={book.slug} book={book} />)}</div>
        </>
      )}
      {works.length > 0 && (
        <>
          <SectionHeading kicker="In the Works" title="Still being built" />
          <InWorksGrid works={works} />
        </>
      )}
      {pub.length === 0 && written.length === 0 && works.length === 0 && <p>No books on the shelf under this genre yet.</p>}
    </PageShell>
  );
}

function BookPage({ slug }) {
  const book = [...books, ...worksInProgress].find(item => item.slug === slug);
  if (!book) return <NotFound />;
  const tags = book.themes || [book.genre, book.eyebrow, book.stage].filter(Boolean);
  return (
    <main>
      <section className="page-hero book-detail-hero">
        <div className="container book-detail-grid">
          <div className="book-detail-cover"><Book3D book={book} large /></div>
          <div>
            <span className="eyebrow">{book.eyebrow}</span>
            <h1>{book.title}</h1>
            <p className="lead">{book.long || book.summary}</p>
            <p><strong>Author:</strong> Tedrick Holmes</p>
            <p><strong>Status:</strong> {book.status}</p>
            {book.stage && <p><strong>Stage:</strong> {book.stage}</p>}
            {book.publisher && <p><strong>Publisher:</strong> {book.publisher}</p>}
            {book.meta && <p><strong>Details:</strong> {book.meta}</p>}
            <div className="tag-list">{tags.map(theme => <span key={theme}>{theme}</span>)}</div>
            <div className="button-row">{book.status === 'Published' && book.buyUrl ? <a className="button primary" href={book.buyUrl} target="_blank" rel="noreferrer">{book.buyLabel || 'Buy on Amazon'} ↗</a> : <NavLink to="/contact"><span className="button primary">Get updates on this book</span></NavLink>}{book.status === 'Published' && book.directUrl && <a className="button primary" href={book.directUrl} target="_blank" rel="noreferrer">{book.directLabel || 'Buy Direct'} ↗</a>}<NavLink to="/contact"><span className="button secondary">Media or rights inquiry</span></NavLink></div>
          </div>
        </div>
      </section>
      <section className="section"><div className="container narrow"><span className="eyebrow">About the work</span><h2>What this story explores</h2>{book.long && <p>{book.summary}</p>}{book.status === 'Published' ? <p>“{book.title}” is published{book.publisher ? ` by ${book.publisher}` : ''}. Use the Buy on Amazon button above to get your copy, and follow related writing in the <NavLink to="/journal"><span className="text-link">Journal</span></NavLink>.</p> : book.status === 'Coming Soon' ? <p>“{book.title}” is a finished book, currently on its way to publication. Use the “Get updates on this book” button above to hear when it reaches the shelf.</p> : <p>“{book.title}” is in the works{book.stage ? ` — currently at the ${book.stage.toLowerCase()} stage` : ''}. Use the “Get updates on this book” button above to follow its progress.</p>}</div></section>
    </main>
  );
}

function AboutPage() {
  const highlights = [
    {
      number: '20',
      label: 'Years of military service',
    },
    {
      number: 'Houston',
      label: 'Born, raised, and shaped',
    },
    {
      number: 'Author',
      label: 'Fiction and personal narrative',
    },
    {
      number: 'Leader',
      label: 'Education, technology, and operations',
    },
  ];

  const journey = [
    {
      title: 'Military service',
      text:
        'Tedrick served in the United States Army, where he developed his approach to leadership, technology, responsibility, and service.',
    },
    {
      title: 'Technology and operations',
      text:
        'His professional career has included large-scale technology systems, organizational operations, project leadership, and team development.',
    },
    {
      title: 'Education',
      text:
        'He later brought those experiences into education, working at the intersection of teaching, leadership, systems, and student opportunity.',
    },
    {
      title: 'Writing',
      text:
        'His books explore family, memory, community, justice, inheritance, resilience, and the people whose stories are often oversimplified.',
    },
  ];

  return (
    <PageShell
      kicker="About Tedrick"
      title="A writer shaped by Houston, military service, education, leadership, and family."
      intro="Tedrick Holmes writes with a broad view of how systems, neighborhoods, history, and personal choices shape ordinary lives."
    >
      <section className="about-feature reveal">
        <div className="about-feature-image">
          <img
            src="/images/tedrick-holmes.jpg"
            alt="Tedrick Holmes"
            className="portrait-image"
          />

          <div className="about-image-caption">
            <span>Houston, Texas</span>
            <p>
              Author, educator, Army veteran, technology leader, and
              entrepreneur.
            </p>
          </div>
        </div>

        <div className="about-feature-copy prose">
          <span className="eyebrow">Biography</span>

          <h2>Stories informed by a life spent moving between worlds.</h2>

          <p>
            Tedrick Holmes is a Houston-born author, retired U.S. Army veteran,
            educator, technology professional, and entrepreneur. His work draws
            from a life spent moving between neighborhoods, military
            installations, classrooms, leadership roles, and community-centered
            projects.
          </p>

          <p>
            His writing explores family, race, responsibility, survival,
            justice, memory, and the lasting influence of place. He is
            especially interested in characters whose lives are often reduced
            to stereotypes but contain far more humor, intelligence, conflict,
            tenderness, and possibility.
          </p>

          <p>
            Across literary fiction, speculative fiction, and personal
            narrative, Tedrick writes stories that ask readers to look again—at
            a neighborhood, a family, a historical debt, or a person they
            thought they understood.
          </p>

          <div className="button-row">
            <NavLink to="/books">
              <span className="button primary">Explore the books →</span>
            </NavLink>

            <NavLink to="/contact">
              <span className="button secondary">Contact Tedrick</span>
            </NavLink>
          </div>
        </div>
      </section>

      <section className="about-highlights reveal">
        {highlights.map((item) => (
          <div className="about-highlight" key={item.label}>
            <strong>{item.number}</strong>
            <span>{item.label}</span>
          </div>
        ))}
      </section>

      <section className="about-journey reveal">
        <div className="section-heading">
          <div>
            <span className="eyebrow">The journey</span>
            <h2>Experience across service, systems, classrooms, and stories.</h2>
          </div>

          <p>
            Each stage of Tedrick&apos;s career has shaped the way he
            approaches leadership, character, community, and storytelling.
          </p>
        </div>

        <div className="about-journey-grid">
          {journey.map((item, index) => (
            <article className="about-journey-card" key={item.title}>
              <span className="about-card-number">
                {String(index + 1).padStart(2, '0')}
              </span>

              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-quote reveal">
        <span className="eyebrow">A guiding idea</span>

        <blockquote>
          “The places we come from do not define our limits. They define our
          foundation.”
        </blockquote>
      </section>

      <section className="split-grid light-split about-bottom reveal">
        <div>
          <span className="eyebrow">Selected background</span>
          <h2>Leadership grounded in lived experience.</h2>

          <ul className="topic-list">
            <li>Houston native</li>
            <li>Retired U.S. Army noncommissioned officer</li>
            <li>Educator and education leader</li>
            <li>Technology and operations professional</li>
            <li>Entrepreneur and community advocate</li>
            <li>
              Contributor to <em>Our Shades of Black History</em> (JumpTime Publishing)
            </li>
          </ul>

          <p>
            Through Au-Some Teacher ABA Services, Tedrick partners with
            Founder &amp; Clinical Director{' '}
            <a href="https://au-someteacher.com/rosalyn-holmes">
              <strong>Rosalyn Holmes, BCBA</strong>
            </a>
            , to connect clinical leadership with sustainable operations.
          </p>

          <p>Through <a href="https://resources.tedrickholmes.com/">Tedrick Holmes Resources</a>, he also creates practical classroom tools and AI planning workflows for educators. The AI-Powered Weekly Planner is being prepared for release.</p>
        </div>

        <div className="inquiry-card">
          <span className="eyebrow">Connect</span>
          <h3>Speaking, interviews, schools, and book conversations</h3>

          <p>
            Tedrick is available for literary discussions, veteran and
            leadership events, schools, universities, podcasts, panels, and
            community conversations.
          </p>

          <NavLink to="/contact">
            <span className="button primary">
              Start a conversation →
            </span>
          </NavLink>
        </div>
      </section>

      <section className="media-kit reveal">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Media kit</span>
            <h2>Resources for interviews, events, booksellers, and media.</h2>
          </div>

          <p>
            Approved author information and promotional assets for partners,
            interviewers, and event organizers.
          </p>
        </div>

        <div className="media-grid">
          <div className="media-card">
            <h3>Short biography</h3>
            <p>
              Tedrick Holmes is a Houston-born author, retired Army veteran,
              educator, and entrepreneur whose writing explores memory, family,
              justice, community, and the lasting influence of place.
            </p>
          </div>

          <div className="media-card">
            <h3>Interview topics</h3>
            <p>
              Houston and place-based storytelling; military service; education
              leadership; Black history; reparations and speculative fiction;
              turning lived experience into story.
            </p>
          </div>

          <div className="media-card">
            <h3>Downloads &amp; covers</h3>
            <p>
              <a className="text-link" href="/images/tedrick-holmes.jpg" download>
                Download headshot
              </a>
            </p>
            <p>
              Book covers live on each book&apos;s page — open a title to view
              its cover:
            </p>
            <ul className="media-cover-links">
              {publishedBooks.map((book) => (
                <li key={book.slug}>
                  <NavLink to={`/books/${book.slug}`}>
                    <span className="text-link">{book.title} →</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="callout">
          <h2>Media or interview request</h2>
          <p>Use the contact page and select “Media or interview.”</p>
          <NavLink to="/contact">
            <span className="button primary">Contact Tedrick →</span>
          </NavLink>
        </div>
      </section>
    </PageShell>
  );
}

function JournalCard({ post }) {
  return <article className="journal-card"><span>{post.category}</span><h3>{post.title}</h3><p>{post.excerpt}</p><NavLink to={`/journal/${post.slug}`}><span className="text-link">Read the note →</span></NavLink></article>;
}

function JournalPage() {
  return <PageShell kicker="Journal" title="Notes on writing, memory, history, and the work." intro="Behind-the-story reflections and updates from Tedrick Holmes."><div className="journal-grid">{journalPosts.map(post => <JournalCard key={post.slug} post={post} />)}</div></PageShell>;
}

function JournalPostPage({ slug }) {
  const post = journalPosts.find(item => item.slug === slug);
  if (!post) return <NotFound />;
  return <PageShell kicker={post.category} title={post.title} intro={post.excerpt}><article className="article-body"><p className="byline">By Tedrick Holmes</p>{post.body.map((p, i) => <p key={i}>{p}</p>)}<p className="back-link"><NavLink to="/journal"><span className="text-link">← Back to Journal</span></NavLink></p></article></PageShell>;
}

function SpeakingPage() {
  const topics = [
    { title: 'From military leadership to education and authorship', description: 'How twenty years of Army leadership carried into classrooms, schools, and the writing life.' },
    { title: 'Writing place, memory, and community with honesty', description: 'Telling the truth about the neighborhoods and people that shape us — without cleaning it up.' },
    { title: 'Black stories beyond stereotypes', description: 'Characters and communities shown in full — humor, intelligence, conflict, tenderness, and possibility included.' },
    { title: 'Technology, justice, and speculative fiction', description: 'How systems and technology raise questions of justice — and how fiction lets us follow those questions forward.' },
    { title: 'Leadership, resilience, and reinvention', description: 'Leading through change, enduring hard seasons, and starting again in a new chapter.' },
  ];
  return <PageShell kicker="Speaking" title="Conversations that connect story, leadership, service, and community." intro="Tedrick is available for schools, universities, veteran groups, community events, panels, podcasts, and literary conversations."><div className="split-grid light-split"><div><h2>Possible topics</h2><ul className="topic-list">{topics.map(t => <li key={t.title}>{t.title}<span className="topic-desc">{t.description}</span></li>)}</ul><p className="speaking-formats"><strong>Formats:</strong> schools, universities, veteran groups, community events, panels, podcasts, and literary conversations.</p></div><div><img className="speaking-photo" src="/images/tedrick-holmes.jpg" alt="Tedrick Holmes" /><div className="inquiry-card"><h3>Invite Tedrick</h3><p>Share your event date, audience, location, format, and what you want attendees to take away.</p><NavLink to="/contact"><span className="button primary">Start a speaking inquiry →</span></NavLink></div></div></div></PageShell>;
}

function ContactPage() {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    const formElement = e.currentTarget;
    const form = new FormData(formElement);

    const name = String(form.get("name") || "").trim();
    const email = String(form.get("email") || "").trim();
    const reason = String(form.get("reason") || "General inquiry").trim();
    const message = String(form.get("message") || "").trim();

    setSending(true);
    setSent(false);
    setError("");

    try {
      if (message.length < 5) {
        throw new Error("Please enter a complete message.");
      }

      const body = new URLSearchParams({
        name,
        email,
        reason,
        message,
        source: "tedrickholmes.com",
      });

      const response = await fetch(GOOGLE_FORM_ENDPOINT, {
        method: "POST",
        body,
      });

      const responseText = await response.text();
      let data;

      try {
        data = JSON.parse(responseText);
      } catch {
        throw new Error("Google returned an unreadable response.");
      }

      if (!data.success) {
        throw new Error(data.message || "Your message could not be sent.");
      }

      formElement.reset();
      setSent(true);
    } catch (err) {
      console.error("Contact form error:", err);
      setError(
        err instanceof Error
          ? err.message
          : "Your message could not be sent. Please try again."
      );
    } finally {
      setSending(false);
    }
  }

  return (
    <PageShell
      kicker="Contact"
      title="Let’s start a conversation."
      intro="For interviews, speaking requests, book events, media, publishing, film rights, or general questions, use the form below."
    >
      <div className="contact-layout">
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="field-row">
            <label>
              Name
              <input required name="name" />
            </label>

            <label>
              Email
              <input required type="email" name="email" />
            </label>
          </div>

          <label>
            Reason
            <select name="reason" defaultValue="General inquiry">
              <option>General inquiry</option>
              <option>Speaking request</option>
              <option>Book event</option>
              <option>Media or interview</option>
              <option>Rights or publishing</option>
            </select>
          </label>

          <label>
            Message
            <textarea required minLength={5} rows={7} name="message" />
          </label>

          <button
            className="button primary"
            type="submit"
            disabled={sending}
          >
            {sending ? "Sending..." : "Send message"}
          </button>

          {sent && (
            <p className="form-note" role="status">
              Thank you. Your message has been sent successfully.
            </p>
          )}

          {error && (
            <p className="form-note" role="alert">
              {error}
            </p>
          )}
        </form>

        <aside className="contact-aside">
          <h3>Get in touch</h3>
          <p>
            Use this form for interviews, speaking engagements, book events,
            publishing inquiries, and general questions.
          </p>

          <a
            href={AMAZON_AUTHOR_URL}
            target="_blank"
            rel="noreferrer"
          >
            Visit Amazon author page ↗
          </a>
        </aside>
      </div>
    </PageShell>
  );
}

function Newsletter() {
  const [email, setEmail] = useState('');
  const [joined, setJoined] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setSending(true);
    setJoined(false);
    setError('');

    try {
      const body = new URLSearchParams({
        name: 'Newsletter signup',
        email: email.trim(),
        reason: 'Author updates',
        message: 'Please add me to the author updates list.',
        source: 'tedrickholmes.com',
      });

      const response = await fetch(GOOGLE_FORM_ENDPOINT, {
        method: 'POST',
        body,
      });

      const responseText = await response.text();
      let data;

      try {
        data = JSON.parse(responseText);
      } catch {
        throw new Error('Unreadable response.');
      }

      if (!data.success) {
        throw new Error(data.message || 'Signup failed.');
      }

      setEmail('');
      setJoined(true);
    } catch {
      setError('Something went wrong — please try again, or reach us through the contact page.');
    } finally {
      setSending(false);
    }
  }

  return <section className="newsletter"><div className="container newsletter-grid"><div><span className="eyebrow">Author updates</span><h2>Follow the stories as they grow.</h2><p>Book news, behind-the-scenes notes, events, and occasional essays.</p></div><form onSubmit={handleSubmit}><input required type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Email address" /><button type="submit" disabled={sending}>{sending ? 'Joining…' : 'Join the list →'}</button>{joined && <small role="status">You&apos;re on the list — welcome.</small>}{error && <small role="alert">{error}</small>}</form></div></section>;
}

function PageShell({ kicker, title, intro, children }) {
  return <main><section className="page-hero"><div className="container narrow"><span className="eyebrow">{kicker}</span><h1>{title}</h1>{intro && <p className="lead">{intro}</p>}</div></section><section className="section"><div className="container">{children}</div></section></main>;
}

function NotFound() { return <PageShell kicker="404" title="That page could not be found." intro="Use the navigation to return to the site."><NavLink to="/"><span className="button primary">Return home</span></NavLink></PageShell>; }

function AppRouter() {
  const route = useHashRoute();
  const page = useMemo(() => {
    if (route === '/') return <HomePage />;
    if (route === '/books') return <BooksPage />;
    if (route.startsWith('/books/')) return <BookPage slug={route.split('/')[2]} />;
    if (route === '/about') return <AboutPage />;
    if (route === '/journal') return <JournalPage />;
    if (route.startsWith('/journal/')) return <JournalPostPage slug={route.split('/')[2]} />;
    if (route === '/speaking') return <SpeakingPage />;
    if (route === '/media') return <AboutPage />;
    if (route === '/contact') return <ContactPage />;
    return <NotFound />;
  }, [route]);
  return (
  <>
    <ScrollAnimations key={route} />
    <Header />
    {page}
    <Footer />
  </>
);
}

export default function App() { return <AppRouter />; }
