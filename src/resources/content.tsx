import {
  About,
  BackToTop,
  Blog,
  Gallery,
  Home,
  Newsletter,
  Person,
  Social,
  Work,
  Search,
  Footer,
} from "@/types";
import { Line, Row, Text } from "@once-ui-system/core";

const person: Person = {
  firstName: "NGUYÊN",
  lastName: "TRẦN",
  name: `TRẦN NGỌC KHÔI NGUYÊN`,
  role: "SOC INTERN",
  avatar: "/images/avatar.jpg",
  email: "tranngockhoinguyen05@gmail.com",
  location: "Asia/Ho_Chi_Minh", // Expecting the IANA time zone identifier, e.g., 'Europe/Vienna'
  languages: ["English", "Vietnamese"], // optional: Leave the array empty if you don't want to display languages
  locale: "en", // BCP 47 language tag for the HTML lang attribute, e.g., 'en', 'ja', 'zh-TW'
};
const newsletter: Newsletter = {
  display: true,
  title: <>Subscribe to {person.firstName}'s Newsletter</>,
  description: <>My weekly newsletter about creativity and engineering</>,
};

// The floating button that scrolls back up (features.backToTop in once-ui.config.ts)
const backToTop: BackToTop = {
  label: "Back to top",
};

// Labels of the ⌘K command palette (features.search in once-ui.config.ts). Pages, posts and
// projects use their own labels and titles.
const search: Search = {
  label: "Search",
  sections: {
    pages: "Pages",
    actions: "Actions",
    links: "Links",
  },
  actions: {
    theme: "Switch light or dark theme",
    copyEmail: "Copy email address",
    emailCopied: "Email address copied.",
    rss: "RSS feed",
  },
};

const social: Social = [
  // Links are automatically displayed.
  // Import new icons in /once-ui/icons.ts
  // Set essentials: true for links you want to show on the about page
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/nguyentnk05-soc",
    essential: true,
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/nguyentnk05/",
    essential: true,
  },
  {
    name: "Instagram",
    icon: "instagram",
    link: "https://www.instagram.com/_nguyen.tnk05/",
    essential: false,
  },
  {
    name: "Threads",
    icon: "threads",
    link: "https://www.threads.com/@_nguyen.tnk05",
    essential: true,
  },
  {
    name: "Email",
    icon: "email",
    link: "https://mail.google.com/mail/?view=cm&to=tranngockhoinguyen05@gmail.com",
    essential: true,
  },
];

const footer: Footer = {
  variant: "minimal", // minimal | columns
  // The columns footer lists your enabled pages and social links. These apply to it only:
  localTime: true,
  pages: { display: true, title: "Pages" },
  connect: { display: true, title: "Connect" },
  columns: [],
};

const home: Home = {
  path: "/",
  image: "/images/og/home1.jpg",
  label: "Home",
  title: `${person.name}'s Portfolio`,
  description: `Portfolio website showcasing my work as a ${person.role}`,
  headline: <>Exploring threats, building defenses</>,
  featured: {
    display: true,
    title: (
      <Row gap="12" vertical="center">
        <strong className="ml-4">My Work</strong>{" "}
        <Line background="brand-alpha-strong" vert height="20" />
        <Text marginRight="4" onBackground="brand-medium">
          Projects
        </Text>
      </Row>
    ),
    href: "/work/level-2-network-security-lab",
  },
  subline: (
    <>
      I'm {person.firstName}, a {person.role.toLowerCase()} at{" "}
      <Text as="span" className="font-xl" weight="strong">
        QTSC CyberSec
      </Text>
      , passionate about cybersecurity. I'm exploring both Blue Team and Red
      Team, developing hands-on skills, and building practical projects to
      strengthen my knowledge in information security.
    </>
  ),
  availability: "Open to new projects",
  ticker: [
    "Cybersecurity",
    "Security Operations",
    "Blue Team",
    "Network Security",
    "Threat Analysis",
    "Penetration Testing",
  ],
  contact: {
    title: "Let's connect",
    description:
      "I'm always open to connecting with cybersecurity enthusiasts, sharing knowledge, and exploring new opportunities.",
    links: ["Email", "LinkedIn", "GitHub"],
  },
  // Headings of the gallery and featured posts sections
  galleryMarquee: {
    title: "Gallery",
    linkLabel: "All photos",
  },
  featuredPosts: {
    title: "Writing",
    linkLabel: "All posts",
  },
};

