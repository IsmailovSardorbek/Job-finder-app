const jobsList = [
  {
    title: 'Senior Frontend Developer',
    company: 'TechFlow',
    city: 'San Francisco, CA',
    minSalary: 130,
    maxSalary: 160,
    postedDate: '30.04.2026',
    workTypes: ['Full-time', 'Remote'],
    level: 'Senior',
    aboutRole: [
      `We are looking for an experienced Senior Frontend Developer to lead the development of our core web application. You will work closely with our design and product teams to deliver high-quality, responsive, and accessible user interfaces.`,
      `In this role, you will architect scalable frontend solutions, mentor junior developers, and contribute to our design system. We value clean code, comprehensive testing, and a strong focus on user experience.`,
    ],

    requirements: [
      '5+ years of experience with React and modern JavaScript',
      'Strong proficiency in TypeScript and state management (Redux, Zustand)',
      'Experience with responsive design and CSS frameworks (Tailwind CSS preferred)',
      'Understanding of web accessibility standards (WCAG)',
      'Excellent communication and leadership skills',
    ],
    id: 1,
  },
  {
    title: 'UX/UI Designer',
    company: 'CreativePulse',
    city: 'New York, NY',
    minSalary: 90,
    maxSalary: 120,
    postedDate: '27.04.2026',
    workTypes: ['Full-time'],
    level: 'Mid',
    aboutRole: `CreativePulse is seeking a talented UX/UI Designer to join our creative agency. You will be responsible for designing intuitive and visually appealing digital products for our diverse range of clients.

You will conduct user research, create wireframes and prototypes, and deliver high-fidelity designs. Collaboration with developers to ensure accurate implementation of your designs is a key part of this role.`,

    requirements: [
      '3+ years of experience in UX/UI design',
      'Proficiency in Figma and Adobe Creative Suite',
      'Strong portfolio demonstrating user-centered design processes',
      'Experience conducting user testing and research',
      'Basic understanding of HTML/CSS is a plus',
    ],
    id: 2,
  },
  {
    title: 'Backend Engineer',
    company: 'DataStream',
    city: 'Austin, TX',
    minSalary: 110,
    maxSalary: 140,
    postedDate: '01.05.2026',
    workTypes: ['Full-time', 'Remote'],
    level: 'Mid',
    aboutRole: `Join DataStream as a Backend Engineer and help build the infrastructure that powers our data analytics platform. You will design and implement scalable APIs, optimize database queries, and ensure the reliability of our systems.

Our stack includes Node.js, PostgreSQL, and AWS. We are looking for someone who is passionate about performance and system architecture.`,

    requirements: [
      '3+ years of backend development experience',
      'Strong knowledge of Node.js and Express/NestJS',
      'Experience with relational databases (PostgreSQL, MySQL)',
      'Familiarity with cloud platforms (AWS, GCP)',
      'Understanding of microservices architecture',
    ],
    id: 3,
  },
  {
    title: 'Junior React Developer',
    company: 'StartupHub',
    city: 'London, UK',
    minSalary: 50,
    maxSalary: 70,
    postedDate: '22.04.2026',
    workTypes: ['Full-time'],
    level: 'Junior',
    aboutRole: `StartupHub is a fast-growing incubator looking for a Junior React Developer to help build MVPs for our portfolio companies. This is a great opportunity to learn and grow in a fast-paced environment.

You will work alongside senior developers, participate in code reviews, and contribute to various exciting projects.`,

    requirements: [
      '1+ years of experience or strong portfolio with React',
      'Solid understanding of JavaScript (ES6+)',
      'Familiarity with Git and version control',
      'Eagerness to learn and adapt to new technologies',
      'Good problem-solving skills',
    ],
    id: 4,
  },
  {
    title: 'Product Manager',
    company: 'InnovateCorp',
    city: 'Seattle, WA',
    minSalary: 120,
    maxSalary: 160,
    postedDate: '29.04.2026',
    workTypes: ['Full-time'],
    level: 'Senior',
    aboutRole: `InnovateCorp is seeking a strategic Product Manager to lead the development of our enterprise software suite. You will define product vision, gather requirements, and work closely with engineering and marketing teams.

You should have a strong track record of launching successful B2B products and a deep understanding of agile methodologies.`,

    requirements: [
      '5+ years of product management experience',
      'Experience in B2B SaaS products',
      'Strong analytical and data-driven decision-making skills',
      'Excellent communication and stakeholder management',
      'Technical background is highly preferred',
    ],
    id: 5,
  },
  {
    title: 'DevOps Engineer',
    company: 'CloudScale',
    city: 'Remote',
    minSalary: 130,
    maxSalary: 170,
    postedDate: '25.04.2026',
    workTypes: ['Full-time', 'Remote'],
    level: 'Senior',
    aboutRole: `CloudScale is looking for a DevOps Engineer to streamline our deployment processes and manage our cloud infrastructure. You will implement CI/CD pipelines, monitor system health, and ensure high availability.

We value automation and infrastructure as code. If you love solving complex operational challenges, this is the role for you.`,

    requirements: [
      '4+ years of DevOps or SRE experience',
      'Expertise in Kubernetes and Docker',
      'Strong experience with CI/CD tools (GitHub Actions, Jenkins)',
      'Proficiency in Infrastructure as Code (Terraform, CloudFormation)',
      'Solid understanding of networking and security best practices',
    ],
    id: 6,
  },
  {
    title: 'Frontend Developer (Vue.js)',
    company: 'WebWorks',
    city: 'Berlin, Germany',
    minSalary: 60,
    maxSalary: 85,
    postedDate: '28.04.2026',
    workTypes: ['Full-time', 'Hybrid'],
    level: 'Mid',
    aboutRole: `Join WebWorks to build beautiful and performant web applications using Vue.js. You will be part of an agile team delivering e-commerce solutions for major European brands.

We offer a flexible hybrid work environment and a culture that encourages continuous learning and innovation.`,

    requirements: [
      '3+ years of frontend development experience',
      'Strong proficiency in Vue.js (Vue 3 and Composition API)',
      'Experience with state management (Pinia/Vuex)',
      'Knowledge of modern CSS (Tailwind, SCSS)',
      'Fluent in English',
    ],
    id: 7,
  },
  {
    title: 'Mobile App Developer (React Native)',
    company: 'Appify',
    city: 'Toronto, Canada',
    minSalary: 90,
    maxSalary: 130,
    postedDate: '20.04.2026',
    workTypes: ['Full-time', 'Remote'],
    level: 'Mid',
    aboutRole: `Appify is looking for a React Native developer to build cross-platform mobile applications for our clients. You will be involved in the entire app lifecycle, from concept to deployment on App Store and Google Play.

You should have a keen eye for mobile UI/UX and experience with native modules.`,

    requirements: [
      '2+ years of experience with React Native',
      'Experience publishing apps to iOS and Android stores',
      'Understanding of mobile performance optimization',
      'Familiarity with native build tools (XCode, Android Studio)',
      'Experience with RESTful APIs and GraphQL',
    ],
    id: 8,
  },
  {
    title: 'Data Scientist',
    company: 'AI Solutions',
    city: 'Boston, MA',
    minSalary: 120,
    maxSalary: 160,
    postedDate: '27.04.2026',
    workTypes: ['Full-time'],
    level: 'Senior',
    aboutRole: `AI Solutions is seeking a Data Scientist to develop machine learning models that drive our predictive analytics platform. You will work with large datasets, build algorithms, and deploy models to production.

We are looking for someone with a strong mathematical background and practical experience in deploying ML solutions.`,

    requirements: [
      'MS or PhD in Computer Science, Statistics, or related field',
      '4+ years of experience in Data Science',
      'Proficiency in Python and ML libraries (Scikit-learn, TensorFlow, PyTorch)',
      'Experience with SQL and big data tools (Spark, Hadoop)',
      'Strong analytical and problem-solving skills',
    ],
    id: 9,
  },
  {
    title: 'Part-time Content Writer',
    company: 'BlogTech',
    city: 'Remote',
    minSalary: 30,
    maxSalary: 45,
    postedDate: '18.04.2026',
    workTypes: ['Part-time', 'Remote'],
    level: 'Junior',
    aboutRole: `BlogTech is looking for a part-time content writer to create engaging articles about technology, software development, and industry trends. You will produce 2-3 high-quality blog posts per week.

This is a great opportunity for someone looking for flexible hours and a chance to build their writing portfolio in the tech space.`,

    requirements: [
      'Excellent writing and editing skills in English',
      'Basic understanding of technology and software development concepts',
      'Ability to research complex topics and explain them simply',
      'Experience with SEO best practices',
      'Strong time management skills',
    ],
    id: 10,
  },
  {
    title: 'Full Stack Engineer',
    company: 'NextGen Systems',
    city: 'Chicago, IL',
    minSalary: 115,
    maxSalary: 150,
    postedDate: '25.04.2026',
    workTypes: ['Full-time'],
    level: 'Mid',
    aboutRole: `NextGen Systems is hiring a Full Stack Engineer to work on our core platform. You will be responsible for both frontend and backend development, ensuring seamless integration and high performance.

Our stack is React, Node.js, and MongoDB. We value developers who can take ownership of features from end to end.`,

    requirements: [
      '3+ years of full stack development experience',
      'Strong proficiency in React and Node.js',
      'Experience with NoSQL databases (MongoDB)',
      'Understanding of RESTful API design',
      'Experience with automated testing (Jest, Cypress)',
    ],
    id: 11,
  },
  {
    title: 'Lead Software Architect',
    company: 'Enterprise Solutions',
    city: 'New York, NY',
    minSalary: 180,
    maxSalary: 220,
    postedDate: '13.04.2026',
    workTypes: ['Full-time'],
    level: 'Lead',
    aboutRole: `We are seeking a Lead Software Architect to define the technical vision and architecture for our enterprise applications. You will make high-level design choices, dictate technical standards, and lead a team of senior engineers.

This role requires deep technical expertise, strategic thinking, and excellent leadership capabilities.`,

    requirements: [
      '10+ years of software engineering experience',
      'Proven track record of designing scalable, distributed systems',
      'Expertise in multiple programming languages and paradigms',
      'Strong understanding of cloud architecture and microservices',
      'Excellent communication and mentoring skills',
    ],
    id: 12,
  },
]

export { jobsList }
