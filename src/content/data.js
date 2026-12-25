/* ============================================================================
 *  EVERYTHING THE SITE SAYS LIVES HERE. Change the words in this file and the
 *  whole site follows. Pictures and videos go in /public/assets.
 *
 *  Writing rules, so new lines match the old ones:
 *  - Plain, confident, technical. No em dashes.
 *  - Every number has to be one Ethan can explain out loud.
 *  - Facts come from the current resume. If the two disagree, fix both.
 * ========================================================================== */

// Prefixes public files with the site's base URL so they work on GitHub Pages.
const asset = (file) => import.meta.env.BASE_URL + 'assets/' + file

// The resume is imported rather than read from /public on purpose. Vite gives an
// imported asset a content-hashed filename, so replacing the PDF changes its URL
// and no browser can serve a stale copy.
import resumePdf from '../assets/ethan-goldstein-resume.pdf'

export const profile = {
  name: 'Ethan Goldstein',
  role: 'Software Engineer',
  company: 'SafeRides',
  tagline: 'Software | AI and Autonomy | Defense Tech',
  line: 'Relentless curiosity, pattern recognition and delusional optimism, with enough calm discernment and strategic dispassion to make the delusional part real.',
  location: 'Washington, DC',
  email: 'ethan.goldstein.dev@gmail.com',
  photo: asset('ProfilePicture.jpg'),
  resumeUrl: resumePdf,
  // the name the file gets in someone's downloads folder
  resumeFilename: 'Ethan-Goldstein-Resume.pdf',
}

// Three on each side of the logo. Paths match the routes in App.jsx.
export const nav = [
  { label: 'Home', path: '/' },
  { label: 'Projects', path: '/projects' },
  { label: 'Experience', path: '/experience' },
  { label: 'About', path: '/about' },
  { label: 'Resume', path: '/resume' },
  { label: 'Contact', path: '/contact' },
]

export const socials = [
  { label: 'GitHub', handle: 'ethan-goldstein', url: 'https://github.com/ethan-goldstein', icon: 'github' },
  { label: 'LinkedIn', handle: 'ethangoldstein-', url: 'https://www.linkedin.com/in/ethangoldstein-/', icon: 'linkedin' },
  { label: 'X', handle: '@egolddev', url: 'https://x.com/egolddev', icon: 'x' },
]

