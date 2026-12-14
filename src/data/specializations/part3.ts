import type { Specialization } from '../../types/techpath';

const defaultCertGuide = {
  summary: {
    en: 'Start with free, hands-on courses and official documentation before considering paid industry exams.',
    ar: 'ابدأ بالدورات المجانية والتطبيقية والتوثيق الرسمي قبل التفكير في الشهادات المدفوعة.',
  },
  freeCertificates: {
    en: ['freeCodeCamp / University of Helsinki / Hugging Face Certificates'],
    ar: ['شهادات freeCodeCamp وجامعة هلسنكي و Hugging Face'],
  },
  digitalBadges: {
    en: ['GitHub Skills Badges', 'Microsoft Learn Badges'],
    ar: ['شارات GitHub Skills و Microsoft Learn'],
  },
  paidExams: {
    en: ['Optional vendor certifications once you have real project experience.'],
    ar: ['شهادات مهنية اختيارية بعد اكتساب خبرة عملية.'],
  },
};

const defaultProfDev = {
  github: {
    en: 'Publish clean repositories with clear READMEs, screenshots, and setup instructions.',
    ar: 'انشر مستودعات منظمة مع ملفات README واضحة ولقطات شاشة.',
  },
  linkedin: {
    en: 'Share short posts about projects you built and key lessons learned.',
    ar: 'شارك منشورات قصيرة حول المشاريع التي بنيتها وأهم الدروس.',
  },
  portfolio: {
    en: 'Showcase 2–3 deployed projects with live links and source code.',
    ar: 'اعرض 2-3 مشاريع منشورة مع روابط حية والشيفرة المصدرية.',
  },
  internshipPrep: {
    en: 'Practice explaining your architecture choices and debugging steps clearly.',
    ar: 'تدرّب على شرح قراراتك المعمارية وخطوات تصحيح الأخطاء بوضوح.',
  },
};

