// One object per project. Only list facts the repository supports.
//
//   name     project name
//   summary  one or two factual sentences
//   tech     technologies the repo really uses
//   repo     GitHub URL
//   live     (optional) working demo URL
//   image    (optional) { src, alt, width, height } - file in assets/images/projects/
//   visual   (optional) built-in illustration: 'calculator' | 'endpoints' | 'schema'
//   size     'wide' for a full-width row, 'half' to sit beside another project
export const projects = [
  {
    name: 'Compose Calculator',
    summary:
      'An Android calculator written in Kotlin with Jetpack Compose. It takes two separate number fields, scales its round keys to any screen, and guards against division by zero and incomplete input.',
    tech: ['Kotlin', 'Jetpack Compose', 'Android', 'Material 3'],
    repo: 'https://github.com/ayushverma7774/Compose-Calculator',
    visual: 'calculator',
    size: 'wide',
  },
  {
    name: 'Student Records API',
    summary:
      'A Spring Boot REST API that creates, reads, updates and deletes student records in MySQL, validates scores, and returns a merit list. Built for my Java mid-semester practical.',
    tech: ['Java 21', 'Spring Boot', 'Spring Data JPA', 'Spring AOP', 'MySQL', 'Maven'],
    repo: 'https://github.com/ayushverma7774/Java-MSE-Practical',
    visual: 'endpoints',
    size: 'half',
  },
  {
    name: 'Hostel Management System',
    summary:
      'A DBMS mini project: a six-table Oracle SQL schema for hostels, rooms, wardens, students and fee payments, with keys, check constraints, sample data and join queries.',
    tech: ['Oracle SQL'],
    repo: 'https://github.com/ayushverma7774/Hostel-Management-system',
    visual: 'schema',
    size: 'half',
  },
  {
    name: 'My 2025 portfolio',
    summary:
      'The site this one replaces: a single page in plain HTML and CSS.',
    tech: ['HTML', 'CSS'],
    // The old site lives on in its own branch now that this one uses the repo
    repo: 'https://github.com/ayushverma7774/Portfolio/tree/2025-version',
    image: {
      src: './assets/images/projects/portfolio-2025.webp',
      alt: 'Screenshot of my earlier portfolio, with an orange banner reading “Hello, I’m Ayush Verma”',
      width: 1200,
      height: 750,
    },
    size: 'wide',
  },
];