/* -------------------------------- ABOUT --------------------------------- */
export const about = {
  // The first tab: who I am on the left, how I work on the right
  readme: {
    lead: 'I’m a software engineer, a college senior, and usually in the middle of building something nobody assigned me.',
    more: 'I work at SafeRides, a campus rideshare startup, and graduate from the University of South Carolina in May 2027 with a degree in Computer Information Systems.',
    facts: [
      ['Spring 2027', 'Software Engineering, Computer Networks, Database Design, Statistical Methods II and Capstone II.'],
      ['Clearance', 'Active Public Trust clearance.'],
    ],
  },
  how: [
    {
      title: 'Always another idea',
      text: 'I’m creative, spontaneous, and I work on my feet. Ideas come fast, and when a problem pushes back I’ve usually got another way in.',
    },
    {
      title: 'Write the slow one first',
      text: 'Before I optimize anything I build a version too simple to be wrong. In PARALLAX it caught a map search that quietly matched nothing.',
    },
    {
      title: 'Try to kill the result',
      text: 'If a number looks good, I go looking for why it shouldn’t. My first test on the Wi-Fi project looked great, because it was broken.',
    },
    {
      title: 'Fewer moving parts',
      text: 'Every dependency is something that can break on its own schedule. My trading research engine doesn’t use a single machine learning library.',
    },
    {
      title: 'Lock the door first',
      text: 'The login check sits in front of every route, so a new one can’t ship open by accident. Localhost doesn’t get an exception.',
    },
    {
      title: 'Careful with people’s data',
      text: 'I spent this past summer on confidential federal records, and the habit stuck. If a project reads something personal, it stays on my machine.',
    },
  ],
  // `icon` is a devicon path (folder/file). Leave it out and the name stands alone.
  toolkit: [
    { title: 'Languages and OS', items: [['C++20', 'cplusplus/cplusplus-original'], ['Python', 'python/python-original'], ['TypeScript', 'typescript/typescript-original'], ['Java', 'java/java-original'], ['SQL', 'sqlite/sqlite-original'], ['Bash', 'bash/bash-original'], ['Linux', 'linux/linux-original']] },
    { title: 'AI and ML', items: [['Agent orchestration'], ['Claude Code CLI'], ['Ollama'], ['Gradient boosting'], ['Cross-validation'], ['scikit-learn', 'scikitlearn/scikitlearn-original'], ['pandas', 'pandas/pandas-original'], ['NumPy', 'numpy/numpy-original']] },
    { title: 'Vision and signals', items: [['OpenCV', 'opencv/opencv-original'], ['MediaPipe'], ['Kalman filters'], ['PID control'], ['COLMAP'], ['DSP']] },
    { title: 'Backend', items: [['Node.js', 'nodejs/nodejs-original'], ['Express', 'express/express-original'], ['FastAPI', 'fastapi/fastapi-original'], ['WebSockets'], ['OAuth 2.0'], ['Cloudflare Workers', 'cloudflareworkers/cloudflareworkers-original'], ['Tailscale']] },
    { title: 'Frontend', items: [['React', 'react/react-original'], ['Next.js', 'nextjs/nextjs-original'], ['Vite', 'vitejs/vitejs-original'], ['Three.js', 'threejs/threejs-original'], ['WebGL'], ['WebAssembly', 'wasm/wasm-original'], ['GSAP']] },
    { title: 'Testing and shipping', items: [['Playwright', 'playwright/playwright-original'], ['Vitest', 'vitest/vitest-original'], ['libFuzzer'], ['ASan and UBSan'], ['Git', 'git/git-original'], ['GitHub Actions', 'githubactions/githubactions-original']] },
  ],
  // the third word is the picture the dots draw, from src/dots/glyphs.js
  interests: [
    ['AI', 'I like tools that still work with the network unplugged. If a model can run on my machine, that’s where I want it.', 'ai'],
    ['Drones', 'Code that has to deal with wind, gravity and a dying battery. Nothing shows you a bad idea faster.', 'drone'],
    ['Defense', 'Sensing, autonomy, and software that has to be right the first time. It’s the field I’d most like to build for.', 'radar'],
    ['Software engineering', 'Apps, APIs, query engines. I like building the part most people import, then finding out why they import it.', 'code'],
    ['Algorithms', 'Data structures are my favorite kind of puzzle. Pick the right one and an hour of waiting turns into a blink.', 'tree'],
    ['Networks', 'The plumbing nobody thinks about until it breaks. I think about it anyway.', 'wifi'],
    ['Games', 'Streetball in Unreal Engine, baseball and kart racing in the browser. Sixty frames a second is a strict code reviewer.', 'pad'],
    ['Tech', 'Hardware, Linux, whatever’s new. I’d rather take something apart than read about it.', 'chip'],
  ],
}

/* ------------------------------- PROJECTS -------------------------------
 *  slug:     the page address, /projects/<slug>. Don't change one once it's shared.
 *  glyph:    the picture the dots draw for it, from src/dots/glyphs.js
 *  kind:     a few words, shown beside the name in the list
 *  line:     the one or two sentences shown on the Projects page
 *  figures:  up to three, best one first. The first is the one shown in the list view.
 *  story:    the full page. Short sections, each with a heading.
 *  private:  no public link. The text explains why.
 *  film:     optional full video with a play button.
 * ------------------------------------------------------------------------ */
