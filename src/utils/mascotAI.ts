import { specializations } from '../data/specializations';
import type { Specialization } from '../types/techpath';
import type { MascotMood } from '../components/MascotRobot';

export interface MascotReply {
  text: string;
  mood: MascotMood;
  actionLink?: string;
  actionLabel?: string;
  suggestions?: string[];
}

interface ExtraTopic {
  keywords: string[];
  title: string;
  overview: string;
  examples: string;
  careers: string;
  skills: string;
  roadmap: string;
  relatedSlug?: string;
}

const extraTopics: ExtraTopic[] = [
  {
    keywords: ['cloud', 'aws', 'azure', 'gcp', 'devops', 'serverless'],
    title: 'Cloud Computing',
    overview:
      'Cloud Computing delivers servers, storage, databases, networking, and AI services over the internet on demand—so teams can scale globally without buying physical hardware.',
    examples: 'Netflix streaming on AWS, Google Drive storage, and serverless APIs.',
    careers: 'Cloud Architect, DevOps Engineer, Site Reliability Engineer (SRE).',
    skills: 'Linux, Docker, Kubernetes, AWS/Azure/GCP, CI/CD, and networking basics.',
    roadmap: 'Start with Linux & networking → learn Docker → deploy apps on AWS/Azure or Netlify/Vercel.',
    relatedSlug: 'full-stack-development',
  },
  {
    keywords: ['data science', 'data analyst', 'analytics', 'pandas', 'statistics', 'machine learning'],
    title: 'Data Science',
    overview:
      'Data Science combines statistics, programming, and domain knowledge to extract actionable insights and predictions from raw data.',
    examples: 'Customer churn prediction, fraud detection, and recommendation engines.',
    careers: 'Data Scientist, Data Analyst, Business Intelligence (BI) Engineer.',
    skills: 'Python, SQL, Pandas, NumPy, data visualization, and probability/statistics.',
    roadmap: 'Learn Python & SQL → master data cleaning & visualization → build predictive ML models.',
    relatedSlug: 'ai-development',
  },
  {
    keywords: ['programming language', 'languages', 'python', 'javascript', 'typescript', 'java', 'c++', 'which language'],
    title: 'Programming Languages',
    overview:
      'Programming languages are how we instruct computers. Choosing the right one depends on your goal: Python for AI/data, TypeScript/JavaScript for web, C++/C# for games, and Swift/Kotlin for mobile.',
    examples: 'Python (AI & automation), TypeScript (Web & Full-Stack), SQL (Databases), C++ (IoT & Games).',
    careers: 'Software Engineer, Web Developer, AI Engineer, Embedded Systems Developer.',
    skills: 'Variables, control flow, data structures, algorithms, and debugging.',
    roadmap: 'Pick one beginner-friendly language (Python or JavaScript) → build 3 small projects → learn Git.',
    relatedSlug: 'software-engineering',
  },
];

const slugAliases: Record<string, string[]> = {
  'ai-development': ['artificial intelligence', 'ai development', 'machine learning', 'ai'],
  'ai-models': ['ai models', 'llm', 'large language model', 'rag', 'transformers', 'gpt', 'gemini'],
  'cybersecurity': ['cybersecurity', 'security', 'hacking', 'pentest', 'ethical hacking', 'owasp'],
  'web-development': ['web development', 'web dev', 'frontend', 'html', 'css', 'javascript'],
  'full-stack-development': ['full stack', 'full-stack', 'fullstack', 'backend'],
  'mobile-development': ['mobile', 'android', 'ios', 'flutter', 'react native', 'app development'],
  'databases': ['sql', 'database', 'databases', 'postgres', 'mysql', 'mongodb'],
  'networking': ['network', 'networking', 'tcp', 'ip', 'dns', 'routing', 'cisco'],
  'iot': ['iot', 'internet of things', 'arduino', 'esp32', 'embedded', 'sensors'],
  'ui-ux': ['ui/ux', 'ui ux', 'design', 'figma', 'user experience', 'user interface'],
  'game-development': ['game', 'games', 'unity', 'unreal', 'godot', 'game dev'],
  'software-engineering': ['software engineering', 'architecture', 'testing', 'system design'],
  'vibe-coding': ['vibe coding', 'prompt', 'cursor', 'copilot', 'ai coding'],
  'git-github': ['git', 'github', 'version control', 'pull request', 'commit'],
  'frameworks': ['framework', 'frameworks', 'react', 'next.js', 'django', 'spring'],
};

function findSpecialization(query: string): Specialization | undefined {
  const q = query.toLowerCase();
  for (const [slug, aliases] of Object.entries(slugAliases)) {
    if (aliases.some((alias) => q.includes(alias))) {
      return specializations.find((s) => s.slug === slug);
    }
  }
  return specializations.find(
    (s) =>
      q.includes(s.name.en.toLowerCase()) ||
      s.keySkills.en.some((k) => q.includes(k.toLowerCase()))
  );
}

