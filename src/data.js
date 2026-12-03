// All content below comes from the live clidemy.com site (home, story and quiz pages).

export const YT_CHANNEL = 'https://www.youtube.com/@CliDemy'
export const ytThumb = (id) => `https://img.youtube.com/vi/${id}/hqdefault.jpg`

export const traits = [
  { icon: 'star', title: 'Curious', tag: 'Never stops asking', text: 'Riya always asks "Why?" and "How?" and turns big science into everyday eureka moments!', color: 'var(--sun)' },
  { icon: 'sprout', title: 'Loves Nature', tag: 'Living planet', text: 'From tiny forest fungi to giant ocean currents, every place on Earth is a wonderland to protect.', color: 'var(--leaf)' },
  { icon: 'rocket', title: 'Loves Science', tag: 'Real evidence', text: 'No scary stuff, just super-cool clean tech: sunshine power, batteries and bio-recycling.', color: 'var(--sky)' },
  { icon: 'gamepad', title: 'Learning is Fun', tag: 'Games & stories', text: 'Animated stories with Dr. Root, 30-second quizzes and quick video shorts that stick in your mind.', color: 'var(--coral)' },
  { icon: 'smile', title: 'Your Guide', tag: 'Always along', text: 'Riya is right beside you to explain every idea, step by step.', color: 'var(--grape)' },
]

export const worlds = [
  {
    id: 'microbes',
    name: 'Microbes Forest',
    series: "Nature's Superheroes",
    biome: 'Living biome',
    emoji: 'microbe',
    color: '#5BC24A',
    deep: '#2E8B3A',
    banner: '/img/microbes.jpg',
    blurb: 'Meet the tiny cleanup crew! Microbes munch leftover food, make clean biogas, clean dirty water and even help fix oil spills in the ocean.',
    playlist: 'https://youtube.com/playlist?list=PLeEEENb773fA',
    episodes: [
      { ep: 0, title: 'Meet the Cleanup Crew', id: 'ZY0RptTTSTs' },
      { ep: 1, title: 'How Do Microbes Help Manage Food Waste?', id: 'lswdWlgmhb4' },
      { ep: 2, title: 'How Do Microbes Help Manage Human and Animal Waste?', id: 'eHvN1d0aoRI' },
      { ep: 3, title: 'How Do Microbes Help Clean Industrial Wastewater?', id: 'kIE5AqADOw4' },
      { ep: 4, title: 'How Do Microbes Help Clean Toxins?', id: '_yKenFllMng' },
      { ep: 5, title: 'How Do Microbes Help Clean Up Oil Spills?', id: '5FRuXrycfSM' },
    ],
  },
  {
    id: 'solar',
    name: 'Solar City',
    series: 'Clean Energy & Grid',
    biome: 'Power biome',
    emoji: 'sun',
    color: '#FFC83D',
    deep: '#E09A00',
    banner: '/img/solar.jpg',
    blurb: 'Explore a city that runs on sunshine! Find out what is inside a solar panel, how fast solar power is growing, and rooftops vs solar farms.',
    playlist: 'https://youtube.com/playlist?list=PLcvVUWwVpFJc',
    episodes: [
      { ep: 0, title: 'Welcome to the World of Solar Power', id: 'V8lT4P-3NBM' },
      { ep: 1, title: 'How Fast is Solar Power Growing?', id: 'UWM6HbEOJCk' },
      { ep: 2, title: "Solar Panels 101: What's Inside a Solar Panel?", id: 'nqXwUDOwyuc' },
      { ep: 3, title: "Rooftop Solar vs Solar Farms: What's the Difference?", id: 'noxmkyPyX0g' },
    ],
  },
  {
    id: 'ev',
    name: 'EV Street',
    series: 'Clean Mobility & Batteries',
    biome: 'Mobility biome',
    emoji: 'car',
    color: '#4DA8FF',
    deep: '#1A6FD1',
    banner: '/img/ev.jpg',
    blurb: 'Zoom into the fast lane! Learn how electric cars are different, what makes their batteries tick, and some surprising EV facts.',
    playlist: 'https://youtube.com/playlist?list=PLR69IizBBWqw',
    episodes: [
      { ep: 0, title: 'All About EVs: Everything You Need to Know About Electric Cars', id: 'KUfd8R1_AHU' },
      { ep: 1, title: 'Electric Cars vs Normal Cars: How Are They Different?', id: 'feUTKGDW_EQ' },
      { ep: 2, title: 'EV Batteries: Lithium, Charging & Cost Explained', id: '9Uyd2uW4TI0' },
      { ep: 3, title: 'What Are the Different Types of Electric Vehicles?', id: 'eSzeb08txN0' },
      { ep: 4, title: '3 Surprising Facts About Electric Vehicles', id: 'QPrW-0R-hdo' },
    ],
  },
]

