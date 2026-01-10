import { About, Blog, Gallery, Home, Newsletter, Person, Social, Work } from "@/types";
import { Line, Row, Text } from "@once-ui-system/core";

const person: Person = {
  firstName: "Ivan",
  lastName: "Pupo",
  name: `Ivan Pupo`,
  role: "Georgia Tech OMSCS Student",
  avatar: "/images/avatar.jpg",
  email: "ivanpupo@gatech.edu",
  location: "America/Los_Angeles", // Expecting the IANA time zone identifier, e.g., 'Europe/Vienna'
  languages: ["English"], // optional: Leave the array empty if you don't want to display languages
};

const newsletter: Newsletter = {
  display: false,
  title: <>Subscribe to {person.firstName}'s Newsletter</>,
  description: <>Updates about my projects and research in computer science</>,
};

const social: Social = [
  // Links are automatically displayed.
  // Import new icons in /once-ui/icons.ts
  // Set essentials: true for links you want to show on the about page
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/ivan20203",
    essential: true,
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/ivan-pupo/",
    essential: true,
  },
  {
    name: "LangGecko",
    icon: "globe",
    link: "https://langgecko.com",
    essential: true,
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
    essential: true,
  },
];

const home: Home = {
  path: "/",
  image: "/images/og/home.jpg",
  label: "Home",
  title: `${person.name}'s Portfolio`,
  description: `Portfolio website showcasing my work as a ${person.role}`,
  headline: <>Building full-stack web applications</>,
  featured: {
    display: true,
    title: (
      <Row gap="12" vertical="center">
        <strong className="ml-4">LangGecko</strong>{" "}
        <Line background="brand-alpha-strong" vert height="20" />
        <Text marginRight="4" onBackground="brand-medium">
          Featured project
        </Text>
      </Row>
    ),
    href: "/work/langgecko-bilingual-learning-platform",
  },
  subline: (
    <>
    I'm Ivan, a graduate CS student at <Text as="span" size="xl" weight="strong">Georgia Tech</Text>, passionate about <br /> full-stack development, AI, and cloud technologies.
</>
  ),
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
    display: false,
    link: "https://cal.com",
  },
  intro: {
    display: true,
    title: "Introduction",
    description: (
      <>
        Graduate Computer Science student with experience in making full-stack web applications,
        including development of the LangGecko bilingual learning platform. Experienced in warehouse
        operations and research assistance roles focused on AI-augmented education and smart city
        infrastructure projects. Skilled in web development, Python, data analysis, and cloud technologies.
      </>
    ),
  },
  work: {
    display: true, // set to false to hide this section
    title: "Work Experience",
    experiences: [
      {
        company: "Amazon",
        timeframe: "Nov 2025 - Present",
        role: "Sortation Center Associate",
        achievements: [
          <>
            Sorted, scanned, and stacked packages on pallets using specialized scanning equipment,
            ensuring orders were ready for timely delivery and contributing to efficient warehouse operations.
          </>,
        ],
        images: [],
      },
      {
        company: "Design Intelligence Lab, A4L Project",
        timeframe: "Aug 2025 - Present",
        role: "Research Assistant",
        achievements: [
          <>
            Collaborated with AI-Augmented Architecture for Adult Learning (A4L) team for data
            collection, analysis, and personalization of learning.
          </>,
          <>
            Compiled data from multiple AI assistants and created visualizations, enhancing the
            research team's ability to interpret complex data.
          </>,
          <>
            Leveraged skills in Python and AWS to support data analysis, improving the efficiency
            and accuracy of data processing.
          </>,
          <>
            Implemented AWS Lambda and Step Functions to automate workflows, leading to increased
            processing speeds and reduced manual intervention.
          </>,
        ],
        images: [],
      },
      {
        company: "Smart City Infrastructure, Road Raveling Project",
        timeframe: "Aug 2025 - Present",
        role: "Research Assistant",
        achievements: [
          <>
            Collaborated with the research team to predict the severity of road cracks by reviewing
            images using Python and machine learning algorithms, leading to insightful data for
            infrastructure improvements.
          </>,
          <>
            Utilized Docker, Streamlit, and Python to analyze road severity, improving the accuracy
            of predictions and aiding in infrastructure planning.
          </>,
          <>
            Developed experimental models using VLMs, Sci-kit Learn, and the Segment Anything Model
            to create predictive models for infrastructure assessment, contributing to enhanced
            model accuracy for the project.
          </>,
        ],
        images: [],
      },
      {
        company: "LangGecko",
        timeframe: "Jun 2025 - Present",
        role: "Owner",
        achievements: [
          <>
            Developed full stack software as a service (SaaS) website that allows users to build
            bilingual mp3s.
          </>,
          <>
            Enable users to input text and select desired language for learning, producing PDFs and
            mp3 audio of bilingual interleaved audio.
          </>,
          <>
            Leveraged Next.js, Supabase, Azure, and Stripe to build site.
          </>,
        ],
        images: [],
      },
    ],
  },
  studies: {
    display: true, // set to false to hide this section
    title: "Education",
    institutions: [
      {
        name: "Georgia Institute of Technology",
        description: <>Master of Science, Computer Science (GPA: 4.0) | Nov 2024 – Jun 2027 | Coursework: Advanced Operating Systems, Education Technology</>,
      },
      {
        name: "University of California, Los Angeles",
        description: <>Bachelor of Arts, Economics | Sep 2019 – Jun 2023</>,
      },
    ],
  },
  technical: {
    display: true, // set to false to hide this section
    title: "Technical Skills",
    skills: [
      {
        title: "Full-Stack Development",
        description: (
          <>Building modern web applications with React.js, Next.js, and Node.js. Experienced with TypeScript, JavaScript, HTML, and CSS.</>
        ),
        tags: [
          {
            name: "React.js",
          },
          {
            name: "Next.js",
          },
          {
            name: "TypeScript",
          },
          {
            name: "Node.js",
          },
        ],
        images: [],
      },
      {
        title: "Backend & Data",
        description: (
          <>Proficient in Python, PostgreSQL, and SQL for backend development and data analysis. Experience with Docker and CI/CD pipelines.</>
        ),
        tags: [
          {
            name: "Python",
          },
          {
            name: "PostgreSQL",
          },
          {
            name: "Docker",
          },
          {
            name: "Git",
          },
        ],
        images: [],
      },
      {
        title: "Cloud & AI",
        description: (
          <>Experienced with AWS (Lambda, Step Functions) and Microsoft Azure. Knowledge of machine learning with PyTorch and Scikit-Learn.</>
        ),
        tags: [
          {
            name: "AWS",
          },
          {
            name: "Azure",
          },
          {
            name: "PyTorch",
          },
          {
            name: "C++",
          },
        ],
        images: [],
      },
    ],
  },
};

const blog: Blog = {
  path: "/blog",
  label: "Blog",
  title: "Writing about CS and tech...",
  description: `Read what ${person.name} has been up to recently`,
  // Create new blog posts by adding a new .mdx file to app/blog/posts
  // All posts will be listed on the /blog route
};

const work: Work = {
  path: "/work",
  label: "Work",
  title: `Projects – ${person.name}`,
  description: `Full-stack development and research projects by ${person.name}`,
  // Create new project pages by adding a new .mdx file to app/blog/posts
  // All projects will be listed on the /home and /work routes
};

const gallery: Gallery = {
  path: "/gallery",
  label: "Gallery",
  title: `Photo gallery – ${person.name}`,
  description: `A photo collection by ${person.name}`,
  // Images by https://lorant.one
  // These are placeholder images, replace with your own
  images: [
    {
      src: "/images/gallery/horizontal-1.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-4.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/horizontal-3.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-1.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/vertical-2.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/horizontal-2.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/horizontal-4.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-3.jpg",
      alt: "image",
      orientation: "vertical",
    },
  ],
};

export { person, social, newsletter, home, about, blog, work, gallery };