const about: About = {
  path: "/about",
  label: "About",
  title: `About – ${person.name}`,
  description: `Meet ${person.name}, ${person.role} from ${person.location}`,
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: true,
    link: "https://cal.com/nguyen-tran-ebjhso/15min",
  },
  intro: {
    display: true,
    title: "Introduction",
    description: (
      <>
        Nguyen is a Ho Chi Minh City-based IT student at Van Hien University and
        a SOC Intern at QTSC CyberSec. Passionate about cybersecurity, he is
        continuously developing his knowledge in network security, security
        monitoring, and threat analysis. He is also exploring both Blue Team and
        Red Team methodologies to gain practical experience and build a strong
        foundation in Information Security.
      </>
    ),
  },
  work: {
    display: true, // set to false to hide this section
    title: "Work Experience",
    experiences: [
      {
        company: "QTSC CyberSec",
        timeframe: "10/2026 - 12/2026",
        role: "SOC Intern",
        achievements: [
          <>
            Learning and practicing Security Operations Center fundamentals,
            including network traffic analysis and security monitoring.
          </>,
          <>
            Developing practical knowledge of TCP/IP, HTTP Request/Response,
            Wireshark, and security analysis tools.
          </>,
        ],
      },
    ],
  },
  studies: {
    display: true, // set to false to hide this section
    title: "Studies",
    institutions: [
      {
        name: "Van Hien University",
        description: <>Studied Information Security.</>,
      },
    ],
  },
  technical: {
    display: true, // set to false to hide this section
    title: "Technical skills",
    skills: [
      {
        title: "Network Fundamentals",
        description: (
          <>
            Understanding networking fundamentals, TCP/IP, HTTP
            Request/Response, and basic network communication.
          </>
        ),
        tags: [
          {
            name: "TCP/IP",
          },
          {
            name: "HTTP",
            icon: "globe",
          },
        ],
        // optional: leave the array empty if you don't want to display images
        images: [
          {
            src: "/images/projects/project-01/cover-02.jpg",
            alt: "Project image",
            width: 16,
            height: 9,
          },
          {
            src: "/images/projects/project-01/cover-03.jpg",
            alt: "Project image",
            width: 16,
            height: 9,
          },
        ],
      },
      {
        title: "Security Analysis",
        description: (
          <>
            Exploring network traffic analysis, web security testing, and
            hands-on cybersecurity practices.
          </>
        ),
        tags: [
          {
            name: "Wireshark",
          },
          {
            name: "Burp Suite",
          },
        ],
        // optional: leave the array empty if you don't want to display images
        images: [
          {
            src: "/images/projects/project-01/cover-04.jpg",
            alt: "Project image",
            width: 16,
            height: 9,
          },
        ],
      },
      {
        title: "Security Operations",
        description: (
          <>
            Learning SOC workflows, security monitoring, threat detection, and
            incident response fundamentals.
          </>
        ),
        tags: [
          {
            name: "SOC",
          },
          {
            name: "Blue Team",
          },
          {
            name: "TryHackMe",
          },
        ],
        // optional: leave the array empty if you don't want to display images
        images: [
          {
            src: "/images/projects/project-01/cover-04.jpg",
            alt: "Project image",
            width: 16,
            height: 9,
          },
        ],
      },
      {
        title: "Web & Edge Hardening",
        description: (
          <>
            Configured Cloudflare WAF, Full (strict) TLS, HTTP Security Headers,
            and strict Content-Security-Policy (CSP) for Next.js production
            deployments.
          </>
        ),
        tags: [
          { name: "Cloudflare" },
          { name: "CSP & Headers" },
          { name: "Next.js" },
          { name: "TLS 1.3" },
        ],
        images: [
          {
            src: "/images/projects/project-01/cover-05.jpg",
            alt: "Defense-in-Depth Hardening Dashboard",
            width: 16,
            height: 9,
          },
        ],
      },
    ],
  },
};

