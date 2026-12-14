// gitprofile.config.ts

const CONFIG = {
  github: {
    username: 'flemton',
  },
  /**
   * If you are deploying to https://<USERNAME>.github.io/, for example your repository is at https://github.com/arifszn, set base to '/'.
   * If you are deploying to https://<USERNAME>.github.io/<REPO_NAME>/,
   * for example your repository is at https://github.com/arifszn/example, then set base to '/example/'.
   */
  base: '/',
  projects: {
    github: {
      display: true,
      header: 'Github Projects',
      mode: 'automatic',
      automatic: {
        sortBy: 'updated',
        limit: 15,
        exclude: {
          forks: true, // Forked projects will not be displayed if set to true.
          projects: [
            'my-portfolio',
            'flemton.github.io',
            'flemton',
            'flemton/flemton',
          ], // These projects will not be displayed. example: ['arifszn/my-project1', 'arifszn/my-project2']
        },
      },
      manual: {
        // Properties for manually specifying projects
        projects: [''], // List of repository names to display. example: ['arifszn/my-project1', 'arifszn/my-project2']
      },
    },
    external: {
      header: 'My Projects',
      // To hide the `External Projects` section, keep it empty.
      projects: [
        {
          title: 'Tillton POS',
          description:
            'Retail point-of-sale and inventory app for managing sales, stock, staff, and store activity from one mobile workflow.',
          imageUrl:
            'https://img.freepik.com/free-vector/illustration-gallery-icon_53876-27002.jpg',
          link: 'https://play.google.com/store/apps/details?id=com.flemton.tillton',
          storeLinks: [
            {
              label: 'Google Play',
              url: 'https://play.google.com/store/apps/details?id=com.flemton.tillton',
            },
          ],
        },
        {
          title: 'STG Triage',
          description:
            'Offline mobile triage app based on the Ghana Standard Treatment Guidelines with on-device matching, treatment suggestions, and source references.',
          imageUrl:
            'https://img.freepik.com/free-vector/illustration-gallery-icon_53876-27002.jpg',
          link: 'https://apps.apple.com/gh/app/stg-triage/id6760623593',
          storeLinks: [
            {
              label: 'App Store',
              url: 'https://apps.apple.com/gh/app/stg-triage/id6760623593',
            },
            {
              label: 'Google Play',
              url: 'https://play.google.com/store/apps/details?id=com.flemton.stgtriage',
            },
          ],
        },
        {
          title: 'NMC CBT Practice Pro',
          description:
            'Empowers nurses to ace the UK NMC Computer-Based Test (Adult Nursing) with realistic mock exams, adaptive quizzes, detailed analytics, and offline study tools.',
          imageUrl:
            'https://img.freepik.com/free-vector/illustration-gallery-icon_53876-27002.jpg',
          link: 'https://play.google.com/store/apps/details?id=com.flemton.cbt_practice_pro',
          storeLinks: [
            {
              label: 'Google Play',
              url: 'https://play.google.com/store/apps/details?id=com.flemton.cbt_practice_pro',
            },
          ],
        },
        {
          title: 'Hormesis Elite',
          description:
            'Production mobile app for competitive paintball rankings, engagement, and live user workflows.',
          imageUrl:
            'https://img.freepik.com/free-vector/illustration-gallery-icon_53876-27002.jpg',
          link: 'https://apps.apple.com/gh/app/hormesis-elite/id6449320338',
          storeLinks: [
            {
              label: 'App Store',
              url: 'https://apps.apple.com/gh/app/hormesis-elite/id6449320338',
            },
            {
              label: 'Google Play',
              url: 'https://play.google.com/store/apps/details?id=com.gallimore.hormesis_elite',
            },
          ],
        },
      ],
    },
  },
  seo: {
    title: 'Osman (Newton) Alhassan | Full-Stack & React Native Developer',
    description:
      'Full-stack and mobile developer: TypeScript, React, React Native/Expo, Node.js, Firebase, Python, PostgreSQL. Open to part-time remote work.',
    imageURL: 'https://flemton.github.io/og-image.png',
  },
  social: {
    linkedin: 'newtongh',
    twitter: 'newtonisaas',
    facebook: 'newtonghf',
    instagram: '',
    youtube: 'flemton',
    dribbble: '',
    behance: '',
    medium: 'oalhassan847',
    stackoverflow: '17204311/newton',
    website: 'https://flemton.github.io/',
    email: 'oalhassan847@gmail.com',
  },
  resume: {
    fileUrl: 'Osman_ATS.pdf', // Empty fileUrl will hide the `Download Resume` button.
  },
  skills: [
    'TypeScript',
    'JavaScript',
    'React.js',
    'React Native',
    'Expo',
    'Node.js',
    'Firebase',
    'Google Cloud',
    'Python',
    'PostgreSQL',
    'MySQL',
    'Git',
    'REST APIs',
    'CSS',
  ],
  experiences: [
    {
      company: 'Flemton Tech',
      position: 'Independent Software Developer (self-employed, remote)',
      from: 'Apr 2024',
      to: 'Present',
      description:
        'Building and shipping web and mobile apps (Tillton POS, STG Triage, NMC CBT Practice Pro, and Hormesis Elite) and client projects.',
    },
    {
      company: 'Gallimore Software',
      position: 'Full-Stack Developer',
      from: 'Oct 2022',
      to: 'Apr 2024',
      companyLink: 'https://gallimoresoftware.com',
    },
    {
      company: 'Upwork',
      position: 'Freelance Software Programmer',
      from: 'Jun 2021',
      to: 'Oct 2022',
      companyLink: 'https://upwork.com',
    },
    {
      company: 'Microverse',
      position: 'Mentor (Volunteer)',
      from: 'Jan 2023',
      to: 'Mar 2023',
      companyLink: 'https://www.microverse.org',
    },
  ],
  certifications: [
    {
      name: 'Microverse Software Development Program',
      body: 'Full-stack software development program covering collaborative product development and production-ready engineering practices.',
      year: '2023',
      link: 'https://www.microverse.org',
    },
    {
      name: "HarvardX: CS50's Introduction to Computer Science",
      body: 'Foundational computer science coursework covering problem solving, programming, and core software engineering concepts.',
      year: '2021',
      link: 'https://pll.harvard.edu/course/cs50-introduction-computer-science',
    },
    {
      name: 'Coursera: Introduction to Mobile Development',
      body: 'Mobile development fundamentals with a focus on app architecture, user experience, and practical implementation.',
      year: '',
      link: 'https://www.coursera.org',
    },
  ],
  educations: [
    {
      institution: 'University of East London (online via Unicaf)',
      degree: 'MSc Computer Science',
      from: 'Aug 2026',
      to: 'Present (in progress)',
    },
    {
      institution: 'University of Cape Coast',
      degree: 'Bachelor of Science in Computer Science',
      from: '2019',
      to: '2023',
    },
    {
      institution: 'Microverse',
      degree: 'Full-Stack Software Development Program',
      from: '2022',
      to: '2023',
    },
    {
      institution: 'HarvardX',
      degree: "CS50's Introduction to Computer Science",
      from: '2021',
      to: '2021',
    },
  ],
  // Display articles from your medium or dev account. (Optional)
  blog: {
    source: 'medium', // medium | dev
    username: 'oalhassan847', // to hide blog section, keep it empty
    limit: 3, // How many articles to display. Max is 10.
  },
  googleAnalytics: {
    id: '',
  },
  hotjar: {
    id: '',
    snippetVersion: 6,
  },
  themeConfig: {
    defaultTheme: 'wireframe',
    disableSwitch: false,
    respectPrefersColorScheme: false,
    displayAvatarRing: true,
    themes: [
      'light',
      'dark',
      'cupcake',
      'bumblebee',
      'emerald',
      'corporate',
      'synthwave',
      'retro',
      'cyberpunk',
      'valentine',
      'halloween',
      'garden',
      'forest',
      'aqua',
      'lofi',
      'pastel',
      'fantasy',
      'wireframe',
      'black',
      'luxury',
      'dracula',
      'cmyk',
      'autumn',
      'business',
      'acid',
      'lemonade',
      'night',
      'coffee',
      'winter',
      'procyon',
    ],
    customTheme: {
      primary: '#2A72D4',
      secondary: '#219aaf',
      accent: '#e8d03a',
      neutral: '#2A2730',
      'base-100': '#E3E3ED',
      '--rounded-box': '3rem',
      '--rounded-btn': '3rem',
    },
  },
  footer: `Made with ❤️ by Osman (Newton) Alhassan`,
  enablePWA: true,
};

export default CONFIG;
