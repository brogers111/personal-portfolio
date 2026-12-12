import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowUpRightFromSquare } from '@fortawesome/free-solid-svg-icons'
import { useState } from 'react'

// Project Photos
import ofcaOne from '../assets/project-photos/ofca-1.png'
import ofcaTwo from '../assets/project-photos/ofca-2.png'
import ofcaThree from '../assets/project-photos/ofca-3.png'
import anchorOne from '../assets/project-photos/anchor-1.png'
import anchorTwo from '../assets/project-photos/anchor-2.png'
import anchorThree from '../assets/project-photos/anchor-3.png'
import inscriptionOne from '../assets/project-photos/inscription-1.png'
import inscriptionTwo from '../assets/project-photos/inscription-2.png'
import inscriptionThree from '../assets/project-photos/inscription-3.png'
import newsOne from '../assets/project-photos/news-1.png'
import newsTwo from '../assets/project-photos/news-2.png'
import newsThree from '../assets/project-photos/news-3.png'
import spotsOne from '../assets/project-photos/spots-1.png'
import spotsTwo from '../assets/project-photos/spots-2.png'
import spotsThree from '../assets/project-photos/spots-3.png'
import futureTroveOne from '../assets/project-photos/futuretrove-1.png'
import futureTroveTwo from '../assets/project-photos/futuretrove-2.png'
import futureTroveThree from '../assets/project-photos/futuretrove-3.png'
import financeflowOne from '../assets/project-photos/financeflow-1.png'
import financeflowTwo from '../assets/project-photos/financeflow-2.png'
import financeflowThree from '../assets/project-photos/financeflow-3.png'
import rentlerSemrush from '../assets/project-photos/rentler-semrush.png'

// Optional case-study photos: drop a file with one of these names into
// src/assets/project-photos/ and it shows up on its card automatically.
const optionalPhotos = import.meta.glob(
  '../assets/project-photos/{amsive-local-seo,lvls-site,turbotenant-ai-brief}.{png,jpg,jpeg,webp}',
  { eager: true, import: 'default' }
) as Record<string, string>
const findPhoto = (name: string) =>
  Object.entries(optionalPhotos).find(([path]) => path.includes(`/${name}.`))?.[1]
const amsivePhoto = findPhoto('amsive-local-seo')
const lvlsPhoto = findPhoto('lvls-site')
const turbotenantPhoto = findPhoto('turbotenant-ai-brief')

function SkillPill({ name }: { name: string }) {
  return (
    <p className="font-dongle text-gray-500 text-2xl bg-gray-200 md:bg-gray-200 rounded-3xl inline px-4 hover:bg-gray-300">
      {name}
    </p>
  )
}

interface ProjectLink {
  label: string
  url: string
}

interface ProjectMetric {
  value: string
  label: string
}

interface ProjectCardProps {
  title: string
  links: ProjectLink[]
  images?: { src: string; alt: string; style: React.CSSProperties; zIndex: number }[]
  evidence?: { src: string; alt: string; caption: string }
  metrics?: ProjectMetric[]
  skills: string[]
  descriptionPoints: string[]
}