export const part3Specializations: Specialization[] = [
  {
    id: 'vibe-coding',
    slug: 'vibe-coding',
    iconName: 'Wand2',
    accentColor: '#A855F7',
    accentGlow: 'rgba(168, 85, 247, 0.25)',
    name: {
      en: 'Vibe Coding',
      ar: 'البرمجة بالذكاء الاصطناعي (Vibe Coding)',
    },
    shortDescription: {
      en: 'Build software by describing ideas in natural language, iterating with AI coding assistants, and reviewing generated code.',
      ar: 'بناء البرمجيات عبر وصف الأفكار بلغة طبيعية والتكرار السريع مع مساعدي البرمجة بالذكاء الاصطناعي ومراجعة الشيفرة.',
    },
    keySkills: {
      en: ['Prompt Engineering', 'AI Pair Programming', 'Rapid Prototyping', 'Code Review', 'Cursor & Copilot'],
      ar: ['هندسة الأوامر', 'البرمجة الثنائية بالذكاء الاصطناعي', 'النمذجة السريعة', 'مراجعة الشيفرة', 'Cursor و Copilot'],
    },
    relatedSlugs: ['ai-development', 'ai-models', 'web-development', 'git-github'],
    introduction: {
      overview: {
        en: 'Vibe Coding is a modern software development approach where developers and creators describe what they want to build in natural language, and AI coding agents generate, edit, and debug the code interactively.',
        ar: 'البرمجة بالذكاء الاصطناعي (Vibe Coding) هي أسلوب حديث لتطوير البرمجيات يصف فيه المطور ما يريد بناءه بلغة طبيعية، بينما تقوم وكلاء الذكاء الاصطناعي بتوليد الشيفرة وتعديلها وتصحيحها تفاعلياً.',
      },
      importance: {
        en: 'It dramatically lowers the barrier to building working prototypes, automates repetitive boilerplate, and lets engineers focus on architecture, product design, and verification.',
        ar: 'تقلل هذه الطريقة بشكل كبير من عائق بناء النماذج الأولية، وتؤتمت الشيفرة المتكررة، وتسمح للمهندسين بالتركيز على المعمارية وتصميم المنتج والتحقق.',
      },
      applications: {
        en: [
          'Launching a full-stack SaaS MVP in a single weekend using AI-assisted editors',
          'Generating automated test suites, UI components, and API integrations from plain-English specs',
          'Building internal dashboards and data scripts without manual boilerplate',
        ],
        ar: [
          'إطلاق نموذج أولي لتطبيق SaaS متكامل خلال عطلة نهاية أسبوع واحدة',
          'توليد اختبارات آلية ومكونات واجهة مستخدم وربط APIs من وصف نصي',
          'بناء لوحات تحكم داخلية وسكربتات بيانات بسرعة فائقة',
        ],
      },
    },
    careers: [
      {
        title: { en: 'AI-Assisted Product Engineer', ar: 'مهندس منتجات مدعوم بالذكاء الاصطناعي' },
        description: {
          en: 'Combines product sense with AI coding workflows to ship features rapidly from concept to production.',
          ar: 'يجمع بين فهم المنتج وتدفقات البرمجة بالذكاء الاصطناعي لإطلاق الميزات بسرعة.',
        },
      },
      {
        title: { en: 'Rapid Prototyper / Indie Builder', ar: 'مطور نماذج سريعة / مطور مستقل' },
        description: {
          en: 'Designs, validates, and launches web and mobile apps using AI agents and modern cloud tools.',
          ar: 'يصمم ويطلق تطبيقات ويب وجوال باستخدام وكلاء الذكاء الاصطناعي.',
        },
      },
      {
        title: { en: 'AI Workflow & Prompt Engineer', ar: 'مهندس تدفقات الذكاء الاصطناعي والأوامر' },
        description: {
          en: 'Creates reusable rules, prompts, and agentic pipelines that keep AI-generated codebases reliable.',
          ar: 'يصمم قواعد وأوامر وتدفقات عمل تحافظ على موثوقية الشيفرة المولدة بالذكاء الاصطناعي.',
        },
      },
    ],
    skills: [
      {
        category: { en: 'Prompting & Context Management', ar: 'صياغة الأوامر وإدارة السياق' },
        importance: 'Core',
        items: {
          en: ['Clear specification writing', 'Breaking tasks into small steps', 'Providing file & error context'],
          ar: ['كتابة مواصفات واضحة', 'تقسيم المهام لخطوات صغيرة', 'توفير سياق الملفات والأخطاء'],
        },
      },
      {
        category: { en: 'Verification & Debugging', ar: 'التحقق وتصحيح الأخطاء' },
        importance: 'Core',
        items: {
          en: ['Reading & reviewing AI-generated diffs', 'Running tests & linters', 'Spotting security or logic bugs'],
          ar: ['مراجعة التغييرات المولدة', 'تشغيل الاختبارات والمدققات', 'اكتشاف الأخطاء الأمنية والمنطقية'],
        },
      },
      {
        category: { en: 'Software Foundations', ar: 'أساسيات البرمجة' },
        importance: 'Important',
        items: {
          en: ['Git version control', 'Basic HTML/CSS/JS or Python', 'API & database concepts'],
          ar: ['التحكم بالإصدارات Git', 'أساسيات الويب أو بايثون', 'مفاهيم الـ API وقواعد البيانات'],
        },
      },
    ],
    programmingLanguages: [
      { name: 'TypeScript / JavaScript', usage: { en: 'Most popular for AI-generated web apps and full-stack prototypes.', ar: 'الأكثر شيوعاً لتطبيقات الويب المولدة بالذكاء الاصطناعي.' } },
      { name: 'Python', usage: { en: 'Ideal for automation scripts, data workflows, and AI backends.', ar: 'مثالية لسكربتات الأتمتة وتدفقات البيانات وخلفيات الذكاء الاصطناعي.' } },
      { name: 'Markdown & JSON', usage: { en: 'Used for writing structured specs, rules, and agent configurations.', ar: 'تُستخدم لكتابة المواصفات والقواعد وإعدادات الوكلاء.' } },
    ],
    frameworksAndTools: [
      { name: 'Cursor / Windsurf', category: { en: 'AI IDE', ar: 'بيئة تطوير ذكية' }, description: { en: 'Code editors with built-in AI agents that edit multiple files and run commands.', ar: 'محررات شيفرة مدمجة بوكلاء ذكاء اصطناعي لتعديل الملفات وتشغيل الأوامر.' } },
      { name: 'GitHub Copilot', category: { en: 'AI Assistant', ar: 'مساعد برمجة' }, description: { en: 'Inline code completion and chat assistant integrated into VS Code and JetBrains.', ar: 'إكمال تلقائي للشيفرة ومساعد محادثة مدمج في بيئات التطوير.' } },
      { name: 'v0 / Bolt / Lovable', category: { en: 'App Generators', ar: 'مولدات التطبيقات' }, description: { en: 'Browser-based tools that generate full UI and web apps from natural-language prompts.', ar: 'أدوات متصفح تولد واجهات وتطبيقات ويب كاملة من الأوامر النصية.' } },
    ],
    roadmap: [
      {
        stage: 'Beginner',
        title: { en: 'Natural-Language Prototyping', ar: 'النمذجة باللغة الطبيعية' },
        topics: {
          en: ['Writing clear, specific prompts', 'Generating single-page apps', 'Iterating on UI & layout'],
          ar: ['كتابة أوامر واضحة ومحددة', 'توليد صفحات ويب بسيطة', 'التعديل التكراري على الواجهة'],
        },
        resources: {
          en: ['Anthropic Prompt Engineering Guide', 'GitHub Copilot Quickstart'],
          ar: ['دليل هندسة الأوامر من Anthropic', 'دليل البدء السريع لـ GitHub Copilot'],
        },
        exercises: {
          en: ['Build a personal portfolio or quiz app using only natural-language prompts.'],
          ar: ['بناء موقع شخصي أو تطبيق اختبارات باستخدام الأوامر النصية فقط.'],
        },
        outcomes: {
          en: ['Ability to turn an idea into a working prototype in hours.'],
          ar: ['القدرة على تحويل فكرة إلى نموذج أولي يعمل خلال ساعات.'],
        },
      },
      {
        stage: 'Intermediate',
        title: { en: 'Context, Git & Verification', ar: 'السياق و Git والتحقق' },
        topics: {
          en: ['Using Git branches to checkpoint AI edits', 'Reviewing diffs carefully', 'Debugging with error logs'],
          ar: ['استخدام فروع Git لحفظ التعديلات', 'مراجعة الفروقات بعناية', 'تصحيح الأخطاء عبر السجلات'],
        },
        resources: {
          en: ['GitHub Skills', 'Cursor Rules Documentation'],
          ar: ['مهارات GitHub', 'توثيق قواعد Cursor'],
        },
        exercises: {
          en: ['Build a multi-page app with form validation and automated tests.'],
          ar: ['بناء تطبيق متعدد الصفحات مع التحقق من النماذج واختبارات آلية.'],
        },
        outcomes: {
          en: ['Confidently steering AI agents without breaking existing code.'],
          ar: ['توجيه وكلاء الذكاء الاصطناعي بثقة دون كسر الشيفرة الحالية.'],
        },
      },
      {
        stage: 'Advanced',
        title: { en: 'Production Architecture & Agents', ar: 'المعمارية الإنتاجية والوكلاء' },
        topics: {
          en: ['Writing project rules & specs', 'Security & dependency auditing', 'Deploying full-stack apps'],
          ar: ['كتابة قواعد ومواصفات المشروع', 'تدقيق الأمان والاعتماديات', 'نشر التطبيقات المتكاملة'],
        },
        resources: {
          en: ['OWASP Top 10', 'Vercel / Netlify Deployment Docs'],
          ar: ['أهم 10 مخاطر أمنية OWASP', 'توثيق النشر على Vercel و Netlify'],
        },
        exercises: {
          en: ['Ship a production web app with authentication, database, and CI checks.'],
          ar: ['إطلاق تطبيق ويب إنتاجي مع مصادقة وقاعدة بيانات وفحوصات CI.'],
        },
        outcomes: {
          en: ['Ready to build and maintain production software with AI workflows.'],
          ar: ['جاهز لبناء وصيانة برمجيات إنتاجية باستخدام تدفقات الذكاء الاصطناعي.'],
        },
      },
    ],
    courses: [
      {
        id: 'vc-1',
        title: { en: 'ChatGPT Prompt Engineering for Developers', ar: 'هندسة الأوامر للمطورين' },
        provider: 'DeepLearning.AI',
        description: {
          en: 'Short, practical course on writing effective prompts for code generation, refactoring, and debugging.',
          ar: 'دورة عملية قصيرة حول كتابة أوامر فعالة لتوليد الشيفرة وتحسينها وتصحيحها.',
        },
        level: 'Beginner',
        duration: { en: '1.5 hours', ar: '1.5 ساعة' },
        language: { en: 'English', ar: 'الإنجليزية' },
        url: 'https://www.deeplearning.ai/short-courses/chatgpt-prompt-engineering-for-developers/',
        isFree: true,
        certificateType: 'Free Learning (No Certificate)',
        certificateCondition: { en: 'Free access to all video lessons and notebooks.', ar: 'وصول مجاني لجميع الدروس.' },
      },
    ],
    certificationsGuide: defaultCertGuide,
    projects: [
      {
        level: 'Beginner',
        title: { en: 'AI-Generated Study Planner', ar: 'مخطط دراسة مولد بالذكاء الاصطناعي' },
        description: {
          en: 'Prompt an AI assistant to build a responsive weekly study tracker with local storage.',
          ar: 'توجيه مساعد ذكاء اصطناعي لبناء متتبع دراسة أسبوعي متجاوب.',
        },
        outcomes: { en: ['Prompt iteration', 'UI layout', 'LocalStorage'], ar: ['تكرار الأوامر', 'تصميم الواجهة', 'التخزين المحلي'] },
      },
      {
        level: 'Intermediate',
        title: { en: 'Full-Stack Flashcard App', ar: 'تطبيق بطاقات تعليمية متكامل' },
        description: {
          en: 'Combine AI-generated React components with a REST API and automated unit tests.',
          ar: 'دمج مكونات React المولدة بالذكاء الاصطناعي مع واجهة برمجية واختبارات.',
        },
        outcomes: { en: ['Code review', 'API integration', 'Testing'], ar: ['مراجعة الشيفرة', 'ربط API', 'الاختبار'] },
      },
    ],
    professionalDev: defaultProfDev,
    futureTrends: {
      en: ['Autonomous multi-file coding agents', 'Spec-driven development', 'Automated AI code review'],
      ar: ['وكلاء البرمجة المستقلون', 'التطوير الموجه بالمواصفات', 'مراجعة الشيفرة الآلية بالذكاء الاصطناعي'],
    },
  },
  {
    id: 'git-github',
    slug: 'git-github',
    iconName: 'GitBranch',
    accentColor: '#F97316',
    accentGlow: 'rgba(249, 115, 22, 0.25)',
    name: {
      en: 'Git & GitHub',
      ar: 'إدارة الإصدارات (Git & GitHub)',
    },
    shortDescription: {
      en: 'Track every code change, collaborate safely in teams, and automate software delivery with version control.',
      ar: 'تتبع كل تغيير في الشيفرة، وتعاون بأمان مع الفرق، وأتمت تسليم البرمجيات باستخدام أنظمة التحكم بالإصدارات.',
    },
    keySkills: {
      en: ['Version Control', 'Branching & Merging', 'Pull Requests', 'GitHub Actions', 'Open Source'],
      ar: ['التحكم بالإصدارات', 'الفروع والدمج', 'طلبات السحب', 'GitHub Actions', 'المصادر المفتوحة'],
    },
    relatedSlugs: ['software-engineering', 'full-stack-development', 'web-development'],
    introduction: {
      overview: {
        en: 'Git is a distributed version control system that records changes to files over time, while GitHub is a cloud platform for hosting Git repositories, reviewing code, and collaborating on projects.',
        ar: 'Git هو نظام موزع للتحكم بالإصدارات يسجل التغييرات على الملفات عبر الزمن، بينما GitHub هو منصة سحابية لاستضافة مستودعات Git ومراجعة الشيفرة والتعاون في المشاريع.',
      },
      importance: {
        en: 'Every modern software team relies on Git and GitHub to prevent lost work, resolve conflicts, review code quality, and deploy applications automatically.',
        ar: 'تعتمد كل فرق البرمجة الحديثة على Git و GitHub لمنع فقدان العمل وحل التعارضات ومراجعة جودة الشيفرة ونشر التطبيقات تلقائياً.',
      },
      applications: {
        en: [
          'Multiple developers working on separate features simultaneously using branches',
          'Reviewing and approving code changes via Pull Requests before merging to main',
          'Running automated tests and deployments on every push with GitHub Actions',
        ],
        ar: [
          'عمل عدة مطورين على ميزات مختلفة في نفس الوقت باستخدام الفروع',
          'مراجعة واعتماد التغييرات عبر طلبات السحب (Pull Requests) قبل الدمج',
          'تشغيل الاختبارات والنشر التلقائي عند كل رفع عبر GitHub Actions',
        ],
      },
    },
    careers: [
      {
        title: { en: 'Software Developer (All Tracks)', ar: 'مطور برمجيات (جميع المسارات)' },
        description: {
          en: 'Git is a mandatory daily skill for frontend, backend, mobile, and AI engineers.',
          ar: 'يُعد Git مهارة يومية إلزامية لمطوري الويب والجوال والذكاء الاصطناعي.',
        },
      },
      {
        title: { en: 'DevOps / CI-CD Engineer', ar: 'مهندس DevOps و CI/CD' },
        description: {
          en: 'Builds automated testing, security scanning, and deployment pipelines using GitHub Actions.',
          ar: 'يبني خطوط اختبار وفحص أمني ونشر تلقائي باستخدام GitHub Actions.',
        },
      },
      {
        title: { en: 'Open-Source Maintainer', ar: 'مشرف مشاريع مفتوحة المصدر' },
        description: {
          en: 'Manages community issues, pull requests, and releases for public software libraries.',
          ar: 'يدير المساهمات وطلبات السحب والإصدارات للمكتبات البرمجية المفتوحة.',
        },
      },
    ],
    skills: [
      {
        category: { en: 'Core Git Commands', ar: 'أوامر Git الأساسية' },
        importance: 'Core',
        items: {
          en: ['init, clone, status, add, commit', 'branch, checkout / switch, merge', 'log, diff, restore, reset'],
          ar: ['init, clone, status, add, commit', 'branch, switch, merge', 'log, diff, restore, reset'],
        },
      },
      {
        category: { en: 'Team Collaboration', ar: 'التعاون الجماعي' },
        importance: 'Core',
        items: {
          en: ['Forking & Pull Requests', 'Resolving merge conflicts', 'Code review etiquette'],
          ar: ['النسخ وطلبات السحب', 'حل تعارضات الدمج', 'آداب مراجعة الشيفرة'],
        },
      },
      {
        category: { en: 'Automation & Workflows', ar: 'الأتمتة وسير العمل' },
        importance: 'Important',
        items: {
          en: ['GitHub Actions CI/CD', 'Branch protection rules', 'Semantic versioning & releases'],
          ar: ['أتمتة GitHub Actions', 'قواعد حماية الفروع', 'إدارة الإصدارات'],
        },
      },
    ],
    programmingLanguages: [
      { name: 'Git CLI', usage: { en: 'Standard command-line interface for all version control operations.', ar: 'واجهة سطر الأوامر القياسية لجميع عمليات التحكم بالإصدارات.' } },
      { name: 'YAML', usage: { en: 'Used to define GitHub Actions workflows for CI/CD automation.', ar: 'تُستخدم لكتابة ملفات أتمتة GitHub Actions.' } },
      { name: 'Markdown', usage: { en: 'Used for README files, Pull Request descriptions, and documentation.', ar: 'تُستخدم لملفات README وتوثيق المشاريع.' } },
    ],
    frameworksAndTools: [
      { name: 'Git', category: { en: 'VCS', ar: 'نظام تحكم بالإصدارات' }, description: { en: 'The industry-standard distributed version control system.', ar: 'النظام القياسي العالمي للتحكم بالإصدارات.' } },
      { name: 'GitHub', category: { en: 'Platform', ar: 'منصة سحابية' }, description: { en: 'Cloud hosting for Git repositories, Pull Requests, Issues, and Actions.', ar: 'منصة لاستضافة المستودعات وطلبات السحب والأتمتة.' } },
      { name: 'GitHub Desktop / VS Code Git', category: { en: 'GUI', ar: 'واجهة رسومية' }, description: { en: 'Visual tools for staging, committing, and resolving merge conflicts.', ar: 'أدوات مرئية لإدارة التعديلات وحل التعارضات.' } },
    ],
    roadmap: [
      {
        stage: 'Beginner',
        title: { en: 'Local Commits & Repositories', ar: 'الحفظ المحلي والمستودعات' },
        topics: {
          en: ['Installing Git & configuring identity', 'Staging & committing changes', 'Pushing to GitHub'],
          ar: ['تثبيت Git وإعداد الهوية', 'تجهيز وحفظ التعديلات', 'الرفع إلى GitHub'],
        },
        resources: {
          en: ['GitHub Skills: Introduction to GitHub', 'Pro Git Book (Chapters 1–2)'],
          ar: ['مهارات GitHub: مقدمة في GitHub', 'كتاب Pro Git'],
        },
        exercises: {
          en: ['Create a repository, make 5 commits, and push a README.md file.'],
          ar: ['إنشاء مستودع وعمل 5 commits ورفع ملف README.md.'],
        },
        outcomes: {
          en: ['Never lose code again and track project history cleanly.'],
          ar: ['عدم فقدان الشيفرة وتتبع تاريخ المشروع بوضوح.'],
        },
      },
      {
        stage: 'Intermediate',
        title: { en: 'Branching & Pull Requests', ar: 'الفروع وطلبات السحب' },
        topics: {
          en: ['Creating feature branches', 'Opening & reviewing Pull Requests', 'Resolving merge conflicts'],
          ar: ['إنشاء فروع للميزات', 'فتح ومراجعة طلبات السحب', 'حل تعارضات الدمج'],
        },
        resources: {
          en: ['Learn Git Branching (Interactive)', 'GitHub Flow Guide'],
          ar: ['موقع Learn Git Branching التفاعلي', 'دليل GitHub Flow'],
        },
        exercises: {
          en: ['Fork a classmate’s repo, make a change on a new branch, and open a Pull Request.'],
          ar: ['عمل Fork لمستودع زميل، وتعديله في فرع جديد، وفتح طلب سحب.'],
        },
        outcomes: {
          en: ['Ready to collaborate in any software engineering team.'],
          ar: ['جاهز للتعاون ضمن أي فريق هندسة برمجيات.'],
        },
      },
      {
        stage: 'Advanced',
        title: { en: 'Rebasing & GitHub Actions', ar: 'إعادة البناء والأتمتة' },
        topics: {
          en: ['Interactive rebase & cherry-pick', 'GitHub Actions CI/CD', 'Tagging & releases'],
          ar: ['استخدام rebase و cherry-pick', 'أتمتة GitHub Actions', 'إدارة الإصدارات'],
        },
        resources: {
          en: ['GitHub Actions Documentation'],
          ar: ['توثيق GitHub Actions الرسمي'],
        },
        exercises: {
          en: ['Set up a GitHub Action that runs tests automatically on every Pull Request.'],
          ar: ['إعداد GitHub Action لتشغيل الاختبارات تلقائياً عند كل طلب سحب.'],
        },
        outcomes: {
          en: ['Mastery of professional Git workflows and automated delivery.'],
          ar: ['إتقان تدفقات Git الاحترافية والتسليم التلقائي.'],
        },
      },
    ],
    courses: [
      {
        id: 'git-1',
        title: { en: 'Introduction to GitHub', ar: 'مقدمة في GitHub' },
        provider: 'GitHub Skills',
        description: {
          en: 'Interactive, hands-on course teaching branches, commits, pull requests, and merges.',
          ar: 'دورة تفاعلية عملية تعلم الفروع والحفظ وطلبات السحب والدمج.',
        },
        level: 'Beginner',
        duration: { en: '1 hour', ar: 'ساعة واحدة' },
        language: { en: 'English', ar: 'الإنجليزية' },
        url: 'https://skills.github.com/',
        isFree: true,
        certificateType: 'Free Learning (No Certificate)',
        certificateCondition: { en: '100% free interactive repositories on GitHub.', ar: 'مستودعات تفاعلية مجانية بالكامل.' },
      },
    ],
    certificationsGuide: defaultCertGuide,
    projects: [
      {
        level: 'Beginner',
        title: { en: 'Personal Portfolio on GitHub Pages', ar: 'موقع شخصي على GitHub Pages' },
        description: {
          en: 'Host a static website for free using Git commits and GitHub Pages.',
          ar: 'استضافة موقع ثابت مجاناً باستخدام Git و GitHub Pages.',
        },
        outcomes: { en: ['Git workflow', 'GitHub Pages', 'README'], ar: ['تدفق Git', 'GitHub Pages', 'توثيق README'] },
      },
      {
        level: 'Intermediate',
        title: { en: 'Automated CI Pipeline', ar: 'خط اختبار تلقائي CI' },
        description: {
          en: 'Configure GitHub Actions to lint and build a project on every Pull Request.',
          ar: 'إعداد GitHub Actions لفحص وبناء المشروع عند كل طلب سحب.',
        },
        outcomes: { en: ['YAML', 'CI/CD', 'Branch protection'], ar: ['YAML', 'CI/CD', 'حماية الفروع'] },
      },
    ],
    professionalDev: defaultProfDev,
    futureTrends: {
      en: ['AI-assisted Pull Request reviews', 'Automated security patching (Dependabot)', 'GitOps deployments'],
      ar: ['مراجعة طلبات السحب بالذكاء الاصطناعي', 'التحديثات الأمنية التلقائية', 'النشر عبر GitOps'],
    },
  },
  {
    id: 'ai-models',
    slug: 'ai-models',
    iconName: 'BrainCircuit',
    accentColor: '#EC4899',
    accentGlow: 'rgba(236, 72, 153, 0.25)',
    name: {
      en: 'AI Models',
      ar: 'نماذج الذكاء الاصطناعي (AI Models)',
    },
    shortDescription: {
      en: 'Understand how Large Language Models, diffusion models, and neural architectures are trained, evaluated, and deployed.',
      ar: 'فهم كيفية تدريب وتقييم ونشر النماذج اللغوية الكبيرة ونماذج التوليد والشبكات العصبية.',
    },
    keySkills: {
      en: ['LLMs', 'Transformers', 'Fine-Tuning', 'RAG', 'Model Evaluation'],
      ar: ['النماذج اللغوية الكبيرة', 'المحولات Transformers', 'الضبط الدقيق', 'RAG', 'تقييم النماذج'],
    },
    relatedSlugs: ['ai-development', 'vibe-coding', 'databases'],
    introduction: {
      overview: {
        en: 'AI Models are mathematical systems trained on large datasets to recognize patterns, generate text, images, or audio, and make predictions. Modern breakthroughs are powered by Transformer and diffusion architectures.',
        ar: 'نماذج الذكاء الاصطناعي هي أنظمة رياضية مدربة على بيانات ضخمة للتعرف على الأنماط، وتوليد النصوص والصور والصوت، واتخاذ التنبؤات، وتعتمد الحديثة منها على معمارية المحولات والانتشار.',
      },
      importance: {
        en: 'Choosing, fine-tuning, and evaluating the right AI model determines the accuracy, speed, cost, and safety of every AI-powered product.',
        ar: 'اختيار النموذج المناسب وضبطه وتقييمه يحدد دقة وسرعة وتكلفة وأمان أي منتج يعتمد على الذكاء الاصطناعي.',
      },
      applications: {
        en: [
          'Using Large Language Models (Gemini, GPT, Claude, Llama) for reasoning and coding',
          'Building Retrieval-Augmented Generation (RAG) systems over company documents',
          'Running quantized open-weight models locally on consumer GPUs',
        ],
        ar: [
          'استخدام النماذج اللغوية الكبيرة للاستنتاج والبرمجة',
          'بناء أنظمة RAG للإجابة من مستندات الشركات الخاصة',
          'تشغيل النماذج مفتوحة الأوزان محلياً على أجهزة المستخدمين',
        ],
      },
    },
    careers: [
      {
        title: { en: 'ML / AI Model Engineer', ar: 'مهندس نماذج الذكاء الاصطناعي' },
        description: {
          en: 'Trains, fine-tunes, and optimizes foundation models for specific domains and latency targets.',
          ar: 'يدرب ويضبط ويحسن النماذج الأساسية لمجالات محددة.',
        },
      },
      {
        title: { en: 'Applied AI Engineer', ar: 'مهندس ذكاء اصطناعي تطبيقي' },
        description: {
          en: 'Integrates LLMs, embeddings, and RAG pipelines into production applications.',
          ar: 'يدمج النماذج اللغوية وأنظمة RAG في التطبيقات الإنتاجية.',
        },
      },
      {
        title: { en: 'AI Evaluation & Safety Specialist', ar: 'أخصائي تقييم وسلامة النماذج' },
        description: {
          en: 'Designs benchmarks and guardrails to measure model accuracy, bias, and reliability.',
          ar: 'يصمم معايير قياس وضوابط لقياس دقة النماذج وموثوقيتها.',
        },
      },
    ],
    skills: [
      {
        category: { en: 'Model Architectures & Concepts', ar: 'معماريات النماذج ومفاهيمها' },
        importance: 'Core',
        items: {
          en: ['Transformers & attention mechanism', 'Tokenization & context windows', 'Embeddings & vector similarity'],
          ar: ['المحولات وآلية الانتباه', 'التقطيع ونوافذ السياق', 'التضمينات والمتجهات'],
        },
      },
      {
        category: { en: 'Adaptation & Inference', ar: 'التكييف والاستدلال' },
        importance: 'Core',
        items: {
          en: ['Prompting vs. RAG vs. Fine-tuning (LoRA)', 'Quantization (GGUF, AWQ)', 'API & local inference'],
          ar: ['الأوامر مقابل RAG والضبط الدقيق', 'التكميم Quantization', 'الاستدلال السحابي والمحلي'],
        },
      },
      {
        category: { en: 'Evaluation', ar: 'التقييم' },
        importance: 'Important',
        items: {
          en: ['Benchmarking accuracy & latency', 'Hallucination detection', 'Cost optimization'],
          ar: ['قياس الدقة وزمن الاستجابة', 'اكتشاف الهلوسة', 'تحسين التكلفة'],
        },
      },
    ],
    programmingLanguages: [
      { name: 'Python', usage: { en: 'Primary language for PyTorch, Hugging Face, and model evaluation.', ar: 'اللغة الأساسية لـ PyTorch و Hugging Face وتقييم النماذج.' } },
      { name: 'TypeScript', usage: { en: 'Used for building AI web apps and calling model APIs.', ar: 'تُستخدم لبناء تطبيقات الويب واستدعاء واجهات النماذج.' } },
    ],
    frameworksAndTools: [
      { name: 'Hugging Face', category: { en: 'Model Hub', ar: 'منصة نماذج' }, description: { en: 'Repository of open-weight models, datasets, and the Transformers library.', ar: 'أكبر مستودع للنماذج مفتوحة الأوزان والبيانات.' } },
      { name: 'Ollama / LM Studio', category: { en: 'Local Inference', ar: 'تشغيل محلي' }, description: { en: 'Run open-weight LLMs locally on your own computer.', ar: 'تشغيل النماذج اللغوية محلياً على جهازك.' } },
      { name: 'PyTorch', category: { en: 'Deep Learning', ar: 'تعلم عميق' }, description: { en: 'Leading framework for training and fine-tuning neural networks.', ar: 'الإطار الرائد لتدريب وضبط الشبكات العصبية.' } },
    ],
    roadmap: [
      {
        stage: 'Beginner',
        title: { en: 'Using Model APIs & Local Models', ar: 'استخدام واجهات النماذج والتشغيل المحلي' },
        topics: {
          en: ['How tokens, temperature, and system prompts work', 'Running a local model with Ollama', 'Calling an LLM API'],
          ar: ['فهم الرموز والحرارة وأوامر النظام', 'تشغيل نموذج محلي عبر Ollama', 'استدعاء واجهة برمجية لنموذج'],
        },
        resources: {
          en: ['Hugging Face LLM Course', 'Ollama Documentation'],
          ar: ['دورة النماذج اللغوية من Hugging Face', 'توثيق Ollama'],
        },
        exercises: {
          en: ['Build a Python script that summarizes text using a local or API model.'],
          ar: ['بناء سكربت بايثون لتلخيص النصوص باستخدام نموذج محلي أو سحابي.'],
        },
        outcomes: {
          en: ['Practical understanding of how to interact with AI models in code.'],
          ar: ['فهم عملي لكيفية التعامل مع نماذج الذكاء الاصطناعي برمجياً.'],
        },
      },
      {
        stage: 'Intermediate',
        title: { en: 'Embeddings & RAG Systems', ar: 'التضمينات وأنظمة RAG' },
        topics: {
          en: ['Text embeddings & vector databases', 'Chunking & retrieval strategies', 'Structured JSON outputs'],
          ar: ['التضمينات النصية وقواعد بيانات المتجهات', 'استراتيجيات تقسيم النصوص', 'المخرجات المهيكلة JSON'],
        },
        resources: {
          en: ['DeepLearning.AI RAG Courses'],
          ar: ['دورات RAG من DeepLearning.AI'],
        },
        exercises: {
          en: ['Build a Q&A bot that answers questions from a PDF document.'],
          ar: ['بناء روبوت يجيب عن أسئلة من ملف PDF.'],
        },
        outcomes: {
          en: ['Ability to ground AI models in custom, up-to-date data.'],
          ar: ['القدرة على ربط النماذج ببيانات مخصصة ومحدثة.'],
        },
      },
      {
        stage: 'Advanced',
        title: { en: 'Fine-Tuning & Evaluation', ar: 'الضبط الدقيق والتقييم' },
        topics: {
          en: ['LoRA / QLoRA fine-tuning', 'Automated evals & benchmarks', 'Quantization & deployment'],
          ar: ['الضبط الدقيق LoRA / QLoRA', 'التقييم الآلي والمعايير', 'التكميم والنشر'],
        },
        resources: {
          en: ['Hugging Face PEFT Docs', 'PyTorch Tutorials'],
          ar: ['توثيق PEFT من Hugging Face', 'دروس PyTorch'],
        },
        exercises: {
          en: ['Fine-tune a small open-weight model on a custom dataset and evaluate its accuracy.'],
          ar: ['ضبط نموذج صغير مفتوح الأوزان على بيانات مخصصة وتقييم دقته.'],
        },
        outcomes: {
          en: ['Ready for Applied AI and ML Engineering roles.'],
          ar: ['جاهز لأدوار هندسة الذكاء الاصطناعي التطبيقي.'],
        },
      },
    ],
    courses: [
      {
        id: 'aim-1',
        title: { en: 'Hugging Face LLM Course', ar: 'دورة النماذج اللغوية من Hugging Face' },
        provider: 'Hugging Face',
        description: {
          en: 'Comprehensive free course on Transformers, fine-tuning, tokenization, and sharing models.',
          ar: 'دورة مجانية شاملة حول المحولات والضبط الدقيق ومشاركة النماذج.',
        },
        level: 'Intermediate',
        duration: { en: 'Self-paced', ar: 'ذاتي' },
        language: { en: 'English', ar: 'الإنجليزية' },
        url: 'https://huggingface.co/learn/llm-course',
        isFree: true,
        certificateType: 'Free Certificate',
        certificateCondition: { en: 'Complete the course chapters and quizzes.', ar: 'إتمام فصول الدورة والاختبارات.' },
      },
    ],
    certificationsGuide: defaultCertGuide,
    projects: [
      {
        level: 'Beginner',
        title: { en: 'Local AI Chat CLI', ar: 'محادثة ذكاء اصطناعي محلية' },
        description: {
          en: 'Build a terminal chat app powered by an open-weight model via Ollama.',
          ar: 'بناء تطبيق محادثة طرفي يعمل بنموذج محلي عبر Ollama.',
        },
        outcomes: { en: ['Model APIs', 'Streaming', 'System prompts'], ar: ['واجهات النماذج', 'البث المباشر', 'أوامر النظام'] },
      },
      {
        level: 'Intermediate',
        title: { en: 'Document Q&A with RAG', ar: 'نظام أسئلة وأجوبة للمستندات' },
        description: {
          en: 'Index study notes into embeddings and answer questions with citations.',
          ar: 'فهرسة الملاحظات الدراسية والإجابة عن الأسئلة مع ذكر المصدر.',
        },
        outcomes: { en: ['Embeddings', 'Vector search', 'RAG'], ar: ['التضمينات', 'البحث المتجهي', 'RAG'] },
      },
    ],
    professionalDev: defaultProfDev,
    futureTrends: {
      en: ['Multimodal native models', 'On-device small language models', 'Reasoning & agentic models'],
      ar: ['النماذج متعددة الوسائط', 'النماذج اللغوية الصغيرة على الأجهزة', 'نماذج الاستنتاج والوكلاء'],
    },
  },
  {
    id: 'full-stack-development',
    slug: 'full-stack-development',
    iconName: 'Layers',
    accentColor: '#10B981',
    accentGlow: 'rgba(16, 185, 129, 0.25)',
    name: {
      en: 'Full-Stack Development',
      ar: 'تطوير الويب المتكامل (Full-Stack)',
    },
    shortDescription: {
      en: 'Design and build complete web applications from the user interface and APIs down to the database and deployment.',
      ar: 'تصميم وبناء تطبيقات ويب متكاملة بدءاً من واجهة المستخدم والـ APIs وصولاً إلى قاعدة البيانات والنشر.',
    },
    keySkills: {
      en: ['Frontend & Backend', 'REST & GraphQL', 'Databases', 'Authentication', 'Cloud Deployment'],
      ar: ['الواجهة والخلفية', 'REST و GraphQL', 'قواعد البيانات', 'المصادقة', 'النشر السحابي'],
    },
    relatedSlugs: ['web-development', 'frameworks', 'databases', 'git-github'],
    introduction: {
      overview: {
        en: 'Full-Stack Development combines frontend engineering (what users see and interact with) and backend engineering (servers, APIs, authentication, and databases) to deliver end-to-end software products.',
        ar: 'يجمع تطوير الويب المتكامل بين هندسة الواجهات الأمامية (ما يراه المستخدم) وهندسة الخلفية (الخوادم وقواعد البيانات والمصادقة) لبناء منتجات برمجية كاملة.',
      },
      importance: {
        en: 'Full-stack developers can take an idea from a blank screen to a live, scalable product, making them highly versatile in startups and enterprise teams.',
        ar: 'يستطيع مطور الويب المتكامل تحويل الفكرة من الصفر إلى منتج حي وقابل للتوسع، مما يجعله مطلوباً بشدة في الشركات الناشئة والكبرى.',
      },
      applications: {
        en: [
          'E-commerce platforms with product catalogs, shopping carts, and payment processing',
          'SaaS dashboards with user authentication, role-based access, and analytics',
          'Real-time collaboration tools and booking systems',
        ],
        ar: [
          'منصات التجارة الإلكترونية مع سلة التسوق والدفع الإلكتروني',
          'لوحات تحكم SaaS مع تسجيل الدخول والصلاحيات والتحليلات',
          'أنظمة الحجز وأدوات التعاون الفوري',
        ],
      },
    },
    careers: [
      {
        title: { en: 'Full-Stack Software Engineer', ar: 'مهندس برمجيات متكامل' },
        description: {
          en: 'Owns features end-to-end across React/Next.js frontends, Node/Python backends, and SQL databases.',
          ar: 'يتولى تطوير الميزات من الواجهة إلى الخلفية وقاعدة البيانات.',
        },
      },
      {
        title: { en: 'Product Engineer', ar: 'مهندس منتجات' },
        description: {
          en: 'Bridges UX design and backend architecture to ship user-focused web applications.',
          ar: 'يربط بين تصميم تجربة المستخدم والمعمارية الخلفية لإطلاق التطبيقات.',
        },
      },
      {
        title: { en: 'Solutions Developer', ar: 'مطور حلول برمجية' },
        description: {
          en: 'Builds custom internal tools, portals, and API integrations for organizations.',
          ar: 'يبني أدوات وبوابات داخلية مخصصة وربط أنظمة للمؤسسات.',
        },
      },
    ],
    skills: [
      {
        category: { en: 'Frontend', ar: 'الواجهة الأمامية' },
        importance: 'Core',
        items: {
          en: ['HTML, CSS, Tailwind CSS', 'TypeScript & React / Next.js', 'State management & forms'],
          ar: ['HTML و CSS و Tailwind', 'TypeScript و React', 'إدارة الحالة والنماذج'],
        },
      },
      {
        category: { en: 'Backend & APIs', ar: 'الخلفية والـ APIs' },
        importance: 'Core',
        items: {
          en: ['Node.js (Express/NestJS) or Python (FastAPI)', 'RESTful API design', 'JWT / OAuth authentication'],
          ar: ['Node.js أو Python FastAPI', 'تصميم REST APIs', 'المصادقة JWT و OAuth'],
        },
      },
      {
        category: { en: 'Database & DevOps', ar: 'قواعد البيانات والنشر' },
        importance: 'Important',
        items: {
          en: ['PostgreSQL & Prisma / Drizzle ORM', 'Docker basics', 'Deploying to Vercel, Netlify, or Render'],
          ar: ['PostgreSQL و ORM', 'أساسيات Docker', 'النشر على المنصات السحابية'],
        },
      },
    ],
    programmingLanguages: [
      { name: 'TypeScript', usage: { en: 'Used across both frontend (React) and backend (Node.js) for type safety.', ar: 'تُستخدم في الواجهة والخلفية لضمان سلامة الأنواع.' } },
      { name: 'SQL', usage: { en: 'Essential for querying and designing relational databases like PostgreSQL.', ar: 'أساسية للاستعلام وتصميم قواعد البيانات العلائقية.' } },
      { name: 'Python', usage: { en: 'Popular backend alternative with Django and FastAPI.', ar: 'خيار شائع للخلفية مع Django و FastAPI.' } },
    ],
    frameworksAndTools: [
      { name: 'Next.js', category: { en: 'Full-Stack Framework', ar: 'إطار عمل متكامل' }, description: { en: 'React framework supporting server rendering, API routes, and full-stack apps.', ar: 'إطار React يدعم التصيير الخادمي ومسارات API.' } },
      { name: 'PostgreSQL', category: { en: 'Database', ar: 'قاعدة بيانات' }, description: { en: 'Reliable, open-source relational database for production applications.', ar: 'قاعدة بيانات علائقية موثوقة ومفتوحة المصدر.' } },
      { name: 'Docker', category: { en: 'Containers', ar: 'حاويات' }, description: { en: 'Packages backend services and databases for consistent deployment.', ar: 'لتغليف الخدمات وقواعد البيانات للنشر المتسق.' } },
    ],
    roadmap: [
      {
        stage: 'Beginner',
        title: { en: 'Frontend & Git Foundations', ar: 'أساسيات الواجهة و Git' },
        topics: {
          en: ['HTML, CSS, JavaScript basics', 'Responsive layouts', 'Git & GitHub'],
          ar: ['أساسيات HTML و CSS و JS', 'التصميم المتجاوب', 'Git و GitHub'],
        },
        resources: {
          en: ['freeCodeCamp Responsive Web Design', 'MDN Web Docs'],
          ar: ['freeCodeCamp', 'توثيق MDN'],
        },
        exercises: {
          en: ['Build a responsive landing page and deploy it on GitHub Pages.'],
          ar: ['بناء صفحة هبوط متجاوبة ونشرها على GitHub Pages.'],
        },
        outcomes: {
          en: ['Solid foundation in building user interfaces.'],
          ar: ['أساس متين في بناء واجهات المستخدم.'],
        },
      },
      {
        stage: 'Intermediate',
        title: { en: 'React, APIs & Databases', ar: 'React والـ APIs وقواعد البيانات' },
        topics: {
          en: ['React components & hooks', 'Building a REST API with Node.js', 'Connecting PostgreSQL'],
          ar: ['مكونات React', 'بناء REST API بـ Node.js', 'ربط قاعدة بيانات PostgreSQL'],
        },
        resources: {
          en: ['Full Stack Open (University of Helsinki)', 'The Odin Project'],
          ar: ['دورة Full Stack Open', 'مشروع Odin'],
        },
        exercises: {
          en: ['Build a full-stack task manager with persistent database storage.'],
          ar: ['بناء تطبيق إدارة مهام متكامل مع قاعدة بيانات.'],
        },
        outcomes: {
          en: ['Ability to connect frontend UIs to real backend databases.'],
          ar: ['القدرة على ربط الواجهة الأمامية بقاعدة بيانات حقيقية.'],
        },
      },
      {
        stage: 'Advanced',
        title: { en: 'Auth, Testing & Production', ar: 'المصادقة والاختبار والإنتاج' },
        topics: {
          en: ['Authentication & authorization', 'End-to-end testing', 'Cloud deployment & CI/CD'],
          ar: ['المصادقة والصلاحيات', 'الاختبار الشامل', 'النشر السحابي و CI/CD'],
        },
        resources: {
          en: ['Next.js Learn', 'Playwright Docs'],
          ar: ['تعلم Next.js', 'توثيق Playwright'],
        },
        exercises: {
          en: ['Deploy a multi-user web app with login, roles, and automated tests.'],
          ar: ['نشر تطبيق متعدد المستخدمين مع تسجيل دخول واختبارات آلية.'],
        },
        outcomes: {
          en: ['Job-ready Full-Stack Engineer portfolio.'],
          ar: ['ملف أعمال جاهز لوظائف مهندس الويب المتكامل.'],
        },
      },
    ],
    courses: [
      {
        id: 'fs-1',
        title: { en: 'Full Stack Open', ar: 'دورة Full Stack Open' },
        provider: 'University of Helsinki',
        description: {
          en: 'Deep dive into modern web development with React, Node.js, TypeScript, GraphQL, and databases.',
          ar: 'دورة متعمقة في تطوير الويب الحديث باستخدام React و Node.js و TypeScript وقواعد البيانات.',
        },
        level: 'Intermediate',
        duration: { en: 'Self-paced', ar: 'ذاتي' },
        language: { en: 'English', ar: 'الإنجليزية' },
        url: 'https://fullstackopen.com/en/',
        isFree: true,
        certificateType: 'Free Certificate',
        certificateCondition: { en: 'Free university certificate upon completing exercises.', ar: 'شهادة جامعية مجانية عند إتمام التمارين.' },
      },
    ],
    certificationsGuide: defaultCertGuide,
    projects: [
      {
        level: 'Beginner',
        title: { en: 'Notes App with REST API', ar: 'تطبيق ملاحظات مع REST API' },
        description: {
          en: 'Create a frontend UI connected to a Node.js + SQLite/PostgreSQL backend.',
          ar: 'بناء واجهة أمامية متصلة بخلفية Node.js وقاعدة بيانات.',
        },
        outcomes: { en: ['CRUD operations', 'REST API', 'SQL'], ar: ['عمليات CRUD', 'REST API', 'SQL'] },
      },
      {
        level: 'Advanced',
        title: { en: 'SaaS Booking Platform', ar: 'منصة حجوزات SaaS' },
        description: {
          en: 'Build a multi-tenant booking app with authentication, calendar slots, and email notifications.',
          ar: 'بناء منصة حجوزات مع مصادقة ومواعيد وإشعارات.',
        },
        outcomes: { en: ['Auth', 'Database relations', 'Deployment'], ar: ['المصادقة', 'علاقات البيانات', 'النشر'] },
      },
    ],
    professionalDev: defaultProfDev,
    futureTrends: {
      en: ['Serverless & edge functions', 'Type-safe end-to-end APIs', 'AI-native full-stack apps'],
      ar: ['الدوال السحابية والطرفية', 'واجهات برمجية آمنة الأنواع', 'تطبيقات متكاملة مدعومة بالذكاء الاصطناعي'],
    },
  },
  {
    id: 'frameworks',
    slug: 'frameworks',
    iconName: 'Blocks',
    accentColor: '#EAB308',
    accentGlow: 'rgba(234, 179, 8, 0.25)',
    name: {
      en: 'Frameworks',
      ar: 'أطر العمل البرمجية (Frameworks)',
    },
    shortDescription: {
      en: 'Accelerate software development using structured, battle-tested frameworks for web, backend, and mobile apps.',
      ar: 'تسريع تطوير البرمجيات باستخدام أطر عمل منظمة ومجربة لتطبيقات الويب والخلفية والجوال.',
    },
    keySkills: {
      en: ['React & Next.js', 'Angular & Vue', 'Django & FastAPI', 'Spring Boot', 'Flutter'],
      ar: ['React و Next.js', 'Angular و Vue', 'Django و FastAPI', 'Spring Boot', 'Flutter'],
    },
    relatedSlugs: ['web-development', 'full-stack-development', 'mobile-development'],
    introduction: {
      overview: {
        en: 'A software framework is a reusable foundation of code, conventions, and tools that handles common tasks—like routing, state management, security, and database access—so developers can focus on unique business logic.',
        ar: 'إطار العمل البرمجي هو بنية جاهزة من الشيفرة والقواعد والأدوات تعالج المهام المتكررة مثل التوجيه وإدارة الحالة والأمان وقواعد البيانات، ليركز المطور على منطق التطبيق.',
      },
      importance: {
        en: 'Frameworks enforce clean architecture, speed up delivery, reduce security vulnerabilities, and make it easy for teams to collaborate on large codebases.',
        ar: 'تفرض أطر العمل معمارية نظيفة، وتسرّع التسليم، وتقلل الثغرات الأمنية، وتسهل تعاون الفرق على المشاريع الكبيرة.',
      },
      applications: {
        en: [
          'Using React or Vue to build interactive, component-based user interfaces',
          'Using Django, Express, or Spring Boot to power enterprise REST APIs',
          'Using Flutter or React Native to ship iOS and Android apps from one codebase',
        ],
        ar: [
          'استخدام React أو Vue لبناء واجهات مستخدم تفاعلية',
          'استخدام Django أو Express أو Spring Boot لبناء واجهات برمجية للمؤسسات',
          'استخدام Flutter أو React Native لإطلاق تطبيقات iOS و Android من شيفرة واحدة',
        ],
      },
    },
    careers: [
      {
        title: { en: 'Frontend Framework Engineer', ar: 'مهندس واجهات أمامية' },
        description: {
          en: 'Specializes in React, Angular, or Vue to build fast, accessible web applications.',
          ar: 'يتخصص في React أو Angular أو Vue لبناء تطبيقات ويب سريعة.',
        },
      },
      {
        title: { en: 'Backend Framework Developer', ar: 'مطور خلفية بأطر العمل' },
        description: {
          en: 'Builds scalable APIs and microservices using Django, FastAPI, NestJS, or Spring Boot.',
          ar: 'يبني واجهات برمجية وخدمات مصغرة باستخدام Django أو FastAPI أو Spring Boot.',
        },
      },
      {
        title: { en: 'Cross-Platform Mobile Developer', ar: 'مطور تطبيقات جوال متعددة المنصات' },
        description: {
          en: 'Uses Flutter or React Native to deliver mobile apps across platforms.',
          ar: 'يستخدم Flutter أو React Native لإطلاق تطبيقات الجوال.',
        },
      },
    ],
    skills: [
      {
        category: { en: 'Frontend Frameworks', ar: 'أطر الواجهة الأمامية' },
        importance: 'Core',
        items: {
          en: ['React & Next.js', 'Vue.js & Nuxt', 'Angular'],
          ar: ['React و Next.js', 'Vue.js و Nuxt', 'Angular'],
        },
      },
      {
        category: { en: 'Backend Frameworks', ar: 'أطر الخلفية' },
        importance: 'Core',
        items: {
          en: ['Express / NestJS (Node.js)', 'Django / FastAPI (Python)', 'Spring Boot (Java) & Laravel (PHP)'],
          ar: ['Express / NestJS', 'Django / FastAPI', 'Spring Boot و Laravel'],
        },
      },
      {
        category: { en: 'Core Framework Concepts', ar: 'مفاهيم أطر العمل' },
        importance: 'Important',
        items: {
          en: ['Routing & middleware', 'MVC / Component architecture', 'Dependency injection & ORM'],
          ar: ['التوجيه والوسائط', 'معمارية MVC والمكونات', 'حقن الاعتماديات و ORM'],
        },
      },
    ],
    programmingLanguages: [
      { name: 'JavaScript / TypeScript', usage: { en: 'Powers React, Angular, Vue, Next.js, and NestJS.', ar: 'تشغل React و Angular و Vue و Next.js و NestJS.' } },
      { name: 'Python', usage: { en: 'Powers Django, Flask, and FastAPI.', ar: 'تشغل Django و Flask و FastAPI.' } },
      { name: 'Dart / Java / PHP', usage: { en: 'Power Flutter, Spring Boot, and Laravel respectively.', ar: 'تشغل Flutter و Spring Boot و Laravel.' } },
    ],
    frameworksAndTools: [
      { name: 'React', category: { en: 'UI Library', ar: 'مكتبة واجهات' }, description: { en: 'Component-based library for building modern web user interfaces.', ar: 'مكتبة قائمة على المكونات لبناء واجهات الويب.' } },
      { name: 'Django / FastAPI', category: { en: 'Python Backend', ar: 'خلفية بايثون' }, description: { en: 'High-productivity Python frameworks for APIs and web backends.', ar: 'أطر بايثون عالية الإنتاجية لبناء الخلفيات والـ APIs.' } },
      { name: 'Flutter', category: { en: 'Cross-Platform', ar: 'متعدد المنصات' }, description: { en: 'Google’s UI toolkit for building natively compiled mobile, web, and desktop apps.', ar: 'أداة جوجل لبناء تطبيقات الجوال والويب وسطح المكتب.' } },
    ],
    roadmap: [
      {
        stage: 'Beginner',
        title: { en: 'Language First, Then Framework', ar: 'اللغة أولاً ثم إطار العمل' },
        topics: {
          en: ['Understand core JS/TS or Python', 'Library vs. Framework', 'Setting up a starter project'],
          ar: ['فهم أساسيات JS/TS أو Python', 'الفرق بين المكتبة وإطار العمل', 'إعداد مشروع مبدئي'],
        },
        resources: {
          en: ['React Official Docs', 'FastAPI Tutorial'],
          ar: ['توثيق React الرسمي', 'دروس FastAPI'],
        },
        exercises: {
          en: ['Build a small interactive component or a 3-endpoint API.'],
          ar: ['بناء مكون تفاعلي صغير أو API من 3 مسارات.'],
        },
        outcomes: {
          en: ['Comfortably navigating a framework project structure.'],
          ar: ['التنقل بسهولة داخل بنية مشروع إطار عمل.'],
        },
      },
      {
        stage: 'Intermediate',
        title: { en: 'Routing, State & Data', ar: 'التوجيه والحالة والبيانات' },
        topics: {
          en: ['Client & server routing', 'State management & forms', 'Connecting to a database via ORM'],
          ar: ['التوجيه في العميل والخادم', 'إدارة الحالة والنماذج', 'الربط بقاعدة البيانات عبر ORM'],
        },
        resources: {
          en: ['Next.js Learn', 'Django Girls Tutorial'],
          ar: ['تعلم Next.js', 'دليل Django'],
        },
        exercises: {
          en: ['Build a multi-page CRUD app using your chosen framework.'],
          ar: ['بناء تطبيق متعدد الصفحات باستخدام إطار العمل المختار.'],
        },
        outcomes: {
          en: ['Ability to build complete features using framework conventions.'],
          ar: ['القدرة على بناء ميزات كاملة وفق معايير إطار العمل.'],
        },
      },
      {
        stage: 'Advanced',
        title: { en: 'Performance, Testing & Architecture', ar: 'الأداء والاختبار والمعمارية' },
        topics: {
          en: ['Server-side rendering & caching', 'Automated unit & integration tests', 'Production deployment'],
          ar: ['التصيير الخادمي والتخزين المؤقت', 'الاختبارات الآلية', 'النشر الإنتاجي'],
        },
        resources: {
          en: ['Official Framework Production Guides'],
          ar: ['أدلة الإنتاج الرسمية لأطر العمل'],
        },
        exercises: {
          en: ['Optimize and deploy a production-ready app with CI/CD.'],
          ar: ['تحسين ونشر تطبيق جاهز للإنتاج مع CI/CD.'],
        },
        outcomes: {
          en: ['Ready to work on large, framework-driven engineering teams.'],
          ar: ['جاهز للعمل ضمن فرق هندسية كبيرة تعتمد أطر العمل.'],
        },
      },
    ],
    courses: [
      {
        id: 'fw-1',
        title: { en: 'React Official Learn Guide', ar: 'دليل تعلم React الرسمي' },
        provider: 'React.dev',
        description: {
          en: 'Interactive, modern guide to thinking in React, components, state, and effects.',
          ar: 'دليل تفاعلي حديث لتعلم التفكير بـ React والمكونات والحالة.',
        },
        level: 'Beginner',
        duration: { en: 'Self-paced', ar: 'ذاتي' },
        language: { en: 'English', ar: 'الإنجليزية' },
        url: 'https://react.dev/learn',
        isFree: true,
        certificateType: 'Free Learning (No Certificate)',
        certificateCondition: { en: 'Free official interactive documentation.', ar: 'توثيق رسمي تفاعلي مجاني.' },
      },
    ],
    certificationsGuide: defaultCertGuide,
    projects: [
      {
        level: 'Beginner',
        title: { en: 'Component-Based Movie Explorer', ar: 'مستكشف أفلام بالمكونات' },
        description: {
          en: 'Build a searchable catalog using React or Vue components and filters.',
          ar: 'بناء كتالوج قابل للبحث باستخدام مكونات React أو Vue.',
        },
        outcomes: { en: ['Components', 'Props & State', 'Filtering'], ar: ['المكونات', 'الحالة والخصائص', 'التصفية'] },
      },
      {
        level: 'Intermediate',
        title: { en: 'RESTful Blog API', ar: 'واجهة مدونة برمجية' },
        description: {
          en: 'Create a backend API with FastAPI or Express featuring validation and database persistence.',
          ar: 'إنشاء واجهة خلفية باستخدام FastAPI أو Express مع التحقق وقاعدة البيانات.',
        },
        outcomes: { en: ['Routing', 'Validation', 'ORM'], ar: ['التوجيه', 'التحقق', 'ORM'] },
      },
    ],
    professionalDev: defaultProfDev,
    futureTrends: {
      en: ['Zero-config full-stack meta-frameworks', 'Fine-grained reactivity', 'Edge-ready runtime adapters'],
      ar: ['أطر العمل المتكاملة بدون إعداد معقد', 'التفاعلية الدقيقة', 'التشغيل على الحافة Edge'],
    },
  },
];
