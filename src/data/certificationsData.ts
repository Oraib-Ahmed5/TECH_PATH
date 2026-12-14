export type CertPricingModel =
  | 'Free Course + Free Certificate'
  | 'Free Course + Paid Certificate'
  | 'Free Audit + Paid Certificate'
  | 'Paid Course + Certificate';

export interface CertificationOpportunity {
  id: string;
  name: string;
  provider: string;
  field: string;
  relatedSlugs: string[];
  description: { en: string; ar: string };
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  duration?: string;
  pricingModel: CertPricingModel;
  url: string;
  verified: boolean;
}

export const certificationsList: CertificationOpportunity[] = [
  {
    id: 'cert-fcc-rwd',
    name: 'Responsive Web Design Certification',
    provider: 'freeCodeCamp',
    field: 'Web Development',
    relatedSlugs: ['web-development', 'full-stack-development'],
    description: {
      en: 'Learn HTML5, CSS3, Flexbox, and CSS Grid by building 5 responsive web projects.',
      ar: 'تعلّم HTML5 و CSS3 و Flexbox و CSS Grid عبر بناء 5 مشاريع ويب متجاوبة.',
    },
    difficulty: 'Beginner',
    duration: '~300 hours',
    pricingModel: 'Free Course + Free Certificate',
    url: 'https://www.freecodecamp.org/learn/2022/responsive-web-design/',
    verified: true,
  },
  {
    id: 'cert-cisco-cyber',
    name: 'Introduction to Cybersecurity',
    provider: 'Cisco Networking Academy',
    field: 'Cybersecurity',
    relatedSlugs: ['cybersecurity', 'networking'],
    description: {
      en: 'Explore cyber threats, network defense, and career paths with a free Cisco digital badge.',
      ar: 'استكشف التهديدات السيبرانية والدفاع عن الشبكات مع شارة رقمية مجانية من سيسكو.',
    },
    difficulty: 'Beginner',
    duration: '~6 hours',
    pricingModel: 'Free Course + Free Certificate',
    url: 'https://www.netacad.com/courses/introduction-to-cybersecurity',
    verified: true,
  },
  {
    id: 'cert-cisco-iot',
    name: 'Introduction to IoT',
    provider: 'Cisco Networking Academy',
    field: 'Internet of Things (IoT)',
    relatedSlugs: ['iot', 'networking'],
    description: {
      en: 'Learn how IoT connects sensors, networks, and cloud analytics with a free digital badge.',
      ar: 'تعلّم كيف يربط إنترنت الأشياء الحساسات والشبكات والسحابة مع شارة مجانية.',
    },
    difficulty: 'Beginner',
    duration: '~20 hours',
    pricingModel: 'Free Course + Free Certificate',
    url: 'https://www.netacad.com/courses/introduction-to-iot',
    verified: true,
  },
  {
    id: 'cert-kaggle-python',
    name: 'Python & Intro to Machine Learning',
    provider: 'Kaggle Learn',
    field: 'Artificial Intelligence',
    relatedSlugs: ['ai-development', 'ai-models'],
    description: {
      en: 'Hands-on micro-courses covering Python, Pandas, and Machine Learning with free certificates.',
      ar: 'دورات عملية مكثفة في Python و Pandas وتعلّم الآلة مع شهادات مجانية.',
    },
    difficulty: 'Beginner',
    duration: '~5 hours',
    pricingModel: 'Free Course + Free Certificate',
    url: 'https://www.kaggle.com/learn',
    verified: true,
  },
  {
    id: 'cert-ibm-skillsbuild',
    name: 'Cybersecurity & AI Fundamentals',
    provider: 'IBM SkillsBuild',
    field: 'Cybersecurity',
    relatedSlugs: ['cybersecurity', 'ai-development'],
    description: {
      en: 'Free industry-recognized digital credentials and learning paths for students.',
      ar: 'مسارات تعليمية وشهادات رقمية مجانية معترف بها من IBM للطلاب.',
    },
    difficulty: 'Beginner',
    pricingModel: 'Free Course + Free Certificate',
    url: 'https://skillsbuild.org/',
    verified: true,
  },
  {
    id: 'cert-freecodecamp-vibe',
    name: 'Vibe Coding & AI Automation (freeCodeCamp)',
    provider: 'freeCodeCamp',
    field: 'Vibe Coding',
    relatedSlugs: ['vibe-coding', 'ai-development'],
    description: {
      en: 'Learn Vibe Coding and workflow automation with n8n from freeCodeCamp’s free tutorials.',
      ar: 'تعلّم البرمجة بالذكاء الاصطناعي (Vibe Coding) وأتمتة n8n من شروحات freeCodeCamp المجانية.',
    },
    difficulty: 'Beginner',
    pricingModel: 'Free Course + Free Certificate',
    url: 'https://www.freecodecamp.org/news/',
    verified: true,
  },
  {
    id: 'book-pro-git',
    name: 'Book: Pro Git (Official Free Edition)',
    provider: 'Git / Apress (Free Book)',
    field: 'Git & GitHub',
    relatedSlugs: ['git-github', 'software-engineering'],
    description: {
      en: 'The official, comprehensive, free book covering Git internals, branching, and workflows.',
      ar: 'الكتاب الرسمي المجاني الشامل لتعلّم Git والفروع وتدفقات العمل الاحترافية.',
    },
    difficulty: 'Beginner',
    pricingModel: 'Free Course + Free Certificate',
    url: 'https://git-scm.com/book/en/v2',
    verified: true,
  },
  {
    id: 'book-eloquent-js',
    name: 'Book: Eloquent JavaScript (4th Edition)',
    provider: 'Marijn Haverbeke (Free Book)',
    field: 'Web Development',
    relatedSlugs: ['web-development', 'full-stack-development'],
    description: {
      en: 'A modern, trusted introduction to JavaScript, programming, and the web browser.',
      ar: 'كتاب موثوق ومجاني لتعلّم JavaScript والبرمجة الحديثة وتطوير الويب.',
    },
    difficulty: 'Beginner',
    pricingModel: 'Free Course + Free Certificate',
    url: 'https://eloquentjavascript.net/',
    verified: true,
  },
  {
    id: 'book-automate-python',
    name: 'Book: Automate the Boring Stuff with Python',
    provider: 'Al Sweigart (Free Book)',
    field: 'Artificial Intelligence',
    relatedSlugs: ['ai-development', 'software-engineering'],
    description: {
      en: 'Practical, beginner-friendly Python programming book for real-world automation.',
      ar: 'كتاب عملي مجاني وموثوق لتعلّم بايثون وأتمتة المهام اليومية.',
    },
    difficulty: 'Beginner',
    pricingModel: 'Free Course + Free Certificate',
    url: 'https://automatetheboringstuff.com/',
    verified: true,
  },
  {
    id: 'cert-aws-skill',
    name: 'AWS Cloud Practitioner Essentials',
    provider: 'AWS Skill Builder',
    field: 'Cloud Computing',
    relatedSlugs: ['full-stack-development', 'networking'],
    description: {
      en: 'Free foundational AWS cloud training; official AWS certification exam requires a fee.',
      ar: 'تدريب أساسي مجاني على سحابة AWS؛ اختبار الشهادة الرسمي يتطلب رسوماً.',
    },
    difficulty: 'Beginner',
    duration: '~6 hours',
    pricingModel: 'Free Course + Paid Certificate',
    url: 'https://explore.skillbuilder.aws/',
    verified: true,
  },
  {
    id: 'cert-google-cloud',
    name: 'Google Cloud Skills Boost',
    provider: 'Google Cloud',
    field: 'Cloud Computing',
    relatedSlugs: ['ai-development', 'ai-models', 'full-stack-development'],
    description: {
      en: 'Generative AI and Cloud learning paths with skill badges.',
      ar: 'مسارات تعلم الذكاء الاصطناعي التوليدي والسحابة مع شارات مهارات.',
    },
    difficulty: 'Intermediate',
    pricingModel: 'Free Course + Paid Certificate',
    url: 'https://www.cloudskillsboost.google/',
    verified: true,
  },
  {
    id: 'cert-oracle-uni',
    name: 'Oracle University – SQL & Java Explorer',
    provider: 'Oracle University',
    field: 'Database Management & SQL',
    relatedSlugs: ['databases', 'software-engineering'],
    description: {
      en: 'Free Explorer learning paths and badges for Oracle SQL and Java.',
      ar: 'مسارات تعلم مجانية وشارات من Oracle لقواعد البيانات SQL ولغة Java.',
    },
    difficulty: 'Beginner',
    pricingModel: 'Free Course + Free Certificate',
    url: 'https://education.oracle.com/',
    verified: true,
  },
  {
    id: 'cert-coursera-google-ux',
    name: 'Google UX Design Professional Certificate',
    provider: 'Coursera',
    field: 'UI/UX Design',
    relatedSlugs: ['ui-ux'],
    description: {
      en: 'Industry-recognized UX design program. Free to audit; certificate requires subscription or financial aid.',
      ar: 'برنامج احترافي في تصميم تجربة المستخدم. المشاهدة مجانية والشهادة باشتراك أو دعم مالي.',
    },
    difficulty: 'Beginner',
    pricingModel: 'Free Audit + Paid Certificate',
    url: 'https://www.coursera.org/professional-certificates/google-ux-design',
    verified: true,
  },
  {
    id: 'cert-nvidia-dli',
    name: 'Getting Started with Deep Learning',
    provider: 'NVIDIA Deep Learning Institute',
    field: 'Artificial Intelligence',
    relatedSlugs: ['ai-development', 'ai-models'],
    description: {
      en: 'Hands-on GPU-accelerated deep learning training with NVIDIA DLI.',
      ar: 'تدريب عملي على التعلم العميق المسرّع ببطاقات الرسوميات من NVIDIA.',
    },
    difficulty: 'Intermediate',
    pricingModel: 'Paid Course + Certificate',
    url: 'https://www.nvidia.com/en-us/training/',
    verified: true,
  },
  {
    id: 'cert-opencv',
    name: 'OpenCV Free Bootcamp',
    provider: 'OpenCV University',
    field: 'Artificial Intelligence',
    relatedSlugs: ['ai-development'],
    description: {
      en: 'Free introductory computer vision bootcamp with OpenCV.',
      ar: 'معسكر تدريبي مجاني للمبتدئين في الرؤية الحاسوبية باستخدام OpenCV.',
    },
    difficulty: 'Beginner',
    pricingModel: 'Free Course + Free Certificate',
    url: 'https://opencv.org/university/free-opencv-course/',
    verified: true,
  },
];

export function getCertificationsBySlug(slug: string): CertificationOpportunity[] {
  return certificationsList.filter((c) => c.relatedSlugs.includes(slug));
}