export const shorts = [
  { title: 'Meet Tom & Riya', sub: 'Making energy simple', id: 'Si46_8vGV9I', color: 'var(--sun)' },
  { title: 'Batteries are so useful', icon: 'battery', sub: 'Power in your pocket', id: 'BZBlLbwQO68', color: 'var(--sky)' },
  { title: 'Recycling or Bicycling?', icon: 'bike', sub: 'Tom & Riya', id: 'EJU-pCsqHHo', color: 'var(--leaf)' },
  { title: "Don't hurt earthworms!", icon: 'worm', sub: "Here's why", id: 'DJSCscWrUaQ', color: 'var(--coral)' },
  { title: 'What can a banana peel do?', icon: 'banana', sub: 'Riya & Roger', id: 'AETZ4aKPveI', color: 'var(--sun)' },
  { title: 'The amazing world of microbes', icon: 'microbe', sub: 'Tiny helpers', id: '0h1BF6dIbG4', color: 'var(--grape)' },
  { title: 'Whales are lovable!', icon: 'whale', sub: 'Ocean adventure', id: 'am0hwiGDWGE', color: 'var(--sky)' },
]

// Questions + fun facts taken from clidemy.com/quiz
export const quiz = [
  {
    q: 'What gives an electric car its energy?',
    o: ['Coal', 'Petrol', 'Batteries', 'Water'], a: 2,
    e: 'Rechargeable battery packs store the electricity that powers an electric car!',
    fact: 'Lithium is used to make EV batteries, so they are called Li-ion batteries.',
    act: 'Walk around your house and spot all the things that have batteries inside!',
  },
  {
    q: 'Which one is renewable energy?',
    o: ['Coal', 'Diesel', 'Solar', 'LPG'], a: 2,
    e: 'Sunlight never gets used up. The Sun keeps shining, so solar energy keeps renewing itself.',
    fact: 'The Sun sends us enough energy in ONE hour to power the whole world for a year!',
    act: 'When you are outside, feel the warmth of the sunshine on your hands.',
  },
  {
    q: 'What are the gases that warm up our planet called?',
    o: ['Hot air', 'Greenhouse gases', 'Black matter gases', 'Hydrogen and oxygen'], a: 1,
    e: 'Greenhouse gases trap heat around the Earth like a big cosy blanket, and too much makes it too warm.',
    fact: 'Carbon dioxide (CO₂) and methane are greenhouse gases.',
    act: 'Look around your home: which things use electricity or gas?',
  },
  {
    q: 'Can solar panels make electricity at night?',
    o: ['Yes', 'No', 'Yes, with batteries', 'Yes, in summer'], a: 1,
    e: 'Solar panels need sunlight, so they rest at night. Batteries can save daytime power for later!',
    fact: 'Solar panels still work on cloudy days, just a little less.',
    act: 'Spot solar panels on rooftops near you. Which way do they face?',
  },
  {
    q: 'What is a tiny packet of sunlight called?',
    o: ['Electron', 'Photon', 'Neuron', 'Neutrino'], a: 1,
    e: 'A photon is a teeny-tiny packet of light energy.',
    fact: 'Sunlight zooms 150 million km to Earth in just 8 minutes and 20 seconds!',
    act: 'Shine a torch on a mirror, a wall and paper. Those are millions of photons!',
  },
  {
    q: 'How can we save water?',
    o: ['Use less', 'Clean & reuse it', 'Watch for leaks', 'All of these!'], a: 3,
    e: 'Using less, cleaning and reusing, and watching for leaks all save water!',
    fact: 'A dripping tap can waste lots of litres of water over time.',
    act: 'Be a water detective! Check every tap at home for leaks.',
  },
]

export const animals = [
  { name: 'Lion', icon: 'lion', color: 'var(--coral)' },
  { name: 'Fox', icon: 'fox', color: 'var(--sun)' },
  { name: 'Monkey', icon: 'monkey', color: 'var(--leaf)' },
  { name: 'Elephant', icon: 'elephant', color: 'var(--sky)' },
]
