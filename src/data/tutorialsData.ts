export interface FieldTutorial {
  id: string;
  slug: string;
  title: { en: string; ar: string };
  duration: string;
  level: 'Beginner' | 'Intermediate';
  youtubeId: string;
  description: { en: string; ar: string };
}

export const fieldTutorials: FieldTutorial[] = [
  {
    id: 'tut-iot-1',
    slug: 'iot',
    title: { en: 'Arduino & IoT Course for Beginners', ar: 'دورة Arduino وإنترنت الأشياء للمبتدئين' },
    duration: '1:15:00',
    level: 'Beginner',
    youtubeId: 'zJ-LqeX_fLU',
    description: { en: 'Learn circuits, sensors, and microcontroller programming from scratch.', ar: 'تعلّم الدوائر الكهربائية والحساسات وبرمجة المتحكمات من الصفر.' },
  },
  {
    id: 'tut-cyber-1',
    slug: 'cybersecurity',
    title: { en: 'Cybersecurity Full Course for Beginners', ar: 'دورة الأمن السيبراني للمبتدئين' },
    duration: '1:30:00',
    level: 'Beginner',
    youtubeId: 'U_P23SqJaDc',
    description: { en: 'Understand network security, threats, ethical hacking basics, and defense.', ar: 'افهم أمن الشبكات والتهديدات وأساسيات الاختبار الأخلاقي والحماية.' },
  },
  {
    id: 'tut-uiux-1',
    slug: 'ui-ux',
    title: { en: 'Figma UI/UX Design Tutorial', ar: 'دورة تصميم واجهات UI/UX بـ Figma' },
    duration: '45:00',
    level: 'Beginner',
    youtubeId: 'FTFaQWZBqQ8',
    description: { en: 'Design wireframes, components, and interactive prototypes in Figma.', ar: 'صمّم النماذج الأولية والمكونات التفاعلية باستخدام Figma.' },
  },
  {
    id: 'tut-web-1',
    slug: 'web-development',
    title: { en: 'HTML & CSS Full Course for Beginners', ar: 'دورة HTML و CSS كاملة للمبتدئين' },
    duration: '2:00:00',
    level: 'Beginner',
    youtubeId: 'G3e-cpL7ofc',
    description: { en: 'Build modern, responsive websites from scratch with HTML5 and CSS3.', ar: 'بناء مواقع ويب حديثة ومتجاوبة من الصفر باستخدام HTML5 و CSS3.' },
  },
  {
    id: 'tut-mobile-1',
    slug: 'mobile-development',
    title: { en: 'Flutter Course for Beginners – Build iOS & Android Apps', ar: 'دورة Flutter للمبتدئين لبناء تطبيقات الجوال' },
    duration: '2:10:00',
    level: 'Beginner',
    youtubeId: 'VPvVD8t02U8',
    description: { en: 'Build cross-platform mobile applications with Flutter and Dart.', ar: 'بناء تطبيقات جوال تعمل على iOS و Android باستخدام Flutter.' },
  },
  {
    id: 'tut-game-1',
    slug: 'game-development',
    title: { en: 'Unity Game Development Crash Course', ar: 'دورة تطوير الألعاب باستخدام Unity' },
    duration: '1:20:00',
    level: 'Beginner',
    youtubeId: 'XtQMytORBmM',
    description: { en: 'Create your first 2D/3D game in Unity with C# scripting.', ar: 'أنشئ لعبتك الأولى باستخدام محرك Unity ولغة C#.' },
  },
  {
    id: 'tut-net-1',
    slug: 'networking',
    title: { en: 'Computer Networking Full Course', ar: 'دورة شبكات الحاسوب الكاملة' },
    duration: '1:45:00',
    level: 'Beginner',
    youtubeId: 'qiQR5rTSshw',
    description: { en: 'Master TCP/IP, DNS, routing, switching, and OSI layers.', ar: 'أتقن بروتوكولات TCP/IP و DNS والتوجيه وطبقات الشبكة.' },
  },
  {
    id: 'tut-db-1',
    slug: 'databases',
    title: { en: 'SQL Tutorial – Full Database Course', ar: 'دورة SQL وقواعد البيانات كاملة' },
    duration: '4:20:00',
    level: 'Beginner',
    youtubeId: 'HXV3zeQKqGY',
    description: { en: 'Learn relational database design, SELECT queries, JOINs, and aggregation.', ar: 'تعلّم تصميم قواعد البيانات العلائقية واستعلامات SELECT و JOIN.' },
  },
  {
    id: 'tut-se-1',
    slug: 'software-engineering',
    title: { en: 'Software Design Patterns & Clean Architecture', ar: 'أنماط تصميم البرمجيات والمعمارية النظيفة' },
    duration: '55:00',
    level: 'Intermediate',
    youtubeId: 'tv-_1er1mWI',
    description: { en: 'Learn how to structure scalable, maintainable software systems.', ar: 'تعلّم كيفية هيكلة أنظمة برمجية قابلة للتوسع والصيانة.' },
  },
  {
    id: 'tut-ai-1',
    slug: 'ai-development',
    title: { en: 'Machine Learning & AI for Beginners', ar: 'تعلّم الآلة والذكاء الاصطناعي للمبتدئين' },
    duration: '1:30:00',
    level: 'Beginner',
    youtubeId: 'i_LwzRVP7bg',
    description: { en: 'Understand supervised learning, neural networks, and Python ML.', ar: 'افهم التعلم الموجه والشبكات العصبية وتطبيقات بايثون.' },
  },
  {
    id: 'tut-vc-1',
    slug: 'vibe-coding',
    title: { en: 'Building Apps with AI Coding Assistants', ar: 'بناء التطبيقات باستخدام مساعدي البرمجة بالذكاء الاصطناعي' },
    duration: '35:00',
    level: 'Beginner',
    youtubeId: 'yk9lXJwB9GM',
    description: { en: 'Learn prompt-driven development, reviewing AI code, and rapid prototyping.', ar: 'تعلّم التطوير الموجه بالأوامر ومراجعة الشيفرة المولدة.' },
  },
  {
    id: 'tut-git-1',
    slug: 'git-github',
    title: { en: 'Git and GitHub for Beginners – Crash Course', ar: 'دورة Git و GitHub للمبتدئين' },
    duration: '1:08:00',
    level: 'Beginner',
    youtubeId: 'RGOj5yH7evk',
    description: { en: 'Master commits, branches, pull requests, and collaborating on GitHub.', ar: 'أتقن الحفظ والفروع وطلبات السحب والتعاون عبر GitHub.' },
  },
  {
    id: 'tut-aim-1',
    slug: 'ai-models',
    title: { en: 'Intro to Large Language Models (LLMs)', ar: 'مقدمة في النماذج اللغوية الكبيرة (LLMs)' },
    duration: '59:00',
    level: 'Beginner',
    youtubeId: 'zjkBMFhNj_g',
    description: { en: 'A clear, visual explanation of how modern AI models work.', ar: 'شرح بصري واضح لكيفية عمل نماذج الذكاء الاصطناعي الحديثة.' },
  },
  {
    id: 'tut-fs-1',
    slug: 'full-stack-development',
    title: { en: 'Full-Stack Web Development Course', ar: 'دورة تطوير الويب المتكامل Full-Stack' },
    duration: '2:30:00',
    level: 'Intermediate',
    youtubeId: 'nu_pCVPKzTk',
    description: { en: 'Connect frontend UIs, REST APIs, and databases into complete apps.', ar: 'اربط الواجهات الأمامية بالـ APIs وقواعد البيانات لبناء تطبيقات متكاملة.' },
  },
  {
    id: 'tut-fw-1',
    slug: 'frameworks',
    title: { en: 'React JS Full Course for Beginners', ar: 'دورة إطار العمل React JS للمبتدئين' },
    duration: '1:50:00',
    level: 'Beginner',
    youtubeId: 'bMknfKXIFA8',
    description: { en: 'Build interactive component-based web apps using React.', ar: 'بناء تطبيقات ويب تفاعلية قائمة على المكونات باستخدام React.' },
  },
];

export function getTutorialsBySlug(slug: string): FieldTutorial[] {
  return fieldTutorials.filter((t) => t.slug === slug);
}
