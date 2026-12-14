export interface CodingGame {
  id: string;
  name: string;
  category:
    | 'Programming & Coding'
    | 'Python'
    | 'JavaScript'
    | 'HTML & CSS'
    | 'Cybersecurity'
    | 'Networking'
    | 'Artificial Intelligence'
    | 'Computer Science'
    | 'SQL & Databases'
    | 'Algorithm & Problem Solving';
  relatedSlugs: string[];
  description: { en: string; ar: string };
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  skills: string[];
  pricing: 'Free' | 'Freemium' | 'Free Trial / Paid';
  url: string;
  embeddable: boolean;
  verified: boolean;
}

export const codingGames: CodingGame[] = [
  {
    id: 'game-flexbox-froggy',
    name: 'Flexbox Froggy',
    category: 'HTML & CSS',
    relatedSlugs: ['web-development', 'full-stack-development', 'ui-ux'],
    description: {
      en: 'A fun 24-level game where you help Froggy and friends reach lilypads by writing real CSS Flexbox code.',
      ar: 'لعبة من 24 مستوى تساعد فيها الضفدع على الوصول لأوراق الزنبق عبر كتابة كود CSS Flexbox حقيقي.',
    },
    difficulty: 'Beginner',
    skills: ['CSS Flexbox', 'Alignment', 'Responsive Layout'],
    pricing: 'Free',
    url: 'https://flexboxfroggy.com/',
    embeddable: true,
    verified: true,
  },
  {
    id: 'game-grid-garden',
    name: 'Grid Garden',
    category: 'HTML & CSS',
    relatedSlugs: ['web-development', 'full-stack-development', 'ui-ux'],
    description: {
      en: 'Water your carrot garden by writing CSS Grid properties across 28 interactive levels.',
      ar: 'اسقِ حديقة الجزر الخاصة بك عبر كتابة خصائص CSS Grid في 28 مستوى تفاعلياً.',
    },
    difficulty: 'Beginner',
    skills: ['CSS Grid', '2D Layouts', 'Grid Tracks'],
    pricing: 'Free',
    url: 'https://cssgridgarden.com/',
    embeddable: true,
    verified: true,
  },
  {
    id: 'game-sql-murder',
    name: 'SQL Murder Mystery',
    category: 'SQL & Databases',
    relatedSlugs: ['databases', 'full-stack-development'],
    description: {
      en: 'Solve a detective mystery by querying a real SQLite database using SELECT, JOIN, and WHERE clauses.',
      ar: 'حل لغز جريمة غامض عبر كتابة استعلامات SQL حقيقية على قاعدة بيانات SQLite.',
    },
    difficulty: 'Beginner',
    skills: ['SQL Queries', 'JOINs', 'Data Filtering'],
    pricing: 'Free',
    url: 'https://mystery.knightlab.com/',
    embeddable: false,
    verified: true,
  },
  {
    id: 'game-codecombat',
    name: 'CodeCombat',
    category: 'Python',
    relatedSlugs: ['software-engineering', 'game-development', 'ai-development'],
    description: {
      en: 'Learn Python and JavaScript by controlling a hero through dungeons, battles, and puzzles.',
      ar: 'تعلّم Python و JavaScript عبر تحريك بطل داخل متاهات ومعارك وألغاز برمجية.',
    },
    difficulty: 'Beginner',
    skills: ['Python', 'JavaScript', 'Loops & Conditionals'],
    pricing: 'Freemium',
    url: 'https://codecombat.com/',
    embeddable: false,
    verified: true,
  },
  {
    id: 'game-checkio',
    name: 'CheckiO',
    category: 'Python',
    relatedSlugs: ['software-engineering', 'ai-development'],
    description: {
      en: 'Coding games for beginners and advanced programmers where you solve missions in Python or TypeScript.',
      ar: 'ألعاب برمجية للمبتدئين والمحترفين لحل مهمات برمجية بلغة Python أو TypeScript.',
    },
    difficulty: 'Intermediate',
    skills: ['Python', 'TypeScript', 'Clean Code'],
    pricing: 'Freemium',
    url: 'https://checkio.org/',
    embeddable: false,
    verified: true,
  },
  {
    id: 'game-codingame',
    name: 'CodinGame',
    category: 'Algorithm & Problem Solving',
    relatedSlugs: ['software-engineering', 'game-development', 'frameworks'],
    description: {
      en: 'Solve algorithmic puzzles and compete in multiplayer bot programming in 25+ languages.',
      ar: 'حل ألغاز الخوارزميات وتنافس في برمجة البوتات بأكثر من 25 لغة برمجة.',
    },
    difficulty: 'Intermediate',
    skills: ['Algorithms', 'Data Structures', '25+ Languages'],
    pricing: 'Free',
    url: 'https://www.codingame.com/',
    embeddable: false,
    verified: true,
  },
  {
    id: 'game-overthewire',
    name: 'OverTheWire Wargames',
    category: 'Cybersecurity',
    relatedSlugs: ['cybersecurity', 'networking'],
    description: {
      en: 'Classic Linux and cybersecurity wargames (Bandit, Natas) teaching terminal, SSH, and security concepts.',
      ar: 'تحديات أمن سيبراني ولينكس شهيرة (مثل Bandit و Natas) لتعليم سطر الأوامر والحماية.',
    },
    difficulty: 'Intermediate',
    skills: ['Linux CLI', 'SSH', 'Web Security'],
    pricing: 'Free',
    url: 'https://overthewire.org/wargames/',
    embeddable: false,
    verified: true,
  },
  {
    id: 'game-cyberstart',
    name: 'CyberStart',
    category: 'Cybersecurity',
    relatedSlugs: ['cybersecurity'],
    description: {
      en: 'Gamified cybersecurity challenges covering forensics, cryptography, web exploitation, and Linux.',
      ar: 'تحديات أمن سيبراني تفاعلية تغطي التحقيق الرقمي والتشفير وأمن الويب.',
    },
    difficulty: 'Beginner',
    skills: ['Cryptography', 'Forensics', 'Web Exploitation'],
    pricing: 'Freemium',
    url: 'https://www.cyberstart.com/',
    embeddable: false,
    verified: true,
  },
  {
    id: 'game-packet-tracer',
    name: 'Cisco Packet Tracer',
    category: 'Networking',
    relatedSlugs: ['networking', 'iot'],
    description: {
      en: 'Interactive network simulation tool from Cisco Networking Academy for building and testing virtual networks.',
      ar: 'محاكي شبكات تفاعلي من أكاديمية سيسكو لبناء واختبار الشبكات الافتراضية.',
    },
    difficulty: 'Intermediate',
    skills: ['Routing & Switching', 'TCP/IP', 'IoT Simulation'],
    pricing: 'Free',
    url: 'https://www.netacad.com/cisco-packet-tracer',
    embeddable: false,
    verified: true,
  },
  {
    id: 'game-tf-playground',
    name: 'TensorFlow Playground',
    category: 'Artificial Intelligence',
    relatedSlugs: ['ai-development', 'ai-models'],
    description: {
      en: 'Interactive neural network sandbox in your browser—tweak layers, neurons, and activation functions live.',
      ar: 'بيئة تفاعلية للشبكات العصبية في المتصفح لتجربة الطبقات والخلايا العصبية مباشرة.',
    },
    difficulty: 'Beginner',
    skills: ['Neural Networks', 'Activation Functions', 'ML Intuition'],
    pricing: 'Free',
    url: 'https://playground.tensorflow.org/',
    embeddable: true,
    verified: true,
  },
  {
    id: 'game-scratch',
    name: 'Scratch',
    category: 'Computer Science',
    relatedSlugs: ['game-development', 'software-engineering'],
    description: {
      en: 'MIT’s visual block-based programming platform for creating interactive stories, games, and animations.',
      ar: 'منصة MIT للبرمجة بالبلوكات لصناعة الألعاب والقصص التفاعلية والرسوم المتحركة.',
    },
    difficulty: 'Beginner',
    skills: ['Block Coding', 'Logic', 'Game Loops'],
    pricing: 'Free',
    url: 'https://scratch.mit.edu/',
    embeddable: false,
    verified: true,
  },
  {
    id: 'game-elevator-saga',
    name: 'Elevator Saga',
    category: 'JavaScript',
    relatedSlugs: ['web-development', 'full-stack-development', 'software-engineering'],
    description: {
      en: 'Write JavaScript functions to control elevators efficiently and transport passengers in real time.',
      ar: 'اكتب دوال JavaScript للتحكم في المصاعد ونقل الركاب بأعلى كفاءة ممكنة.',
    },
    difficulty: 'Intermediate',
    skills: ['JavaScript', 'Event Handling', 'Optimization'],
    pricing: 'Free',
    url: 'https://play.elevatorsaga.com/',
    embeddable: false,
    verified: true,
  },
  {
    id: 'game-learn-git-branching',
    name: 'Learn Git Branching',
    category: 'Programming & Coding',
    relatedSlugs: ['git-github', 'software-engineering'],
    description: {
      en: 'The most visual and interactive way to learn Git branching, merging, and rebasing through step-by-step levels.',
      ar: 'أشهر لعبة تفاعلية مرئية لتعلّم فروع Git والدمج وإعادة البناء خطوة بخطوة.',
    },
    difficulty: 'Beginner',
    skills: ['Git Branching', 'Merge & Rebase', 'Version Control'],
    pricing: 'Free',
    url: 'https://learngitbranching.js.org/',
    embeddable: true,
    verified: true,
  },
  {
    id: 'game-gandalf-ai',
    name: 'Gandalf AI Prompt Challenge',
    category: 'Artificial Intelligence',
    relatedSlugs: ['vibe-coding', 'ai-models', 'cybersecurity'],
    description: {
      en: 'Test your prompt engineering skills by tricking an AI guardian into revealing secret passwords across 8 levels.',
      ar: 'اختبر مهاراتك في هندسة الأوامر عبر إقناع حارس الذكاء الاصطناعي بكشف كلمات السر في 8 مستويات.',
    },
    difficulty: 'Beginner',
    skills: ['Prompt Engineering', 'AI Safety', 'LLM Behavior'],
    pricing: 'Free',
    url: 'https://gandalf.lakera.ai/',
    embeddable: false,
    verified: true,
  },
  {
    id: 'game-mit-app-inventor',
    name: 'MIT App Inventor',
    category: 'Programming & Coding',
    relatedSlugs: ['mobile-development'],
    description: {
      en: 'Build real Android & iOS mobile apps and games using visual Scratch-style blocks in your browser.',
      ar: 'اصنع تطبيقات وألعاب جوال حقيقية لنظامي Android و iOS باستخدام البلوكات المرئية.',
    },
    difficulty: 'Beginner',
    skills: ['Mobile Logic', 'UI Blocks', 'App Prototyping'],
    pricing: 'Free',
    url: 'https://appinventor.mit.edu/',
    embeddable: false,
    verified: true,
  },
];

export function getGamesBySlug(slug: string): CodingGame[] {
  return codingGames.filter((g) => g.relatedSlugs.includes(slug));
}
