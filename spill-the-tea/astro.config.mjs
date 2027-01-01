import starlight from "@astrojs/starlight";
import { defineConfig } from "astro/config";
import starlightBlog from "starlight-blog";

// https://astro.build/config
export default defineConfig({
  integrations: [
    starlight({
      plugins: [starlightBlog()],
      title: "TeaDocs",
      social: {
        github: "https://github.com/philipstubbs13/tea-docs",
        linkedin: "https://www.linkedin.com/in/philipjstubbs/",
        threads: "https://www.threads.net/@philipstubbs13",
        twitter: "https://twitter.com/iamPhilStubbs",
        youtube: "https://www.youtube.com/channel/UCgUxeMdOxRnMIkJZrWYP0wQ",
      },
      sidebar: [
        {
          label: "Welcome",
          items: [
            { label: "About me", link: "/welcome" },
            { label: "Experience", link: "/experience" },
            { label: "Ask me anything", link: "/contact" },
          ],
        },
        {
          label: "Blog",
          items: [{ label: "Posts", link: "/blog" }],
        },
        {
          label: "Technical Writing",
          items: [{ label: "Samples", link: "/technical-writing" }],
        },
        {
          label: "Notes",
          items: [
            { label: "React Compiler", link: "/notes/react-compiler" },
            { label: "React 19 Changes", link: "/notes/react-19-changes" },
            {
              label: "JavaScript 2024 Features",
              link: "/notes/javascript-2024-features",
            },
            {
              label: "Web UX Design for High Converting Websites",
              link: "/notes/web-ux-design-for-high-converting-websites",
            },
            {
              label: "Guide for Launching Your Next Big Idea",
              link: "/notes/guide-for-launching-your-next-big-idea",
            },
            {
              label: "Figma for Developers, v2",
              link: "/notes/figma-for-developers-v2",
            },
            {
              label: "Design Systems with Storybook, v2",
              link: "/notes/design-systems-with-storybook-v2",
            },
            {
              label: "Machine Learning in JavaScript",
              link: "/notes/machine-learning-in-javascript",
            },
            {
              label: "Complete Intro to Computer Science",
              link: "/notes/complete-intro-to-computer-science",
            },
            {
              label: "Client-Side GraphQL with React, v2",
              link: "/notes/client-side-graphql-with-react",
            },
            {
              label: "Server Side GraphQL in Next.js",
              link: "/notes/server-side-graphql-nextjs",
            },
            {
              label: "Headless CMS with Next.js",
              link: "/notes/headless-cms-with-nextjs",
            },
            {
              label: "Intermediatee Next.js",
              link: "/notes/intermediate-nextjs",
            },
            { label: "Prisma", link: "/notes/prisma" },
            {
              label: "Front-End System Design",
              link: "/notes/frontend-system-design",
            },
            {
              label: "Backend Architectures",
              link: "/notes/backend-architectures",
            },
            {
              label: "Professional JS",
              link: "/notes/professional-js-features",
            },
            {
              label: "Last Algorithms Course You'll Need",
              link: "/notes/last-algorithms-course-youll-need",
            },
            {
              label: "JavaScript Design Patterns for Web Apps",
              link: "/notes/javascript-design-patterns-for-web-apps",
            },
            {
              label: "Intro to Containers",
              link: "/notes/intro-to-containers",
            },
            {
              label: "PHP Fundamentals",
              link: "/notes/php-fundamentals",
            },
            {
              label: "Web Security",
              link: "/notes/web-security",
            },
            {
              label: "Java Fundamentals",
              link: "/notes/java-fundamentals",
            },
            {
              label: "Progressive Web Apps",
              link: "/notes/progressive-web-apps",
            },
            {
              label: "Software Developer Success",
              link: "/notes/software-developer-success",
            },
            {
              label: "React Native",
              link: "/notes/react-native",
            },
            {
              label: "Node.js",
              link: "/notes/nodejs",
            },
            {
              label: "Intro to SQLite",
              link: "/notes/intro-to-sqlite",
            },
            {
              label: "Intro to Databases",
              link: "/notes/intro-to-databases",
            },
            {
              label: "Intro to Linux and the Command Line",
              link: "/notes/intro-to-linux-and-the-command-line",
            },
            {
              label: "Developer Productivity",
              link: "/notes/developer-productivity",
            },
            {
              label: "Testing Fundamentals",
              link: "/notes/testing-fundamentals",
            },
            {
              label: "Web Peformance Fundamentals",
              link: "/notes/web-performance-fundamentals",
            },
            {
              label: "Next.js 15",
              link: "/notes/nextjs-15",
            },
            {
              label: "Intro to SQL",
              link: "/notes/intro-to-sql",
            },
            {
              label: "JavaScript and TypeScript monorepos",
              link: "/notes/js-ts-monorepos",
            },
            {
              label: "HTML Email Development",
              link: "/notes/html-email-development",
            },
            {
              label: "SVG Essentials and Animations",
              link: "/notes/svg-essentials-animations",
            },
            {
              label: "Rust Programming Language",
              link: "/notes/rust-programming-language",
            },
            {
              label: "Web Development Project: Personal Portfolio Website",
              link: "/notes/web-development-project-personal-portfolio",
            },
            {
              label: "Getting Started with JavaScript",
              link: "/notes/getting-started-with-javascript",
            },
            {
              label: "Getting a Software Engineering Job",
              link: "/notes/getting-a-software-engineering-job",
            },
            {
              label: "Intro to React",
              link: "/notes/intro-to-react",
            },
            {
              label: "Bare Metal JavaScript",
              link: "/notes/bare-metal-javascript",
            },
            {
              label: "JavaScript First Steps",
              link: "/notes/javascript-first-steps",
            },
            {
              label: "Engineering Management",
              link: "/notes/engineering-management",
            },
            {
              label: "Artificial Intelligence",
              link: "/notes/artificial-intelligence",
            },
            {
              label: "Forms",
              link: "/notes/forms",
            },
            {
              label: "Vue.js",
              link: "/notes/vuejs",
            },
            {
              label: "Intro to Web Development",
              link: "/notes/intro-to-web-development",
            },
            {
              label: "Vim Fundamentals",
              link: "/notes/vim-fundamentals",
            },

            {
              label: "Making TypeScript Stick",
              link: "/notes/making-typescript-stick",
            },
            {
              label: "Professional CSS",
              link: "/notes/professional-css",
            },
            {
              label: "Testing Web Apps With Cypress",
              link: "/notes/testing-web-apps-with-cypress",
            },
            {
              label: "Web Components",
              link: "/notes/web-components",
            },
            {
              label: "Production Grade Angular",
              link: "/notes/production-grade-angular",
            },
            {
              label: "Functional Javascript First Steps",
              link: "/notes/functional-javascript-first-steps",
            },
            {
              label: "Mastering Chrome Developer Tools",
              link: "/notes/mastering-chrome-developer-tools",
            },
            {
              label: "Website Accessibility",
              link: "/notes/web-accessibility",
            },
            {
              label: "Sorting Algorithms",
              link: "/notes/sorting-algorithms",
            },
            {
              label: "Next.js Fundamentals",
              link: "/notes/nextjs-fundamentals-v4",
            },
            {
              label: "Debugging React Apps",
              link: "/notes/debugging-react-apps",
            },
            {
              label: "Signals in React",
              link: "/notes/signals-in-react",
            },
            {
              label: "Intermediate React v6",
              link: "/notes/intermediate-react-v6",
            },
            {
              label: "Go for Professional Developers",
              link: "/notes/go-for-professional-developers",
            },
            {
              label: "Become a VS Code Power User",
              link: "/notes/become-vscode-power-user",
            },
            {
              label: "Fullstack TypeScript",
              link: "/notes/fullstack-typescript",
            },
            {
              label: "Go & Vanilla JS",
              link: "/notes/go-vanillajs",
            },
            {
              label: "State Management at Scale React and Next.js",
              link: "/notes/state-management-at-scale-react",
            },
            {
              label: "Tailwind CSS",
              link: "/notes/tailwind-css-v2",
            },
            {
              label: "React and TypeScript v3",
              link: "/notes/react-typescript-v3",
            },
            {
              label: "React Performance v2",
              link: "/notes/react-performance-v2",
            },
            {
              label: "Getting Started With JavaScript, v3",
              link: "/notes/getting-started-with-javascript-v3",
            },
            {
              label: "TypeScript: From First Steps to Professional",
              link: "/notes/typescript-first-steps",
            },
            {
              label: "Build a Fullstack Next.js App, v4",
              link: "/notes/fullstack-nextjs-app-v4",
            },
            {
              label: "API Design in Node.js, v5",
              link: "/notes/api-design-in-nodejs-v5",
            },
            {
              label:
                "Intermediate Vue: Composition API, Slots & State Management",
              link: "/notes/intermediate-vue",
            },
            {
              label: "TypeScript Monorepos",
              link: "/notes/typescript-monorepos",
            },
            {
              label: "Practical Prompt Engineering",
              link: "/notes/practical-prompt-engineering",
            },
            {
              label: "Developer Productivity",
              link: "/notes/dev-productivity",
            },
            {
              label: "Award Winning Marketing Websites",
              link: "/notes/award-winning-marketing-websites",
            },
            {
              label: "Modern CSS Fundamentals",
              link: "/notes/modern-css-fundamentals",
            },
            {
              label: "Enterprise UI Development",
              link: "/notes/enterprise-ui-development",
            },
            {
              label: "Permission Systems that Scale",
              link: "/notes/permission-systems-that-scale",
            },
            {
              label: "Get Kids into Coding With Scratch",
              link: "/notes/coding-with-scratch",
            },
            {
              label: "JavaScript The Hard Parts",
              link: "/notes/javascript-the-hard-parts",
            },
            {
              label: "Senior Level Frontend Interview Prep",
              link: "/notes/senior-level-frontend-interview-prep",
            },
            {
              label: "Playwright Automated Testing",
              link: "/notes/playwright-automated-testing",
            },
            {
              label: "Tanstack Start & TanStack Query",
              link: "/notes/tanstack-start-query",
            },
            {
              label: "Deploying Web Applications on AWS, v3",
              link: "/notes/deploying-web-applications-aws",
            },
            {
              label: "Typescript in the Age of AI",
              link: "/notes/typescript-in-the-age-of-ai",
            },
            {
              label: "Claude Code",
              link: "/notes/claude-code",
            },
            {
              label: "Frontend Architecture Monoliths to Microfrontends",
              link: "/notes/frontend-architecture-monoliths-to-microfrontends",
            },
            {
              label: "Getting Started With Rails",
              link: "/notes/getting-started-with-rails",
            },
            {
              label: "Svelte and Sveltekit",
              link: "/notes/svelte-sveltekit",
            },
            {
              label: "Agentic Frontend Development",
              link: "/notes/agentic-frontend-development",
            },
            {
              label: "Python for Professional Developers",
              link: "/notes/python-for-professional-developers",
            },
            {
              label: "Own Your AI Stack with Local Models",
              link: "/notes/ai-stack-with-local-models",
            },
            {
              label: "Complete Intro to Databases v2",
              link: "/notes/complete-intro-to-databases-v2",
            },
            {
              label: "Cursor & Claude Code: Professional AI Setup",
              link: "/notes/cursor-claude-code-setup",
            },
            {
              label: "Getting Started With Laravel",
              link: "/notes/getting-started-with-laravel",
            },
            {
              label: "Build a Fullstack App with Codex",
              link: "/notes/fullstack-app-with-codex",
            },
            {
              label: "Intermediate Angular Signals and Dependency Injection",
              link: "/notes/intermediate-angular-signals",
            },
            {
              label: "Practical AI Agent Workflows",
              link: "/notes/ai-agent-workflows",
            },
            {
              label: "State Machines in JavaScript",
              link: "/notes/state-machines-javascript",
            },
            {
              label: "Job Hunting in the Age of AI",
              link: "/notes/job-hunting-in-the-age-of-ai",
            },
            {
              label: "C Fundamentals",
              link: "/notes/c-fundamentals",
            },
            {
              label: "Django Fundamentals",
              link: "/notes/django-fundamentals",
            },
            {
              label: "Advanced Angular",
              link: "/notes/advanced-angular",
            },
            {
              label: "AI Agent Fundamentals",
              link: "/notes/ai-agent-fundamentals",
            },
            {
              label: "Intro to MCP",
              link: "/notes/intro-to-mcp",
            },
            {
              label: "Applied AI Engineering Fundamentals",
              link: "/notes/applied-ai-engineering-fundamentals",
            },
            {
              label: "Harness Engineering & Agent Orchestration",
              link: "/notes/harness-engineering-agent-orchestration",
            },
          ],
        },
      ],
    }),
  ],
});
