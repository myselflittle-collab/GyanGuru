export const art = (n) => `/art/${n}.webp`

export const FILTERS = [
  ['all', 'All courses'], ['school', 'Classes 6–12'], ['jee', 'JEE'], ['neet', 'NEET'], ['coding', 'Coding'], ['english', 'Spoken English'],
]

export const COURSES = [
  { id: 'jee', cat: 'jee', fmt: 'Live batch', dur: '11 months', title: 'JEE Main + Advanced', desc: 'Concepts, problem practice and weekly mock tests for Physics, Chemistry and Maths.', price: 24999, img: art('cover-jee') },
  { id: 'neet', cat: 'neet', fmt: 'Self-paced', dur: '12 weeks', title: 'NEET Biology Crash Course', desc: 'High-yield biology with focused revision and topic tests.', price: 6499, img: art('cover-neet') },
  { id: 'maths', cat: 'school', fmt: 'Live batch', dur: '6 months', title: 'Class 10 Maths Board Prep', desc: 'Board-style practice, worked examples and past papers.', price: 4999, img: art('cover-maths') },
  { id: 'python', cat: 'coding', fmt: 'Self-paced', dur: '8 weeks', title: 'Python for Beginners', desc: 'A practical, hands-on start to programming, with mini projects.', price: 3999, img: art('cover-python') },
  { id: 'english', cat: 'english', fmt: 'Live batch', dur: '6 weeks', title: 'Spoken English Confidence', desc: 'Small-group speaking practice for everyday and interview English.', price: 2499, img: art('cover-english') },
  { id: 'web', cat: 'coding', fmt: 'Live batch', dur: '16 weeks', title: 'Full-Stack Web Development', desc: 'HTML, CSS, React and Node, ending with your own portfolio project.', price: 19999, img: art('cover-web') },
]

// Learning-route planner: example routes only, not an academic assessment.
export const GOALS = {
  jee: { label: 'JEE', cat: 'jee', weeks: [6, 12, 10, 8], steps: ['Strengthen Maths and Physics basics', 'Core JEE topics, chapter by chapter', 'Problem-solving practice sets', 'Mock exams and review'] },
  neet: { label: 'NEET', cat: 'neet', weeks: [4, 10, 8, 6], steps: ['Revise NCERT Biology and Chemistry', 'Core NEET topics with diagrams', 'Topic tests and error log', 'Full mocks and revision'] },
  school: { label: 'School', cat: 'school', weeks: [3, 8, 6, 4], steps: ['Fill gaps from earlier classes', 'Chapter concepts with examples', 'Worksheets and past papers', 'Board-style practice tests'] },
  coding: { label: 'Coding', cat: 'coding', weeks: [2, 4, 4, 2], steps: ['Programming basics', 'Build small projects', 'Practice challenges', 'Ship a portfolio project'] },
  english: { label: 'Spoken English', cat: 'english', weeks: [1, 2, 2, 1], steps: ['Everyday vocabulary', 'Pronunciation and fluency drills', 'Group speaking practice', 'Interview-style conversations'] },
}
export const STAGES = [
  ['Foundation', art('route-foundation')], ['Concepts', art('route-concepts')], ['Practice', art('route-practice')], ['Milestone', art('route-milestone')],
]

export const MENTORS = [
  { name: 'Arjun Mehta', sub: 'Physics · JEE', line: 'Makes complex physics feel intuitive.', img: art('mentor-arjun'), bg: '#DCD6FA' },
  { name: 'Sneha Patnaik', sub: 'Biology · NEET', line: 'Connects concepts to the living world.', img: art('mentor-sneha'), bg: '#C8F0DC' },
  { name: 'Rahul Nanda', sub: 'Coding · Web development', line: 'Turns curiosity into working projects.', img: art('mentor-rahul'), bg: '#FFD9A8' },
]

export const WINS = [
  { big: '78 → 92', label: 'Example mock-test score', title: 'Making maths manageable', text: 'A Class 10 learner builds a steady practice routine.', tilt: -3 },
  { big: '1st app', label: 'Example coding milestone', title: 'From lessons to projects', text: 'A beginner ships their first working web app.', tilt: 2 },
  { big: '30 days', label: 'Example practice streak', title: 'Finding a confident voice', text: 'An English learner keeps a daily speaking habit.', tilt: -1.5 },
]

export const QUOTES = [
  { q: 'Physics stopped feeling like a collection of formulas. I started understanding why things worked.', who: 'Ananya', sub: 'Class 11, JEE preparation', img: art('face-ananya') },
  { q: 'Building my first website made coding feel real.', who: 'Aditya', sub: 'Coding', img: art('mentor-rahul') },
  { q: 'Practising in small groups helped me speak English with more confidence.', who: 'Meera', sub: 'Spoken English', img: art('mentor-sneha') },
]

export const FAQ = [
  ['Can I attend a class before enrolling?', 'Yes. Choose a free demo session to experience the teaching format and meet a mentor.'],
  ['What is the difference between live and self-paced courses?', 'Live batches meet at fixed times with a mentor. Self-paced courses let you watch lessons and practise whenever suits you.'],
  ['Can I start if I’m a complete beginner?', 'Yes. Every route starts with a foundation stage that fills gaps before moving on.'],
  ['Are study materials included?', 'Yes. Notes, practice sheets and tests are included with every course.'],
  ['How can I get help with doubts?', 'Ask in the course chat any day; mentors and teaching assistants reply with worked answers.'],
  ['How do scholarships work?', 'You check eligibility, share a short application, and if approved the fee reduction is applied before you pay. This demo does not award real scholarships.'],
]

export const rupee = (n) => '₹' + n.toLocaleString('en-IN')