function ProjectCard({
  title,
  links,
  images = [],
  evidence,
  metrics = [],
  skills,
  descriptionPoints,
}: ProjectCardProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div className="mt-10 md:mt-4 p-4 border-2 bg-gray-100 rounded-2xl">
      <p className="pb-2 font-dongle text-4xl text-gray-600 leading-none">{title}</p>

      {links.length > 0 && <div className="flex justify-center mb-4 flex-wrap">
        {links.map(({ label, url }) => (
          <a
            key={label}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="font-dongle text-2xl text-gray-400 cursor-pointer-custom inline-flex items-baseline gap-1 px-4"
          >
            {label} <FontAwesomeIcon className="size-[0.6rem]" icon={faArrowUpRightFromSquare} />
          </a>
        ))}
      </div>}

      {metrics.length > 0 && (
        <div className="flex flex-wrap justify-center gap-x-10 gap-y-4 py-4">
          {metrics.map(({ value, label }) => (
            <div key={label} className="text-center">
              <p className="font-bluffolk text-4xl text-gray-600 leading-none">{value}</p>
              <p className="font-dongle text-xl text-gray-400 leading-none pt-1 max-w-[160px]">{label}</p>
            </div>
          ))}
        </div>
      )}

      {evidence && (
        <figure className="pt-2">
          <img src={evidence.src} alt={evidence.alt} className="w-full rounded-2xl shadow-lg bg-white" />
          <figcaption className="pt-2 text-center font-dongle text-xl text-gray-400 leading-none">{evidence.caption}</figcaption>
        </figure>
      )}

      {images.length > 0 && <div className="relative w-full h-[45vw] md:h-[24vw] mx-auto">
        {images.map(({ src, alt, style, zIndex }, i) => {
          const isHovered = hoveredIndex === i
          return (
            <img
              key={i}
              src={src}
              alt={alt}
              className="absolute rounded-2xl shadow-lg cursor-pointer-custom transition-transform duration-300 hover:scale-105"
              style={{
                ...style,
                zIndex: isHovered ? 9999 : zIndex,
              }}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
            />
          )
        })}
      </div>}

      <div className="flex flex-wrap gap-2 justify-center pt-4">
        {skills.map(skill => (
          <SkillPill key={skill} name={skill} />
        ))}
      </div>

      <ul className="px-6 pt-6">
        {descriptionPoints.map((point, i) => (
          <li
            key={i}
            className="font-dongle text-2xl text-gray-600 leading-none list-disc marker:text-gray-200"
          >
            {point}
          </li>
        ))}
      </ul>
    </div>
  )
}

function SkillList({ label, skills, first = false }: { label: string; skills: string[]; first?: boolean }) {
  return (
    <>
      <p className={`font-dongle text-2xl text-gray-400 ${first ? '' : 'pt-4'}`}>{label}:</p>
      <div className="flex flex-wrap gap-2">
        {skills.map(skill => <SkillPill key={skill} name={skill} />)}
      </div>
    </>
  )
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <p className="font-dongle text-3xl text-gray-300 pt-10">{children}</p>
}

