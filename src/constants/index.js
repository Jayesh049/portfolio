import {
    eatfit,
    logo,
    logo1,
    mobile,
    backend,
    creator,
    kuviba,
    web,
    javascript,
    typescript,
    html,
    css,
    reactjs,
    redux,
    tailwind,
    nodejs,
    mongodb,
    git,
    figma,
    docker,
    meta,
    starbucks,
    tesla,
    shopify,
    carrent,
    jobit,
    tripguide,
    threejs,
    rb,
    gen
  } from "../assets";
  
  export const navLinks = [
    {
      id: "about",
      title: "About",
    },
    {
      id: "tech",
      title: "Skills",
    },
    {
      id: "work",
      title: "Work",
    },
    {
      id: "experience",
      title: "Experience",
    },
    {
      id: "contact",
      title: "Contact",
    },
  ];

  /** Quick links for recruiters (also used in Contact). */
  const socialLinks = [
    {
      label: "Email",
      href: "mailto:jayesh.singh431@gmail.com",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/singhkjayesh/",
    },
    {
      label: "GitHub",
      href: "https://github.com/Jayesh049",
    },
    {
      label: "Resume (PDF)",
      href: "/Resume.pdf",
    },
  ];
  
  const services = [
    {
      title: "Web Developer",
      icon: web,
      resumeSkills: [
        "HTML, CSS, JavaScript",
        "WordPress & PHP (custom themes, plugins)",
        "Express.js & .NET (ASP.NET)",
        "Responsive layouts & cross-browser compatibility",
        "Git, VS Code, Postman",
      ],
    },
    {
      title: "Frontend Developer",
      icon: mobile,
      resumeSkills: [
        "React.js & Next.js",
        "TypeScript & JavaScript",
        "HTML5, CSS3, Tailwind CSS",
        "Redux & component-driven UI",
        "REST API integration & responsive UX",
      ],
    },
    {
      title: "Backend Developer",
      icon: backend,
      resumeSkills: [
        "Node.js, Express.js & Spring Boot (Java)",
        "REST APIs & secure JWT auth (Node + Spring Security)",
        "MySQL, MongoDB, Prisma",
        "Multer (file uploads), Moment.js, MongoDB aggregations",
        "Performance-focused queries & API design",
      ],
    },
    {
      title: "MERN Developer",
      icon: creator,
      resumeSkills: [
        "MongoDB, Express.js, React.js, Node.js",
        "JWT authentication & authorization",
        "Redux & full-stack feature delivery",
        "End-to-end flows: auth, payments, email (e.g. NodeMailer)",
        "Git, Postman, deployment-ready builds",
      ],
    },
  ];
  
  const technologies = [
    {
      name: "HTML 5",
      icon: html,
    },
    {
      name: "CSS 3",
      icon: css,
    },
    {
      name: "JavaScript",
      icon: javascript,
    },
    {
      name: "TypeScript",
      icon: typescript,
    },
    {
      name: "React JS",
      icon: reactjs,
    },
    {
      name: "Redux Toolkit",
      icon: redux,
    },
    {
      name: "Tailwind CSS",
      icon: tailwind,
    },
    {
      name: "Node JS",
      icon: nodejs,
    },
    {
      name: "MongoDB",
      icon: mongodb,
    },
    {
      name: "Three JS",
      icon: threejs,
    },
    {
      name: "git",
      icon: git,
    },
    {
      name: "figma",
      icon: figma,
    },
    // {
    //   name: "docker",
    //   icon: docker,
    // },
  ];
  
  const experiences = [
    {
      title: "Full-Stack Engineer",
      company_name: "SISL Infotech Pvt. Ltd.",
      icon: logo1,
      iconBg: "#0a0518",
      date: "Feb 2025 – Present",
      points: [
        "Audited enterprise sites and drove 100+ findings to closure by mapping assets/IPs and building dashboards with Angular, Node.js, MySQL, and REST APIs.",
        "Delivered an end-to-end pre-delivery inspection workflow with request lifecycle, verify/reject trails, bulk uploads, and automated reminders.",
        "Shipped a CPG submission/approval process with checklists, approver routing, SLA timers, role-based views, and audit logs; included a role-based bill tracking system (BTS).",
        "Built a reliable internal mail service for notifications with retries, health checks, and standardized logs.",
      ],
    },
    {
      title: "Database Administrator",
      company_name: "iONE IT Solutions Pvt. Ltd.",
      icon: logo,
      iconBg: "#120a28",
      date: "Feb 2024 – Feb 2025",
      points: [
        "Set up Oracle Linux servers and installed/configured Oracle Database with performance and reliability tuning.",
        "Imported client data (impdp), managed backups, and ensured data integrity during migrations.",
        "Created and managed tablespaces to optimize storage and performance.",
        "Performed patching, backup, and recovery using RMAN and configured Oracle Data Guard for disaster recovery.",
      ],
    },
    {
      title: "Software Engineer, Backend Development",
      company_name: "AAL Infotech Pvt. Ltd.",
      icon: backend,
      iconBg: "#151030",
      date: "July 2023 – Dec 2024",
      points: [
        "Developed scalable backend services using Node.js and Spring Boot with MySQL and MongoDB databases.",
        "Built high-performance RESTful APIs using Express.js and Spring Boot, improving efficiency.",
        "Implemented secure authentication using JWT in Node.js and Spring Security with JWT in Java.",
        "Integrated Multer for seamless image uploading in Express.js, ensuring smooth file handling via Postman testing.",
        "Utilized Moment.js for precise date-time manipulation, resolving deprecated format issues and enhancing functionality.",
        "Optimized data retrieval performance using MongoDB aggregation queries for efficient database access.",
      ],
    },
    {
      title: "Web Developer Intern, Full Stack Development",
      company_name: "PepCoding",
      icon: web,
      iconBg: "#2d1b4e",
      date: "October 2021 – April 2022",
      points: [
        "Rectified critical bugs across backend and frontend, boosting performance and user satisfaction by minimizing error reports.",
        "Collaborated with senior developers to build websites using HTML, CSS, and Express.js, increasing development efficiency by 25% and significantly enhancing website functionality and user experience.",
      ],
    },
    {
      title: "Web Developer",
      company_name: "Kuviba",
      icon: kuviba,
      iconBg: "#383E56",
      date: "July 2021 - September 2021",
      points: [
        "Developing and maintaining web applications using PhP and other related technologies.",
        "Collaborating with cross-functional teams including designers and other developers to create high-quality products.",
        "Implementing responsive design and ensuring cross-browser compatibility.",
        "Participating in code reviews and providing constructive feedback to other developers.",
      ],
    },
    // {
    //   title: "React Native Developer",
    //   company_name: "Tesla",
    //   icon: tesla,
    //   iconBg: "#E6DEDD",
    //   date: "Jan 2021 - Feb 2022",
    //   points: [
    //     "Developing and maintaining web applications using React.js and other related technologies.",
    //     "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
    //     "Implementing responsive design and ensuring cross-browser compatibility.",
    //     "Participating in code reviews and providing constructive feedback to other developers.",
    //   ],
    // },
    // {
    //   title: "Web Developer",
    //   company_name: "Shopify",
    //   icon: shopify,
    //   iconBg: "#383E56",
    //   date: "Jan 2022 - Jan 2023",
    //   points: [
    //     "Developing and maintaining web applications using React.js and other related technologies.",
    //     "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
    //     "Implementing responsive design and ensuring cross-browser compatibility.",
    //     "Participating in code reviews and providing constructive feedback to other developers.",
    //   ],
    // },
    // {
    //   title: "Full stack Developer",
    //   company_name: "Meta",
    //   icon: meta,
    //   iconBg: "#E6DEDD",
    //   date: "Jan 2023 - Present",
    //   points: [
    //     "Developing and maintaining web applications using React.js and other related technologies.",
    //     "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
    //     "Implementing responsive design and ensuring cross-browser compatibility.",
    //     "Participating in code reviews and providing constructive feedback to other developers.",
    //   ],
    // },
  ];
  
  const testimonials = [
    {
      testimonial:
        "I thought it was impossible to make a website as beautiful as our product, but Rick proved me wrong.",
      name: "Sara Lee",
      designation: "CFO",
      company: "Kuviba",
      image: "https://randomuser.me/api/portraits/women/4.jpg",
    },
    {
      testimonial:
        "I've never met a web developer who truly cares about their clients' success like Rick does.",
      name: "Chris Brown",
      designation: "CEO",
      company: "DEF Corp",
      image: "https://randomuser.me/api/portraits/men/5.jpg",
    },
    {
      testimonial:
        "After Rick optimized our website, our traffic increased by 50%. We can't thank them enough!",
      name: "Lisa Wang",
      designation: "CTO",
      company: "456 Enterprises",
      image: "https://randomuser.me/api/portraits/women/6.jpg",
    },
  ];
  
  const projects = [
    {
      name: "Eat Fit",
      description:
        "Created a food ordering app that allows user to SignUp|SignIn, view|buy food plans, add|edit review, view their profile.",
      tags: [
        {
          name: "react",
          color: "blue-text-gradient",
        },
        {
          name: "mongodb",
          color: "green-text-gradient",
        },
        {
          name: "express",
          color: "pink-text-gradient",
        },
      ],
      image: eatfit,
      source_code_link: "https://github.com/Jayesh049/FoodApp_Frontend",
      live_deployed_link: "https://foodappfrontend421.netlify.app/"
    },
    {
      name: "Resume Builder",
      description:
        "Resume Builder is a Web Application, that allows user to select a resume template, edit it with their details and download the final resume.",
      tags: [
        {
          name: "react",
          color: "blue-text-gradient",
        },
        {
          name: "redux",
          color: "green-text-gradient",
        },
        {
          name: "firebase",
          color: "pink-text-gradient",
        },
      ],
      image: rb,
      source_code_link: "https://github.com/Jayesh049/ResumeBuilder",
      live_deployed_link: "https://resume-builder-4a981.web.app/"
    },
    {
      name: "Genrich Restaurant",
      description:
        "We have created Genrich Restaurant clone app by using modern UI/UX design",
      tags: [
        {
          name: "reactjs",
          color: "blue-text-gradient",
        },
        {
          name: "UI/UX",
          color: "green-text-gradient",
        },
        {
          name: "JavaScript",
          color: "pink-text-gradient",
        },
      ],
      image: gen,
      source_code_link: "https://github.com/Jayesh049/Gerich_restaurant",
      live_deployed_link: "https://genrchrestaurant421.netlify.app/"

    },
  ];
  
  export { services, technologies, experiences, testimonials, projects, socialLinks };