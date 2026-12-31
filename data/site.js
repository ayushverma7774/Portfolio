// Everything personal lives here. Edit, save, and the page updates.
export const site = {
  name: 'Ayush Verma',
  // Set this to the real address before deploying (no trailing slash).
  // It fills the canonical URL, social preview, sitemap.xml and robots.txt.
  url: 'https://ayushverma7774.github.io/Portfolio',
  // Shown publicly in the contact section. Leave empty for the "to be added" placeholder.
  email: 'ayush.verma7774@gmail.com',
  links: {
    github: 'https://github.com/ayushverma7774',
    linkedin: 'https://www.linkedin.com/in/ayush-verma-16233b39a',
    leetcode: 'https://leetcode.com/u/the_ayush_verma_077/',
    geeksforgeeks: 'https://www.geeksforgeeks.org/profile/theayushverma77?from=edit&tab=overview',
  },
};

// Questions in the hero. The first answer shows when the page opens.
export const answers = [
  ['Who are you?', 'I’m Ayush Verma, a second-year Computer Science undergraduate at KIET, Ghaziabad. I build Android apps, practise data structures and algorithms in C++, and am keen on Gen AI and machine learning.'],
  ['What do you build?', 'Android apps in Kotlin with Jetpack Compose, REST APIs in Java with Spring Boot, and databases in MySQL and Oracle. Compose Calculator is further down this page, and you can try it.'],
  ['What have you won?', '1st Runner-Up at Developer Night 2.0, an inter-college hackathon, and 2nd Runner-Up at Build for Bharat 2026, a national-level hackathon.'],
  ['What’s next?', 'Going deeper into Gen AI and machine learning, strengthening my problem solving in C++, and bringing AI into the mobile apps I build.'],
];

export const achievements = [
  { place: '1st', event: 'Developer Night 2.0', level: 'Inter-college hackathon' },
  { place: '2nd', event: 'Build for Bharat 2026', level: 'National-level hackathon' },
];

// Badges shown on coding profiles (no solved counts or ranks).
export const badges = [{ name: '50 Days Badge 2026', from: 'LeetCode' }];

// From the Licenses & certifications section on LinkedIn.
export const certifications = [
  { name: 'AWS Certified Cloud Practitioner', from: 'Amazon Web Services' },
  { name: 'Introduction to Entity Relationship and ER Modeling', from: 'Infosys Springboard', date: 'October 2026' },
  { name: 'Introduction to Data Science', from: 'Infosys Springboard', date: 'August 2025' },
  { name: 'Swift and SwiftUI', from: 'KIET Group of Institutions', date: 'Certificate of participation' },
  { name: 'Introduction to C++', from: 'Sololearn' },
  { name: 'C Programming', from: 'Sololearn' },
];

export const experience = [
  { role: 'Member', at: 'Technocrats', when: 'October 2026 to present', text: 'Android development and Android Jetpack' },
];

export const languages = [
  ['Hindi', 'Native or bilingual proficiency'],
  ['English', 'Limited working proficiency'],
  ['German', 'Elementary proficiency'],
];

// Interests stated on Ayush's LinkedIn, GitHub and GeeksforGeeks profiles.
export const interests = [
  { name: 'Mobile app development', text: 'I build Android apps in Kotlin with Jetpack Compose, and work on Android development as a member of Technocrats. I’ve also taken part in Swift and SwiftUI training at KIET.' },
  { name: 'Gen AI and machine learning', text: 'I’m an AI/ML enthusiast. I use generative AI tools, have completed an introduction to data science, and want to bring machine learning into the apps I build.' },
  { name: 'Data structures and algorithms', text: 'I’m working on mastering DSA with C++, through regular practice on LeetCode.' },
];

export const education = [
  ['Degree', 'Bachelor of Technology (B.Tech)'],
  ['Branch', 'Computer Science'],
  ['Institution', 'KIET Group of Institutions, Ghaziabad'],
  ['University', 'Dr. A.P.J. Abdul Kalam Technical University (AKTU), Lucknow'],
  ['Current year', '2nd year'],
  ['Duration', 'August 2025 to August 2029 (expected)'],
];

export const focus = [
  'Building practical software projects',
  'Improving my problem-solving ability',
  'Taking part in hackathons and collaborative development',
  'Strengthening my Computer Science foundations',
];

export const profiles = [
  { key: 'github', name: 'GitHub', text: 'Source code for my projects and coursework' },
  { key: 'leetcode', name: 'LeetCode', text: 'Regular problem-solving practice, mainly in C++' },
  { key: 'geeksforgeeks', name: 'GeeksforGeeks', text: 'My DSA and Computer Science learning profile' },
];
