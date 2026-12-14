// Structured data shared by every page (see components/PersonSchema.astro).
// Only facts already published on this site belong here.

export const SITE_URL = 'https://www.adamspeerweb.dev/';

// Stable id so other schema (BlogPosting.author) can point at the Person.
export const PERSON_ID = `${SITE_URL}#person`;

export const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': PERSON_ID,
  name: 'Adam Speer',
  jobTitle: 'AI & Automation Engineer',
  description: 'Senior full-stack engineer specializing in AI-powered workflow automation',
  url: SITE_URL,
  sameAs: ['https://linkedin.com/in/adam-speer', 'https://github.com/speerdo'],
  worksFor: {
    '@type': 'Organization',
    name: 'Creative Bandit',
    url: 'https://creativebandit.studio',
  },
  knowsAbout: [
    'AI Integration',
    'Workflow Automation',
    'React',
    'TypeScript',
    'Node.js',
    'OpenAI',
    'Anthropic Claude',
    'Google Gemini',
  ],
};