export const projects = [
  {
    slug: 'sentinel',
    glyph: 'drone',
    name: 'SENTINEL',
    title: 'Gesture-controlled security drone',
    kind: 'Security defense drone',
    line: 'A $60 Wi-Fi drone I fly with my hands. It locks onto a person, follows them, and knows when to stop.',
    figures: [
      ['84%', 'of real flight footage kept its lock, up from 8%'],
      ['19', 'recorded field flights'],
      ['202', 'tests'],
    ],
    story: [
      ['What it does', 'A laptop webcam reads my hand gestures and turns them into flight. In follow mode the drone picks a person out of its own camera, turns to keep them centered and holds about 4 meters back. Raise both arms and it lands. It’s a prototype for defense and public safety use. It doesn’t recognize anyone. The name card in the video is text I typed in, and whoever it locks onto gets the same card. It only follows people who agreed to it.'],
      ['Keeping it safe', 'Nothing reaches the motors without going through a safety governor. Sticks are capped at 35 percent, a gesture has to hold for three frames, and losing sight of my hand zeroes the sticks within 0.4 seconds. If the main loop stalls, a watchdog does the same.'],
      ['What the flights showed', 'The best fixes came from flight data. On the first real follow flight, the object detector alone kept its lock 8 percent of the time. Adding a pose tracker and a Kalman filter took the same footage to 84 percent. And every flight that drifted badly turned out to be after sunset, when the camera the drone steadies itself with is close to blind. Now it refuses to take off in the dark.'],
      ['After it lands', 'COLMAP rebuilds the flight from the drone’s own video as a 3D point cloud, with both paths drawn through it. For holding position, an overhead camera reads a printed tag on the drone and a PID controller does the rest, tuned in a simulator first.'],
    ],
    note: 'The drone’s Wi-Fi protocol comes from the open source turbodrone project (Apache 2.0). SENTINEL is everything above it.',
    tags: ['Python', 'MediaPipe', 'OpenCV', 'Kalman filter', 'PID control', 'COLMAP'],
    media: asset('sentinel-flight.mp4'),
    poster: asset('sentinel-flight.jpg'),
    film: asset('sentinel-film.mp4'),
    filmPoster: asset('sentinel.jpg'),
    repoUrl: 'https://github.com/ethan-goldstein/rev-engr-drone',
  },
  {
    slug: 'loci',
    glyph: 'palace',
    name: 'LOCI',
    title: 'A search engine over my own AI history',
    kind: 'Memory for AI work',
    line: 'Everything I’ve worked out with an AI coding assistant, searchable on my own machine, with both indexes built from scratch.',
    figures: [
      ['98.1%', 'of the true ten nearest results found'],
      ['0.08 ms', 'per vector search'],
      ['411', 'unit tests'],
    ],
    story: [
      ['What it does', 'LOCI reads my past sessions with an AI coding assistant, strips out keys and personal details, and makes all of it searchable without leaving my machine. An agent can ask it what I already figured out instead of working it out twice.'],
      ['Built from scratch', 'The meaning index (HNSW) and the keyword index (BM25) are both written from scratch in TypeScript. The hot loop is a 415-byte WebAssembly kernel that took a search from 0.53 ms to 0.083 ms with the same top ten every time. Each index is checked against an exact one whose only job is to prove it wrong.'],
      ['Does it actually help?', 'I tested whether recall makes a small model answer better: 268 questions, with the rules written down before I ran it. It didn’t. It also made the model more willing to give a wrong answer instead of saying it didn’t know. Both results are in the repository.'],
      ['What did work', 'The simplest idea won. Comparing everything I’d typed turned up 79 things I had said in three or more separate sessions. LOCI drafts those into standing instructions, so I only have to say them once.'],
    ],
    note: 'The public demo runs the same search code on invented conversations.',
    tags: ['TypeScript', 'WebAssembly SIMD', 'HNSW', 'BM25', 'MCP', 'three.js'],
    media: asset('loci.mp4'),
    poster: asset('loci.jpg'),
    url: 'https://ethan-goldstein.github.io/loci/',
    repoUrl: 'https://github.com/ethan-goldstein/loci',
  },
  {
    slug: 'parallax',
    glyph: 'database',
    name: 'PARALLAX',
    title: 'A database that remembers what it used to believe',
    kind: 'C++ query engine',
    line: 'A C++ query engine that runs in your browser and answers what most databases can’t: what did we know, and when did we know it?',
    figures: [
      ['12.3M', 'parser fuzz runs a minute'],
      ['12', 'live feeds, no backend'],
      ['2', 'independent time axes'],
    ],
    story: [
      ['What it does', 'When an earthquake is revised from 4.8 to 5.2 six hours later, most databases overwrite the first number. PARALLAX keeps both. Time runs on two axes, what happened and what was known, so you can rewind the map to what anyone would have seen at that moment.'],
      ['Under the hood', 'It’s C++20 compiled to WebAssembly, with its own query language from lexer to cost-based planner. Storage is columnar with a SIMD scan, and a Z-order index turns counting points in a box into two binary searches. You can open the plan for any query and see where its own estimate was off.'],
      ['Trying to break it', 'A slow, obvious version came first, so the fast one had something to be wrong against. That caught a map box that crossed the date line, flipped inside out and quietly matched nothing. The parser is fuzzed in CI under two sanitizers.'],
      ['Knowing when to say no', 'Ask it to identify one aircraft by callsign and it refuses before reading a single row, then records the refusal. Twelve live feeds run through it, from earthquakes to ships to weather, with no keys and no login.'],
    ],
    tags: ['C++20', 'WebAssembly', 'Query planner', 'SIMD', 'libFuzzer', 'TypeScript'],
    media: asset('parallax.mp4'),
    poster: asset('parallax.jpg'),
    url: 'https://ethan-goldstein.github.io/parallax/',
    repoUrl: 'https://github.com/ethan-goldstein/parallax',
  },
  {
    slug: 'nullhyp',
    glyph: 'bell',
    name: 'NULLHYP',
    title: 'A research engine that talks me out of bad ideas',
    kind: 'Quant research',
    line: 'A trading research engine whose headline result is that its own strategy doesn’t work. It says so in red, before it shows you a chart.',
    figures: [
      ['−0.18', 'Sharpe on data it hadn’t seen, down from 2.46'],
      ['22 of 22', 'checks matched by a separate pandas build'],
      ['0.06', 'deflated Sharpe, where 0.95 would count'],
    ],
    story: [
      ['What it does', 'Finding a pattern in prices is the easy half. Knowing whether it’s real is the hard half, and that’s what NULLHYP is for. It builds 83 features, trains its own models and tests them in your browser, with no machine learning library underneath.'],
      ['Not fooling itself', 'Ordinary cross-validation leaks the future when labels overlap, and that alone can make a strategy with no edge look good. So overlapping data gets purged, and every feature is recomputed on history cut off at that day. If the value changes, the feature was peeking.'],
      ['The verdict', 'No edge. On past data the strategy scores a Sharpe of 2.46. On data it hadn’t seen, minus 0.18. That answer sits at the top of the results page, because nobody should have to dig for it.'],
      ['Checked twice', 'I rebuilt the pipeline in pandas and scikit-learn and compared the two. They match on 22 of 22 checks, and getting there turned up three real bugs.'],
    ],
    tags: ['TypeScript', 'Web Workers', 'Zero-dependency ML', 'Purged CV', 'pandas'],
    media: asset('nullhyp.mp4'),
    poster: asset('nullhyp.jpg'),
    url: 'https://ethan-goldstein.github.io/nullhyp/',
    repoUrl: 'https://github.com/ethan-goldstein/nullhyp',
  },
  {
    slug: 'blackhole',
    glyph: 'hole',
    name: 'BLACKHOLE',
    title: 'My first Linux server',
    kind: 'Raspberry Pi DNS server',
    line: 'A Raspberry Pi that answers “where is this website?” and sends 91,975 ad and tracker addresses nowhere.',
    figures: [
      ['91,975', 'ad and tracker addresses blocked'],
      ['18 of 18', 'ad addresses blocked in testing'],
      ['0', 'password logins allowed'],
    ],
    story: [
      ['What it does', 'Every app asks a DNS server where to find things, including its ads. BLACKHOLE is a small server that answers those questions itself. Normal sites resolve as usual. Ad and tracker addresses get told there’s nothing there.'],
      ['The build', 'A Raspberry Pi 5 with no screen and no desktop, just Linux over SSH with a key and password login turned off. It holds a reserved address on the network and runs Pi-hole with a filtered, DNSSEC-checked resolver upstream.'],
      ['What went wrong', 'I took the house Wi-Fi down by unplugging the wrong cable. I lost the admin password and had to start the card over. Both are in the film, because that’s how it really went.'],
      ['The film', 'The video is rendered from code with three.js, and the sound effects are made in Python. In the swarm, every dot is one blocked address.'],
    ],
    tags: ['Raspberry Pi 5', 'Linux', 'SSH', 'DNS', 'Pi-hole', 'three.js'],
    media: asset('blackhole-loop.mp4'),
    poster: asset('blackhole.jpg'),
    film: asset('blackhole-film.mp4'),
    filmPoster: asset('blackhole.jpg'),
    private: 'Private, built for a home network',
  },
  {
    slug: 'baseball-biomechanics',
    glyph: 'swing',
    name: 'BIOMECHANICS',
    title: 'Swing analysis from one phone clip',
    kind: 'Baseball motion capture',
    line: 'Film a swing on your phone and get joint angles and timing back. No markers, no lab, and the video never leaves your device.',
    figures: [
      ['3.82 mph', 'average miss against measured swings'],
      ['672', 'measured swings to check against'],
      ['287', 'tests'],
    ],
    story: [
      ['What it does', 'Drop in a slow-motion clip and it returns joint angles, phase timing and the order the body fires in. It all runs in the browser, for hitting and pitching.'],
      ['Reading the clip', 'Some browsers quietly halve the frame rate of slow-motion video, so it reads the real one out of the file. One light pass finds the athlete, then a heavier pass measures the pose.'],
      ['Refusing to guess', 'No number appears on its own. Each one comes with a range and says whether it was measured or modeled, or it’s held back with the reason. Elbow torque is cut completely, because one camera can’t support it.'],
      ['Checked against real swings', 'The collision model was tested on 672 measured swings from Driveline’s public OpenBiomechanics dataset and lands within 3.82 mph on average.'],
    ],
    tags: ['TypeScript', 'MediaPipe', 'WebCodecs', 'React', 'Vitest'],
    media: asset('baseball-biomechanics.png'),
    url: 'https://ethan-goldstein.github.io/baseball-biomechanics/',
  },
  {
    slug: 'autonomous-os',
    glyph: 'agents',
    name: 'AUTONOMOUS OS',
    title: 'A platform for agents that run themselves',
    kind: 'AI agent platform',
    line: 'Eleven AI agents on hardware I own, built to run unattended, with the risky moves still waiting for me.',
    figures: [
      ['11', 'agents on one framework'],
      ['1 file', 'and one line to add another'],
      ['2', 'model processes at once, by design'],
    ],
    story: [
      ['What it does', 'A self-hosted platform for running agents unattended. A new one takes one file and one registry line, and inherits scheduling, storage, live logs and error capture. The framework is open source. The agents I run on it are private.'],
      ['Staying up', 'Claude Code does the thinking, and a local model takes over behind a circuit breaker when it can’t. Inference is capped at two processes, because the version without a cap took down an 8GB machine. If the computer sleeps through a job, a sweep replays it.'],
      ['Who’s in charge', 'Everything outbound goes through one queue, and the risky kinds always need a tap from me. No setting can override that. Web pages the agents read are treated as data, never as instructions.'],
    ],
    tags: ['Node.js', 'React', 'TypeScript', 'node:sqlite', 'SSE', 'Claude + Ollama'],
    media: asset('mission-control.mp4'),
    poster: asset('mission-control.jpg'),
    url: 'https://ethan-goldstein.github.io/Autonomous-OS/',
    repoUrl: 'https://github.com/ethan-goldstein/Autonomous-OS',
  },
  {
    slug: 'wifi-sensing-lab',
    glyph: 'signal',
    name: 'WIFI SENSING',
    title: 'Seeing motion in Wi-Fi signal strength',
    kind: 'Signal processing',
    line: 'Can an ordinary router tell that someone walked across the room? Yes, barely, and here’s the proof.',
    figures: [
      ['p = 0.017', 'on a permutation test'],
      ['0.676', 'median AUC, against 0.503 by chance'],
      ['0.6 Hz', 'how often a home router really updates'],
    ],
    story: [
      ['The question', 'Viral demos claim to see a skeleton through a wall using Wi-Fi. I wanted to know what a normal home router can do. It can’t do that, because the data you’d need is thrown away inside the chip. It can tell that someone crossed the room.'],
      ['The wrong band', 'Published work looks for a walking rhythm near 2 Hz. A home router only updates about 0.6 times a second, so that rhythm can’t be seen at all. I moved to the slower swell a body makes as it blocks the signal, and that one can be measured.'],
      ['Proving it', 'A walk timed off a wall clock, ten links, and a permutation test that slides fake walks over the quiet stretches. The real one beat chance at p = 0.017. My first version of that test looked even better, which is how I knew it was broken.'],
      ['Keeping it private', 'The half that reads my home never leaves my machine. The public demo contains no network code, and a scan blocks any push that adds some.'],
    ],
    tags: ['Signal processing', 'React', 'NumPy', 'FFT', 'Privacy engineering'],
    media: asset('wifi-sensing.mp4'),
    url: 'https://ethan-goldstein.github.io/wifi-sensing-lab/',
    repoUrl: 'https://github.com/ethan-goldstein/wifi-sensing-lab',
  },
  {
    slug: 'line-predictor',
    glyph: 'football',
    name: 'LINE PREDICTOR',
    title: 'College football against the closing line',
    kind: 'Sports modeling',
    line: 'A college football model built on 2.5 million plays. It doesn’t beat the market, and the app says so.',
    figures: [
      ['2.5M', 'plays in the pipeline'],
      ['8,325', 'games in the backtest'],
      ['72', 'features per game'],
    ],
    story: [
      ['What it does', 'It models spreads, totals and player props on free data, compares the number to what books and prediction markets are offering, and grades every logged pick on the result and on closing line value. It never places a bet.'],
      ['The honest part', 'A walk-forward backtest over 8,325 games says the model doesn’t beat the closing line. Going from 44 features to 72 didn’t change that. The app’s own Track page says it plainly.'],
      ['Where it’s useful', 'Probabilities that don’t overclaim, shopping for the best number, and catching prediction market prices that drift from the consensus after fees.'],
    ],
    tags: ['Python', 'FastAPI', 'scikit-learn', 'DuckDB', 'Next.js'],
    media: asset('line-predictor.jpg'),
    private: 'Private, self-hosted',
  },
  {
    slug: 'abroad',
    glyph: 'globe',
    name: 'ABROAD',
    title: 'A semester on a 3D globe',
    kind: '3D travel map',
    line: 'My semester in Florence as a globe you can fly around: 18 weekend trips, 8 countries, each stop with its own story.',
    figures: [
      ['18', 'weekend trips'],
      ['8', 'countries'],
      ['109', 'days'],
    ],
    story: [
      ['What it does', 'Every weekend of the semester is pinned to a photoreal globe. Scroll, and the camera flies low over the terrain from one stop to the next.'],
      ['The flight path', 'Each leg is worked out on the sphere, so it curves the way a real flight does instead of cutting straight across a flat map.'],
    ],
    tags: ['React', 'Three.js', 'GSAP', 'Vite'],
    media: asset('abroad-globe.jpg'),
    url: 'https://ethan-goldstein.github.io/abroad/',
  },
  {
    slug: 'blacktop',
    glyph: 'basketball',
    name: 'BLACKTOP',
    title: 'Streetball in Unreal Engine 5',
    kind: 'Basketball game',
    line: 'A 3v3 and full-court streetball game in Unreal Engine 5, with the gameplay, the AI and the rules in C++.',
    figures: [
      ['3.3 ms', 'on the game thread'],
      ['24', 'automated tests'],
      ['12', 'original players'],
    ],
    story: [
      ['What it does', 'Half-court 3v3 and full-court games across four venues, with timed shots, steals, blocks, and a six-brain team AI I checked by letting it play a full game against itself.'],
      ['The wrong diagnosis', 'The game looked slow at 37 ms a frame. The culprit was the editor, which was being timed along with it. Measured on its own, the game thread takes 3.3 ms.'],
      ['The strangest bug', 'Edits kept vanishing. Git LFS had marked the files read-only, so every save failed without a word. The court lines I kept fixing had been right all along. They just never reached the disk.'],
    ],
    tags: ['C++', 'Unreal Engine 5', 'Gameplay AI', 'Automation testing'],
    media: asset('blacktop.jpg'),
    private: 'Private, runs locally in Unreal',
  },
]