const blog: Blog = {
  path: "/blog",
  label: "Blog",
  title: "Cybersecurity Notes & Insights",
  description: `Exploring cybersecurity, network security, SOC operations, and hands-on learning by ${person.name}`,
  // Create new blog posts by adding a new .mdx file to app/blog/posts
  // All posts will be listed on the /blog route
  // Contents list above posts and projects on phones (features.mobileToc)
  mobileToc: {
    title: "On this page",
  },
  // The offer to jump back into a post or project (features.resumeReading)
  resumeReading: {
    prompt: "Pick up where you left off?",
    action: "Continue",
  },
  // The toolbar for sharing a selected passage of a post or project (features.quoteShare)
  quoteShare: {
    toolbar: "Share quote",
    shareOn: (platform) => `Share quote on ${platform}`,
    copy: "Copy quote",
    copied: "Quote copied to clipboard",
    copyFailed: "Couldn't copy the quote",
    hint: "Quote selected. Press Tab to share it.",
  },
  // Topic chips above the blog listing (features.tagFilter)
  tagFilter: {
    all: "All",
    label: "Filter posts by topic",
    results: (count, tag) =>
      `${count} ${count === 1 ? "post" : "posts"} about ${tag}`,
  },
  // The line under a post's title, next to its date
  postMeta: {
    updated: "Updated",
    readingTime: (minutes) => `${minutes} min read`,
  },
  // Read counts beside the date on posts and projects (features.viewCounts)
  viewCounts: {
    reads: (formatted, count) =>
      `${formatted} ${count === 1 ? "read" : "reads"}`,
  },
  // The like button on posts and projects (features.likes)
  likes: {
    label: (count, kind) =>
      `Like this ${kind}, ${count} ${count === 1 ? "like" : "likes"}`,
  },
  // Images in posts and projects that open in the photo viewer (features.imageZoom).
  // The viewer's own text is in gallery.viewer.labels
  imageZoom: {
    open: (alt) => (alt ? `View larger: ${alt}` : "View image larger"),
  },
};

const work: Work = {
  path: "/work",
  label: "Work",
  title: `Cybersecurity Projects – ${person.name}`,
  description: `Hands-on cybersecurity labs, security research, and technical projects by ${person.name}`,
  // Create new project pages by adding a new .mdx file to app/blog/posts
  // All projects will be listed on the /home and /work routes
  // Posts a project lists under `related`, and the card back on each post (features.relatedWriting)
  relatedWriting: {
    title: "Related writing",
    fromProject: "From the project",
  },
  // Links to the previous and next project (features.projectNavigation)
  projectNavigation: {
    label: "More projects",
    previous: "Previous project",
    next: "Next project",
  },
};

const gallery: Gallery = {
  path: "/gallery",
  label: "Gallery",
  title: `Photo gallery – ${person.name}`,
  description: `A photo collection by ${person.name}`,
  // Shown by search engines with each photo. year is the photo's year, or the current one
  copyrightNotice: (year) => `© ${year} ${person.name}`,
  // The full-screen viewer a photo opens in. Set display: false to enlarge one photo at a time instead
  viewer: {
    display: true,
    // ?photo=<file name> in the address bar, so a link opens that photo
    deepLink: true,
    // false serves the original files instead of resized copies (saves Vercel image quota)
    optimizeImages: true,
    labels: {
      dialog: "Photo viewer",
      open: (alt) => `View ${alt}`,
      close: "Close photo viewer",
      previous: "Previous photo",
      next: "Next photo",
      counter: (current, total) => `Photo ${current} of ${total}`,
      error: "Couldn't load this photo",
      retry: "Try again",
    },
  },
  // Images by https://lorant.one
  // These are placeholder images, replace with your own
  // Thumbnails keep each photo's proportions. Add orientation: "horizontal" or "vertical"
  // to crop one to 16 / 9 or 3 / 4 instead
  images: [
    {
      src: "/images/gallery/horizontal-1.jpg",
      alt: "image",
      // Optional: a name and year, for the caption, the viewer and search engines
      title: "Mountains above the clouds",
      year: "2024",
    },
    {
      src: "/images/gallery/vertical-4.jpg",
      alt: "image",
      title: "A ridge in the snow",
    },
    {
      src: "/images/gallery/horizontal-3.jpg",
      alt: "image",
      title: "A peak in the clouds",
    },
    {
      src: "/images/gallery/vertical-1.jpg",
      alt: "image",
      title: "A cabin in winter",
    },
    {
      src: "/images/gallery/vertical-2.jpg",
      alt: "image",
      title: "Last light on the rocks",
    },
    {
      src: "/images/gallery/horizontal-2.jpg",
      alt: "image",
      title: "Mountains at dusk",
    },
    {
      src: "/images/gallery/horizontal-4.jpg",
      alt: "image",
      title: "Three towers",
    },
    {
      src: "/images/gallery/vertical-3.jpg",
      alt: "image",
      title: "A frozen clearing",
    },
  ],
};

export {
  person,
  social,
  newsletter,
  backToTop,
  home,
  about,
  blog,
  work,
  gallery,
  search,
  footer,
};