function Projects() {
  const marketingSkills = [
    "Organic Growth & SEO Strategy", "AEO / GEO (AI Search Visibility)", "Full-Funnel Demand Generation",
    "Team Leadership & Hiring", "AI-Driven Marketing Automation", "Brand, Content & Tone of Voice",
    "Technical SEO", "Local SEO", "Programmatic Content", "Content & Video Strategy",
    "Social & Community (Reddit, YouTube, TikTok, LinkedIn)", "Influencer Marketing", "Event & Field Marketing",
    "Paid Creative & Funnel Analysis", "Acquisition, Expansion & Retention", "Pipeline & Revenue Contribution",
    "CAC & ROI Analysis", "Budget Ownership", "Marketing Analytics & Reporting", "Case Studies & Customer Stories",
    "Cross-Functional Leadership", "Go-to-Market Partnerships", "P&L Ownership",
  ]

  const marketingTools = [
    "Ahrefs", "Semrush", "Screaming Frog", "Google Search Console", "Google Analytics 4", "Google Tag Manager",
    "Looker Studio", "Metabase", "STAT", "Ryte", "BrightLocal", "Meta Ads Manager", "Snapchat Ads",
  ]

  const technicalSkills = [
    "HTML5", "CSS3", "TailwindCSS", "Mantine", "Ant Design", "Material UI", "DaisyUI",
    "JavaScript", "TypeScript", "React", "React Native", "VueJS", "NodeJS", "ExpressJS", "NextJS", "GraphQL",
    "Apollo Server/Client", "Postman", "Prisma ORM", "PostgreSQL", "MongoDB", "Neon", "AWS S3", "Git/GitHub",
    "REST APIs", "Figma", "Adobe XD", "VSCode", "Claude Code", "Open AI GPT-4o", "OpenAI Whisper", "Perplexity", "Resend", 
    "Google OAuth", "Supabase", "Docker", "Vercel", "TestFlight", "Expo Go",
  ]

  const workplaceSkills = [
    "Google Suite", "Adobe Suite", "Microsoft Office", "Jira", "Asana", "ClickUp",
    "Slack", "Discord", "Trello", "Everhour", "Loom", "Userback"
  ]

  const marketingProjects: ProjectCardProps[] = [
    {
      title: "Rentler.com Rebuild & Relaunch",
      links: [
        { label: "Website", url: "https://www.rentler.com/" },
      ],
      metrics: [
        { value: "+245%", label: "keyword rankings" },
        { value: "+110%", label: "organic clicks & impressions" },
        { value: "+34%", label: "landlord listing leads" },
      ],
      evidence: {
        src: rentlerSemrush,
        alt: "Semrush Organic Keywords Trend for Rentler.com showing keyword growth after the October 2026 relaunch",
        caption: "Semrush organic keywords trend, January 2025 to December 2026",
      },
      skills: ["Technical SEO", "Site Architecture", "Content Strategy", "AEO / GEO", "Cross-Functional Leadership", "Semrush", "Google Search Console"],
      descriptionPoints: [
        "Played an instrumental role in the rebuild of Rentler.com, which went live on October 1st, 2026.",
        "Since launch, the site has seen a 245% increase in keyword rankings and a 110% increase in organic clicks and impressions.",
        "Leads from landlords listing their property for rent grew 34%, during the winter offseason trough for rental properties.",
      ]
    },
    {
      title: "AI Marketing Workflows & Automated Reporting (TurboTenant)",
      links: [],
      metrics: [
        { value: "8", label: "brands & websites" },
        { value: "6", label: "person team" },
        { value: "1,000+", label: "paid creatives analyzed" },
      ],
      evidence: turbotenantPhoto ? {
        src: turbotenantPhoto,
        alt: "Automated site health digest showing Ahrefs crawl errors, warnings, and notices over time with the top error-level issues",
        caption: "An automated site health digest from my technical issue monitoring workflow",
      } : undefined,
      skills: ["AI-Driven Marketing Automation", "Metabase", "Marketing Analytics & Reporting", "AEO / GEO"],
      descriptionPoints: [
        "Built and deployed AI workflows used across the company for content briefs, performance tracking, keyword clustering, competitive analysis, technical issue monitoring, industry update alerts, and reporting.",
        "Built Metabase queries and scheduled automations that report on search, AI visibility, and competitor pricing, so leadership can monitor performance without ad hoc requests.",
        "Lets a team of six cover organic growth across eight websites, treating headcount as a last resort.",
      ]
    },
    {
      title: "Search & Local SEO Programs (Amsive)",
      links: [],
      metrics: [
        { value: "30+", label: "campaigns delivered" },
        { value: "+70%", label: "organic traffic" },
        { value: "+107%", label: "conversions" },
      ],
      evidence: amsivePhoto ? {
        src: amsivePhoto,
        alt: "Amsive Google Business Profile showing its New York office and service categories",
        caption: "Amsive's Google Business Profile in local search",
      } : undefined,
      skills: ["Local SEO", "Technical SEO", "Ahrefs", "Semrush", "STAT", "Looker Studio", "GA4"],
      descriptionPoints: [
        "Developed and executed 30+ search and local SEO campaigns for clients in finance, senior living, healthcare, and self-storage.",
        "Increased organic traffic by 70% and conversions by 107% within 12 months.",
        "Delivered monthly KPI reporting and partnered with cross-functional teams on on-page and technical SEO.",
      ]
    },
    {
      title: "LVLS Sportswear: Bootstrap to Exit",
      links: [],
      metrics: [
        { value: "5 yrs", label: "founder & operator" },
        { value: "1", label: "exit to private equity" },
      ],
      evidence: lvlsPhoto ? {
        src: lvlsPhoto,
        alt: "The LVLS Sportswear website homepage",
        caption: "The LVLS Sportswear website",
      } : undefined,
      skills: ["P&L Ownership", "Paid Social", "Influencer Marketing", "Event Marketing", "Product Design", "Brand Building"],
      descriptionPoints: [
        "Bootstrapped a consumer sportswear brand, owning product design, social content, influencer management, paid media (Meta & Snapchat), events, patents, and the website.",
        "Ran booths at sporting events and learned which events move product and which only look busy.",
        "Successfully exited in 2024, selling to Halifax West, a private equity firm based in Los Angeles.",
      ]
    },
  ]

  const projects = [
    {
      title: "FutureTrove Application",
      links: [
        { label: "Website", url: "https://futuretrove.com/" },
        { label: "GitHub", url: "https://github.com/brogers111/futuretrove-api" },
      ],
      images: [
        { src: futureTroveOne, alt: "FutureTrove Application Screenshot", style: { top: 0, left: 0, width: '60%' }, zIndex: 30 },
        { src: futureTroveTwo, alt: "FutureTrove Application Screenshot", style: { top: '4vw', left: '20%', width: '60%' }, zIndex: 20 },
        { src: futureTroveThree, alt: "FutureTrove Application Screenshot", style: { top: '8vw', left: '40%', width: '60%' }, zIndex: 10 }
      ],
      skills: ["React Native", "NextJS", "TailwindCSS", "Figma", "Expo Go", "Prisma ORM", "TestFlight", "Claude Code", "OpenAI Whisper"],
      descriptionPoints: [
        "Built full-stack iOS mobile application using React Native and Expo for cross-platform compatibility, implementing responsive UI components with custom design system following Figma specifications to ensure visual consistency across authenticated user flows.",
        "Architected RESTful API backend using NextJS with PostgreSQL and Prisma ORM for type-safe database operations, integrating AWS S3 for video storage, OpenAI Whisper API for speech-to-text transcription, and Resend for transactional email delivery.",
        "Implemented automated processing pipelines that generate AI-powered annual life summaries using OpenAI API (GPT-4o) with customized prompt engineering for narrative generation and thematic analysis."
      ]
    },
    {
      title: "FinanceFlow Application",
      links: [
        { label: "Website", url: "https://financeflow-seven-sigma.vercel.app/" },
        { label: "GitHub", url: "https://github.com/brogers111/financeflow/" },
      ],
      images: [
        { src: financeflowOne, alt: "FinanceFlow Application Screenshot", style: { top: 0, left: 0, width: '60%' }, zIndex: 30 },
        { src: financeflowTwo, alt: "FinanceFlow Application Screenshot", style: { top: '4vw', left: '20%', width: '60%' }, zIndex: 20 },
        { src: financeflowThree, alt: "FinanceFlow Application Screenshot", style: { top: '8vw', left: '40%', width: '60%' }, zIndex: 10 }
      ],
      skills: ["React", "TypeScript", "NextJS", "TailwindCSS", "Neon", "Vercel", "Prisma ORM", "Figma", "Google OAuth", "Claude Code"],
      descriptionPoints: [
        "Architected and deployed a full-stack finance platform using Next.js, TypeScript, and Prisma ORM with PostgreSQL, implementing secure user authentication with Google Cloud OAuth. And GraphQL APIs with Apollo Server for data fetching and real-time insights",
        "Designed and built interactive data visualizations using Recharts to display net worth history, monthly balance flow, and expense breakdowns by category, with forward-fill algorithms for historical account snapshots and investment portfolio tracking",
        "Built automated PDF bank statement parsing for intelligent transaction categorization, creating seamless uploads that reduced manual data entry by 90% while maintaining data accuracy"
      ]
    },
    {
      title: "Oregon Fire Chief's Association Application (OFCA)",
      links: [
        { label: "Website", url: "https://ofca.org/" },
        { label: "GitHub", url: "https://github.com/ofca-apps/ofca-training-app" },
        { label: "Figma", url: "https://www.figma.com/design/NMs8PZ4iAELEgsIClF8lm0/OFCA-Platform-Externship?node-id=10-912&t=jRUj8KhvQlVECC3k-0" }
      ],
      images: [
        { src: ofcaOne, alt: "OFCA Application Screenshot", style: { top: 0, left: 0, width: '60%' }, zIndex: 30 },
        { src: ofcaTwo, alt: "OFCA Application Screenshot", style: { top: '4vw', left: '20%', width: '60%' }, zIndex: 20 },
        { src: ofcaThree, alt: "OFCA Application Screenshot", style: { top: '8vw', left: '40%', width: '60%' }, zIndex: 10 }
      ],
      skills: ["React", "GraphQL", "Apollo Client", "TailwindCSS", "Ant Design", "Figma", "Jira", "Discord", "GitHub"],
      descriptionPoints: [
        "Built responsive React components styled with Tailwind CSS and Ant Design, following a Figma design file to ensure UI consistency and accessibility across user roles and authenticated vs. non-authenticated screens.",
        "Integrated GraphQL and Apollo Client to manage frontend data queries and mutations, while using Keystone CMS to structure and interact with the backend database.",
        "Collaborated with OFCA developers and stakeholders via Jira, Discord, Zoom, and GitHub with a team of 12+ developers, using agile sprints to deliver scalable, maintainable features that improved workflow efficiency and user experience."
      ]
    },
    {
      title: "Anchor Application",
      links: [
        { label: "Website", url: "https://anchor.turtle-o.tech/" },
        { label: "GitHub", url: "https://github.com/mtourtelot/anchor" },
        { label: "Figma", url: "https://www.figma.com/design/3QBT97hJAlTZAg96hzKdyQ/Anchor?node-id=0-1&t=rcPg1plz4tlmNleX-0" }
      ],
      images: [
        { src: anchorOne, alt: "Anchor Project Screenshot 1", style: { top: 0, left: 0, width: '60%' }, zIndex: 30 },
        { src: anchorTwo, alt: "Anchor Project Screenshot 2", style: { top: '4vw', left: '20%', width: '60%' }, zIndex: 20 },
        { src: anchorThree, alt: "Anchor Project Screenshot 3", style: { top: '8vw', left: '40%', width: '60%' }, zIndex: 10 }
      ],
      skills: ["TypeScript", "SQL", "Supabase", "TanStack Router", "Mantine", "Figma", "Storybook"],
      descriptionPoints: [
        "Co-designed app UI/UX in Figma and implemented core frontend components using Mantine, TypeScript, and TanStack Router, with Supabase for auth and SQL data management.",
        "Led onboarding flow development and contributed to scalable component architecture with Vite and ESLint.",
        "Built a shared Storybook component library to streamline collaboration and ensure consistency across future project iterations."
      ]
    },
    {
      title: "Inscription Application",
      links: [
        { label: "GitHub", url: "https://github.com/orgs/InscriptionAI/repositories" },
        { label: "Figma", url: "https://www.figma.com/design/Xos2oqgNFYlsrHpiMmGvbv/Inscription-App?node-id=1-2&p=f&t=bBo3qJhQ9nBqP2ll-0" }
      ],
      images: [
        { src: inscriptionOne, alt: "Inscription Project Screenshot 1", style: { top: 0, left: 0, width: '60%' }, zIndex: 30 },
        { src: inscriptionTwo, alt: "Inscription Project Screenshot 2", style: { top: '4vw', left: '20%', width: '60%' }, zIndex: 20 },
        { src: inscriptionThree, alt: "Inscription Project Screenshot 3", style: { top: '8vw', left: '40%', width: '60%' }, zIndex: 10 }
      ],
      skills: ["VueJS", "OpenAI API", "Perplexity API", "Twilio", "ElevenLabs", "GraphQL", "Deepgram", "Figma", "AWS", "Neon"],
      descriptionPoints: [
        "Led a team of 3 engineers to develop a desktop and mobile application, built in VueJS, designed to allow entrepreneurs to seamlessly document their business journey and receive data and insights based on the content of their entries.",
        "Data collection, summarization, and analysis using OpenAI API (GPT-4o), Perplexity AI API, Twilio, ElevenLabs, GraphQL, and Deepgram (speech-to-text).",
        "User authentication and data storage with AWS and Neon."
      ]
    },
    {
      title: "News Explorer Application",
      links: [
        { label: "GitHub", url: "https://github.com/brogers111/news_explorer" },
        { label: "Figma", url: "https://www.figma.com/design/3ottwMEhlBt95Dbn8dw1NH/Your-Final-Project?node-id=0-1&p=f&t=aJDmW53ntGnF3CJ2-0" }
      ],
      images: [
        { src: newsOne, alt: "News Explorer Project Screenshot 1", style: { top: 0, left: 0, width: '60%' }, zIndex: 30 },
        { src: newsTwo, alt: "News Explorer Project Screenshot 2", style: { top: '4vw', left: '20%', width: '60%' }, zIndex: 20 },
        { src: newsThree, alt: "News Explorer Project Screenshot 3", style: { top: '8vw', left: '40%', width: '60%' }, zIndex: 10 }
      ],
      skills: ["HTML5", "CSS3", "JavaScript", "React", "News API", "NodeJS", "ExpressJS", "JWTs", "MongoDB", "Postman", "Bcrypt", "Celebrate", "CORS", "Winston"],
      descriptionPoints: [
        "The News Explorer application provides users with the ability to search for all the news articles over the past week based on a chosen keyword using the News API. A user is also able to sign up, log in, log out, save articles, and access those saved articles if logged in.",
        "Frontend built with Semantic HTML5, CSS3, JavaScript, React, and the News API to pull recent news articles based on the user's search request.",
        "Backend built with NodeJS, ExpressJS, JWTs, MongoDB, Postman, Bcrypt, Celebrate, CORS, and Winston to allow users to login and save interesting articles to their own unique profiles."
      ]
    },
    {
      title: "SPOTS Application",
      links: [
        { label: "Demo", url: "https://drive.google.com/file/d/1-oEg8NBMb1xg5lhtA5YEGWZHWFxISQF6/view?usp=sharing" },
        { label: "GitHub", url: "https://github.com/brogers111/se_project_spots" },
        { label: "Figma", url: "https://www.figma.com/design/1qCS9RkiKiVquBhpOJqjZ0/Sprint-5-Project--Spots?node-id=0-1&p=f&t=AuGsRO0xBtxR5OTR-0" }
      ],
      images: [
        { src: spotsOne, alt: "SPOTS Project Screenshot 1", style: { top: 0, left: 0, width: '60%' }, zIndex: 30 },
        { src: spotsTwo, alt: "SPOTS Project Screenshot 2", style: { top: '4vw', left: '20%', width: '60%' }, zIndex: 20 },
        { src: spotsThree, alt: "SPOTS Project Screenshot 3", style: { top: '8vw', left: '40%', width: '60%' }, zIndex: 10 }
      ],
      skills: ["HTML5", "CSS3", "Flexbox", "Responsive Design", "Media Queries", "JavaScript", "Figma"],
      descriptionPoints: [
        "The Spots application allows users to create profiles and upload their own unique photos of places or experiences that they'd want to share with others.",
        "Users are able to toggle modals to edit their profile name and description, upload more photos with a URL and caption, delete photos, and preview existing posts.",
        "Built with Semantic HTML5, CSS3, Flexbox, Responsive Design, Media Queries, and JavaScript.",
      ]
    }
  ]

  return (
    <>
      {/* Desktop Projects */}
      <div className="px-4 py-4 md:px-20 md:py-20">
        <div>
          <p className="font-dongle text-3xl text-gray-300">REVIEW MY</p>
          <h1 className="font-bluffolk text-6xl md:text-8xl whitespace-nowrap text-gray-600">PROJECTS</h1>
        </div>

        <SectionLabel>SKILLS:</SectionLabel>
        <SkillList label="MARKETING & LEADERSHIP" skills={marketingSkills} first />
        <SkillList label="MARKETING & ANALYTICS TOOLS" skills={marketingTools} />
        <SkillList label="TECHNICAL" skills={technicalSkills} />
        <SkillList label="WORKPLACE" skills={workplaceSkills} />

        <div className="border-b-2 border-gray-200 pt-10"></div>

        <SectionLabel>MARKETING & GROWTH:</SectionLabel>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {marketingProjects.map((project, i) => (
            <ProjectCard key={i} {...project} />
          ))}
        </div>

        <div className="border-b-2 border-gray-200 pt-10"></div>

        <SectionLabel>SOFTWARE & PRODUCT:</SectionLabel>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {projects.map((project, i) => (
            <ProjectCard key={i} {...project} />
          ))}
        </div>
      </div>
    </>
  )
}

export default Projects