/* ------------------------------ EXPERIENCE ------------------------------ */
// Newest first. Dates match the resume.
export const experience = [
  {
    org: 'SafeRides',
    glyph: 'car',
    role: 'Software Engineer',
    period: 'Aug 2026 to Present',
    place: 'Remote',
    lead: 'SafeRides, by Coetzee Tech, is a rideshare platform for college campuses. I work across all four of its production codebases.',
    points: [
      'Rider app, driver app, backend services and admin panel, shipped through merged pull requests.',
      'Found and fixed a hosting setup that was publishing the admin panel’s source code.',
      'Removed deploy scripts that could push to production with nothing in the way.',
      'Matched the backend’s CI to the Node version it runs in production, and cleared dead code from all four.',
    ],
  },
  {
    org: 'Independent',
    glyph: 'terminal',
    role: 'AI and Workflow Automation Engineer',
    period: '2025 to Present',
    place: 'Remote',
    lead: 'I design, build and run my own systems.',
    points: [
      'Run Autonomous OS, an 11-agent platform on hardware I own. A new agent is one file and one registry line.',
      'Built its model dispatcher: Claude Code first, a local model behind a circuit breaker, and a hard cap of two processes after the version without one took down an 8GB machine.',
      'Send every outbound action through one queue where the risky kinds always wait for a person.',
    ],
    link: ['See the projects', '/projects'],
  },
  {
    org: 'GovCIO',
    glyph: 'shield',
    role: 'Data Processor',
    period: 'Jun 2026 to Aug 2026',
    place: 'Tysons Corner, VA',
    lead: 'Veteran and Enterprise Technology Sector, serving the Department of Veterans Affairs.',
    points: [
      'Processed and validated confidential Veteran records under the VA HTMS contract.',
      'Ran high-volume IRS document scanning, indexing and quality control in secured environments.',
      'Worked under a Public Trust clearance (U.S. Treasury, IRS), extended to VA systems by reciprocity.',
    ],
  },
  {
    org: 'Oxford Government Consulting',
    glyph: 'scan',
    short: 'Oxford', // the list on the left; the full name shows on the right
    role: 'Data Entry Operator',
    period: 'May 2025 to Aug 2025',
    place: 'Tysons Corner, VA',
    lead: 'Supported the IRS digitalization program in partnership with GovCIO.',
    points: [
      'Worked on a pipeline that processes 2 million document images a day.',
      'Flagged inefficiencies in the processing software for upgrade.',
    ],
  },
  {
    org: 'The Baseball Zone',
    glyph: 'baseball',
    short: 'Baseball Zone',
    role: 'Manager',
    period: '2021 to 2024',
    place: 'Gaithersburg, MD',
    lead: 'A baseball training facility with its own ball-tracking simulator.',
    points: [
      'Maintained the HitTrax ball-tracking system, hardware and software, so it was ready for lessons and rentals.',
      'Ran scheduling, the front desk and the daily finances.',
    ],
  },
]

export const education = [
  {
    org: 'University of South Carolina',
    glyph: 'cap',
    short: 'South Carolina',
    role: 'B.S. Computer Information Systems',
    period: 'Expected May 2027',
    place: 'Columbia, SC',
    lead: 'Minor in Business Information Management. GPA 3.57, President’s List in Fall 2025.',
    points: [
      'Spring 2027: Software Engineering, Computer Networks, Database Design, Statistical Methods II, Capstone II.',
      'Spring 2026: a semester at Florence University of the Arts in Italy.',
      'Historian on the Theta Chi executive board.',
    ],
  },
  {
    org: 'Thomas S. Wootton High School',
    glyph: 'book',
    short: 'Wootton High',
    role: 'High School Diploma',
    period: '2019 to 2023',
    place: 'Rockville, MD',
    lead: 'National Honor Society and varsity baseball captain.',
    points: [],
  },
]

/* ------------------------------- CONTACT -------------------------------- */
export const contact = {
  headline: 'Say hello.',
  text: 'Hiring, building something, or found a bug in my math? Email is the fastest way to reach me.',
}
