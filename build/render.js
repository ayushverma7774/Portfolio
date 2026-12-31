// Turns the data files into HTML. Runs at build time, so the published page is plain HTML.
import { readFileSync } from 'node:fs';
import { site, answers, achievements, badges, certifications, experience, languages, interests, education, focus, profiles } from '../data/site.js';
import { projects } from '../data/projects.js';
import { skills } from '../data/skills.js';
import { visuals } from './visuals.js';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const ext = 'target="_blank" rel="noopener noreferrer"';
const newTab = '<span class="sr-only"> (opens in a new tab)</span>';

const icon = (name) =>
  readFileSync(new URL(`../assets/icons/${name}.svg`, import.meta.url), 'utf8')
    .replace(/<title>.*?<\/title>/, '')
    .replace('<svg role="img"', '<svg class="icon" aria-hidden="true"');

const picture = ({ src, alt, width, height }) =>
  `<div class="visual visual-image"><img src="${esc(src)}" alt="${esc(alt)}" width="${width}" height="${height}" loading="lazy" decoding="async"></div>`;

const project = (p) => `
<article class="project project-${p.size}" data-reveal>
  ${p.image ? picture(p.image) : (visuals[p.visual]?.() ?? '')}
  <div class="project-text">
    <h3>${esc(p.name)}</h3>
    <p>${esc(p.summary)}</p>
    ${p.tech.length ? `<ul class="tech" aria-label="Technologies">${p.tech.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}
    <p class="project-links">
      <a class="link" href="${esc(p.repo)}" ${ext}>View code<span class="sr-only"> for ${esc(p.name)}</span>${newTab}</a>
      ${p.live ? `<a class="link" href="${esc(p.live)}" ${ext}>Visit site<span class="sr-only">: ${esc(p.name)}</span>${newTab}</a>` : ''}
    </p>
  </div>
</article>`;

const ribbon = `<svg class="ribbon" viewBox="0 0 80 120" aria-hidden="true"><path class="tail" d="M22 58 10 114l17-9 11 13 6-52z"/><path class="tail tail-2" d="M58 58l12 56-17-9-11 13-6-52z"/><circle cx="40" cy="40" r="36"/><circle class="inner" cx="40" cy="40" r="25"/><path class="star" d="m40 24 4.7 10.2 11.1 1.2-8.3 7.5 2.4 11L40 48.300l-9.900 5.600 2.400-11-8.300-7.500 11.100-1.200z"/></svg>`;

const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  url: `${site.url}/`,
  image: `${site.url}/social-preview.jpg`,
  description: 'B.Tech Computer Science undergraduate at KIET Group of Institutions, Ghaziabad.',
  affiliation: { '@type': 'CollegeOrUniversity', name: 'KIET Group of Institutions, Ghaziabad' },
  address: { '@type': 'PostalAddress', addressLocality: 'Ghaziabad', addressRegion: 'Uttar Pradesh', addressCountry: 'IN' },
  award: achievements.map((a) => `${a.place} Runner-Up, ${a.event}`),
  sameAs: Object.values(site.links),
};

const slots = {
  url: () => esc(site.url),
  person: () => JSON.stringify(person).replace(/</g, '\\u003c'),
  github: () => esc(site.links.github),
  linkedin: () => esc(site.links.linkedin),
  githubIcon: () => icon('github'),
  linkedinIcon: () => icon('linkedin'),
  year: () => new Date().getFullYear(),
  // Every answer is laid out invisibly so the block never changes height
  answers: () => `<div class="answer lede"><p class="answer-text">${esc(answers[0][1])}</p>${answers.map(([, a]) => `<span class="sizer" aria-hidden="true">${esc(a)}</span>`).join('')}</div>
          <p class="sr-only answer-spoken" aria-live="polite"></p>
          <div class="questions" role="group" aria-label="Ask about me">${answers.map(([q, a], i) => `<button type="button" aria-pressed="${i === 0}" data-answer="${esc(a)}">${esc(q)}</button>`).join('')}</div>`,
  honours: () => achievements.map((a) => `<li><b>${a.place} Runner-Up</b> ${esc(a.event)}</li>`).join(''),
  achievements: () =>
    achievements
      .map((a) => `<article class="award" data-reveal>${ribbon}<h3>${esc(a.event)}</h3><p class="place"><span>${a.place}</span> Runner-Up</p><p class="level">${esc(a.level)}</p></article>`)
      .join(''),
  badges: () => badges.map((b) => `<li><b>${esc(b.name)}</b> ${esc(b.from)}</li>`).join(''),
  certifications: () => certifications.map((c) => `<li><h3>${esc(c.name)}</h3><p>${esc(c.from)}</p>${c.date ? `<p>${esc(c.date)}</p>` : ''}</li>`).join(''),
  experience: () => experience.map((e) => `<div class="role-entry"><p><b>${esc(e.role)}, ${esc(e.at)}</b></p><p>${esc(e.text)}</p><p>${esc(e.when)}</p></div>`).join(''),
  languages: () => languages.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join(''),
  interests: () => interests.map((i) => `<li><h3>${esc(i.name)}</h3><p>${esc(i.text)}</p></li>`).join(''),
  education: () => education.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join(''),
  focus: () => focus.map((f) => `<li>${esc(f)}</li>`).join(''),
  projects: () => projects.map(project).join(''),
  skills: () =>
    skills
      .map((s) => `<div class="skill-row"><h3>${esc(s.group)}</h3><ul>${s.items.map(([n, w]) => `<li><b>${esc(n)}</b><span>${esc(w)}</span></li>`).join('')}</ul></div>`)
      .join(''),
  profiles: () =>
    profiles
      .map((p) => `<li><a href="${esc(site.links[p.key])}" ${ext}>${icon(p.key)}<b>${p.name}</b><span>${esc(p.text)}</span><em>View profile</em>${newTab}</a></li>`)
      .join(''),
  email: () =>
    site.email
      ? `<a href="mailto:${esc(site.email)}">${esc(site.email)}</a>`
      : '<span class="placeholder">Email address to be added</span>',
};

export const render = (html) =>
  html.replace(/\{\{(\w+)\}\}/g, (_, key) => {
    if (!slots[key]) throw new Error(`index.html uses an unknown slot: {{${key}}}`);
    return slots[key]();
  });