export function generateMascotReply(rawQuery: string, currentPath: string): MascotReply {
  const q = rawQuery.trim().toLowerCase();

  if (!q) {
    return {
      text: 'Welcome to TECH PATH! Ask me about any IT field, career path, or what to learn next!',
      mood: 'welcome',
      suggestions: ['What is AI?', 'Best field for beginners?', 'Show learning paths'],
    };
  }

  // Greetings
  if (/^(hi|hello|hey|salam|greetings|good morning|good evening)\b/.test(q)) {
    return {
      text: 'Welcome to TECH PATH! 👋 I can explain any tech field, suggest career paths, or guide you around the site. What are you curious about today?',
      mood: 'welcome',
      suggestions: ['Explain Cybersecurity', 'What is Vibe Coding?', 'Recommend a career'],
    };
  }

  // Help / site navigation
  if (q.includes('quiz') || q.includes('which field') || q.includes('recommend') || q.includes('beginner')) {
    return {
      text: 'Not sure which IT field fits you best? Try our interactive Career Quiz! In 2 minutes it matches your interests with the right specialization and learning roadmap.',
      mood: 'pointing',
      actionLink: '/quiz',
      actionLabel: 'Take the Career Quiz',
      suggestions: ['Compare fields', 'Explain Web Development', 'What is AI Models?'],
    };
  }

  if (q.includes('compare')) {
    return {
      text: 'You can compare any two IT fields side by side—skills, careers, tools, and roadmaps—on our Compare page.',
      mood: 'pointing',
      actionLink: '/compare',
      actionLabel: 'Open Compare Tool',
      suggestions: ['Web vs Mobile', 'Explain Full-Stack', 'Take the Quiz'],
    };
  }

  if (q.includes('dictionary') || q.includes('glossary') || q.includes('term')) {
    return {
      text: 'Looking for tech definitions? Our Tech Dictionary explains key terms in simple language.',
      mood: 'pointing',
      actionLink: '/dictionary',
      actionLabel: 'Open Tech Dictionary',
      suggestions: ['What is IoT?', 'What is Git & GitHub?'],
    };
  }

  // Check if user is asking about a specific specialization in the site
  const spec = findSpecialization(q);
  if (spec) {
    const isCareer = q.includes('career') || q.includes('job') || q.includes('role') || q.includes('salary');
    const isSkills = q.includes('skill') || q.includes('tool') || q.includes('language') || q.includes('learn');
    const isRoadmap = q.includes('roadmap') || q.includes('path') || q.includes('start') || q.includes('how to');
    const isExample = q.includes('example') || q.includes('application') || q.includes('use');

    const alreadyOnPage = currentPath === `/${spec.slug}`;
    const linkProps = alreadyOnPage
      ? {}
      : {
          actionLink: `/${spec.slug}`,
          actionLabel: `Explore ${spec.name.en}`,
        };

    if (isCareer) {
      const roles = spec.careers.map((c) => c.title.en).join(', ');
      return {
        text: `In ${spec.name.en}, popular career roles include: ${roles}. ${spec.careers[0]?.description.en ?? ''}`,
        mood: 'excited',
        ...linkProps,
        suggestions: [`Skills for ${spec.name.en}`, `Roadmap for ${spec.name.en}`],
      };
    }

    if (isRoadmap) {
      const stages = spec.roadmap
        .map((r) => `${r.stage}: ${r.title.en}`)
        .join(' → ');
      return {
        text: `Here is a quick learning roadmap for ${spec.name.en}: ${stages}. Start with ${spec.roadmap[0]?.topics.en[0] ?? 'the fundamentals'}.`,
        mood: 'pointing',
        ...linkProps,
        suggestions: [`Careers in ${spec.name.en}`, `Tools for ${spec.name.en}`],
      };
    }

    if (isSkills) {
      const skills = spec.keySkills.en.join(', ');
      const tools = spec.frameworksAndTools.map((t) => t.name).join(', ');
      return {
        text: `Key skills for ${spec.name.en} include: ${skills}. Popular tools: ${tools}.`,
        mood: 'talking',
        ...linkProps,
        suggestions: [`Roadmap for ${spec.name.en}`, `Careers in ${spec.name.en}`],
      };
    }

    if (isExample) {
      const apps = spec.introduction.applications.en.slice(0, 2).join('; ');
      return {
        text: `Real-world applications of ${spec.name.en} include: ${apps}.`,
        mood: 'excited',
        ...linkProps,
        suggestions: [`Skills for ${spec.name.en}`, `Careers in ${spec.name.en}`],
      };
    }

    return {
      text: `${spec.name.en}: ${spec.introduction.overview.en} Key skills: ${spec.keySkills.en.slice(0, 4).join(', ')}.`,
      mood: 'talking',
      ...linkProps,
      suggestions: [
        `Careers in ${spec.name.en}`,
        `Roadmap for ${spec.name.en}`,
        `Skills for ${spec.name.en}`,
      ],
    };
  }

  // Check extra topics (Cloud Computing, Data Science, Programming Languages)
  const extra = extraTopics.find((t) => t.keywords.some((k) => q.includes(k)));
  if (extra) {
    let text = `${extra.title}: ${extra.overview}`;
    if (q.includes('career') || q.includes('job')) {
      text = `Careers in ${extra.title}: ${extra.careers}`;
    } else if (q.includes('skill') || q.includes('tool')) {
      text = `Key skills for ${extra.title}: ${extra.skills}`;
    } else if (q.includes('roadmap') || q.includes('learn') || q.includes('start')) {
      text = `${extra.title} roadmap: ${extra.roadmap}`;
    } else if (q.includes('example')) {
      text = `Examples of ${extra.title}: ${extra.examples}`;
    }

    return {
      text,
      mood: 'talking',
      actionLink: extra.relatedSlug ? `/${extra.relatedSlug}` : undefined,
      actionLabel: extra.relatedSlug ? 'Explore Related Field' : undefined,
      suggestions: [`Careers in ${extra.title}`, `Skills for ${extra.title}`],
    };
  }

  // Fallback helpful response
  return {
    text: "Great question! I can help you explore all 15+ IT fields on TECH PATH—including AI, Cybersecurity, Web & Full-Stack Development, Mobile Apps, Cloud, Data Science, IoT, and UI/UX. Which field would you like to learn about?",
    mood: 'thinking',
    suggestions: ['Explain AI Models', 'What is Cybersecurity?', 'Best field for beginners?'],
  };
}
