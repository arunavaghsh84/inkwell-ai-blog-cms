export interface Blog {
  id: string
  title: string
  slug: string
  excerpt: string
  content: string
  coverImage: string
  category: string
  tags: string[]
  author: {
    name: string
    avatar: string
  }
  status: 'draft' | 'published'
  createdAt: string
  publishedAt: string | null
  readTime: string
  featured: boolean
}

export interface MediaItem {
  id: string
  name: string
  url: string
  type: 'image' | 'video'
  size: string
  uploadedAt: string
}

export const categories = [
  'Technology',
  'Design',
  'Development',
  'AI & Machine Learning',
  'Productivity',
  'Tutorials',
]

export const blogs: Blog[] = [
  {
    id: '1',
    title: 'The Future of AI in Content Creation',
    slug: 'future-of-ai-content-creation',
    excerpt: 'Explore how artificial intelligence is revolutionizing the way we create and consume content in the digital age.',
    content: `
# The Future of AI in Content Creation

Artificial intelligence is transforming every aspect of our digital lives, and content creation is no exception. From generating blog posts to creating stunning visuals, AI tools are becoming indispensable for creators worldwide.

## The Rise of AI Writing Assistants

AI writing assistants have evolved from simple grammar checkers to sophisticated content generators. These tools can now understand context, maintain tone consistency, and even adapt to specific brand voices.

> "AI doesn't replace creativity—it amplifies it." — Industry Expert

### Key Benefits

- **Speed**: Generate drafts in minutes instead of hours
- **Consistency**: Maintain brand voice across all content
- **Scale**: Produce more content without sacrificing quality

## What This Means for Creators

The integration of AI in content creation doesn't spell the end for human writers. Instead, it opens new possibilities for collaboration between human creativity and machine efficiency.

![AI Content Creation](https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=400&fit=crop)

## Looking Ahead

As AI technology continues to advance, we can expect even more sophisticated tools that understand nuance, emotion, and cultural context. The future of content creation is not about choosing between human or AI—it's about leveraging both for maximum impact.
    `,
    coverImage: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=500&fit=crop',
    category: 'AI & Machine Learning',
    tags: ['AI', 'Content', 'Future', 'Technology'],
    author: {
      name: 'Sarah Chen',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    },
    status: 'published',
    createdAt: '2026-04-15T10:00:00Z',
    publishedAt: '2026-04-16T09:00:00Z',
    readTime: '5 min read',
    featured: true,
  },
  {
    id: '2',
    title: 'Building Scalable Design Systems',
    slug: 'building-scalable-design-systems',
    excerpt: 'Learn the principles and practices behind creating design systems that grow with your organization.',
    content: `
# Building Scalable Design Systems

Design systems are the foundation of consistent, efficient product development. When built correctly, they save countless hours and ensure a cohesive user experience across all touchpoints.

## Core Principles

A successful design system is built on three pillars:

1. **Consistency** - Every component follows the same rules
2. **Flexibility** - Components adapt to different contexts
3. **Documentation** - Clear guidelines for implementation

## Component Architecture

The key to scalability is a well-thought-out component architecture. Start with atoms, combine them into molecules, and build organisms that can be assembled into templates.

### Example Structure

\`\`\`
components/
├── atoms/
│   ├── Button
│   ├── Input
│   └── Text
├── molecules/
│   ├── SearchBar
│   └── Card
└── organisms/
    ├── Header
    └── Footer
\`\`\`

## Conclusion

Investing time in building a proper design system pays dividends in the long run. Start small, document everything, and iterate based on feedback from your team.
    `,
    coverImage: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=800&h=500&fit=crop',
    category: 'Design',
    tags: ['Design', 'Systems', 'UI/UX', 'Architecture'],
    author: {
      name: 'Marcus Johnson',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
    },
    status: 'published',
    createdAt: '2026-04-12T14:30:00Z',
    publishedAt: '2026-04-13T08:00:00Z',
    readTime: '7 min read',
    featured: true,
  },
  {
    id: '3',
    title: 'Modern JavaScript Performance Optimization',
    slug: 'modern-javascript-performance',
    excerpt: 'Discover techniques to make your JavaScript applications faster and more efficient.',
    content: `
# Modern JavaScript Performance Optimization

Performance is a feature. In today's competitive landscape, milliseconds matter. Let's explore proven techniques to optimize your JavaScript applications.

## Measuring First

Before optimizing, you need to measure. Use tools like:

- Chrome DevTools Performance tab
- Lighthouse audits
- Web Vitals metrics

## Code Splitting

Don't load everything at once. Split your code into chunks that load on demand.

\`\`\`javascript
const LazyComponent = lazy(() => import('./HeavyComponent'));
\`\`\`

## Memoization

Cache expensive calculations to avoid redundant work.

## Virtual Lists

For long lists, render only what's visible in the viewport.

## Conclusion

Performance optimization is an ongoing process. Start with measurements, make targeted improvements, and always verify your changes had the intended effect.
    `,
    coverImage: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=500&fit=crop',
    category: 'Development',
    tags: ['JavaScript', 'Performance', 'Optimization', 'Web'],
    author: {
      name: 'Alex Rivera',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    },
    status: 'published',
    createdAt: '2026-04-10T09:15:00Z',
    publishedAt: '2026-04-11T10:00:00Z',
    readTime: '6 min read',
    featured: false,
  },
  {
    id: '4',
    title: 'Introduction to Large Language Models',
    slug: 'introduction-large-language-models',
    excerpt: 'A beginner-friendly guide to understanding how LLMs work and their applications.',
    content: `
# Introduction to Large Language Models

Large Language Models (LLMs) have taken the tech world by storm. But what exactly are they, and how do they work?

## What is an LLM?

An LLM is a type of artificial intelligence that has been trained on vast amounts of text data. This training allows it to understand and generate human-like text.

## How They Work

LLMs use a neural network architecture called a Transformer. They predict the next word in a sequence based on all the previous words.

## Applications

- Content generation
- Code assistance
- Translation
- Summarization
- Question answering

## Limitations

While powerful, LLMs have limitations:

- They can generate plausible-sounding but incorrect information
- They don't truly "understand" content
- They reflect biases present in training data

## Getting Started

Many LLMs are available through APIs, making it easy to integrate AI capabilities into your applications.
    `,
    coverImage: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&h=500&fit=crop',
    category: 'AI & Machine Learning',
    tags: ['LLM', 'AI', 'Machine Learning', 'Tutorial'],
    author: {
      name: 'Dr. Emily Watson',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    },
    status: 'published',
    createdAt: '2026-04-08T11:00:00Z',
    publishedAt: '2026-04-09T09:00:00Z',
    readTime: '8 min read',
    featured: false,
  },
  {
    id: '5',
    title: 'The Art of Minimalist Web Design',
    slug: 'art-minimalist-web-design',
    excerpt: 'Less is more. Learn how to create impactful designs by embracing simplicity.',
    content: `
# The Art of Minimalist Web Design

In a world of information overload, minimalist design stands out by doing less. Let's explore the principles that make minimalism so effective.

## Core Principles

1. **White Space** - Give elements room to breathe
2. **Limited Color Palette** - Focus on 2-3 colors
3. **Typography Focus** - Let text do the heavy lifting
4. **Essential Elements Only** - Remove anything that doesn't serve a purpose

## Benefits

- Faster load times
- Better accessibility
- Improved focus
- Timeless aesthetic

## Common Mistakes

- Confusing minimalism with emptiness
- Sacrificing usability for aesthetics
- Being too rigid with rules

## Conclusion

Minimalist design is about intentionality. Every element should earn its place on the page.
    `,
    coverImage: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&h=500&fit=crop',
    category: 'Design',
    tags: ['Design', 'Minimalism', 'UI/UX', 'Web'],
    author: {
      name: 'Lisa Park',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
    },
    status: 'published',
    createdAt: '2026-04-05T16:45:00Z',
    publishedAt: '2026-04-06T10:00:00Z',
    readTime: '4 min read',
    featured: true,
  },
  {
    id: '6',
    title: 'Building Your First API with Next.js',
    slug: 'building-first-api-nextjs',
    excerpt: 'A step-by-step guide to creating robust APIs using Next.js API routes.',
    content: `
# Building Your First API with Next.js

Next.js makes it incredibly easy to build full-stack applications. Let's create a simple but powerful API.

## Setting Up

API routes in Next.js live in the \`app/api\` directory. Each file becomes an endpoint.

## Creating Endpoints

\`\`\`typescript
export async function GET() {
  return Response.json({ message: 'Hello, World!' })
}
\`\`\`

## Handling Different Methods

You can export different functions for different HTTP methods: GET, POST, PUT, DELETE, etc.

## Best Practices

- Validate input data
- Handle errors gracefully
- Use appropriate status codes
- Implement rate limiting

## Conclusion

Next.js API routes provide a powerful and intuitive way to build backend functionality without leaving your frontend codebase.
    `,
    coverImage: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=800&h=500&fit=crop',
    category: 'Development',
    tags: ['Next.js', 'API', 'Tutorial', 'Backend'],
    author: {
      name: 'James Wilson',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
    },
    status: 'published',
    createdAt: '2026-04-03T13:20:00Z',
    publishedAt: '2026-04-04T09:00:00Z',
    readTime: '10 min read',
    featured: false,
  },
  {
    id: '7',
    title: 'Productivity Hacks for Remote Developers',
    slug: 'productivity-hacks-remote-developers',
    excerpt: 'Maximize your output while working from home with these proven strategies.',
    content: `
# Productivity Hacks for Remote Developers

Working from home offers flexibility but comes with unique challenges. Here's how to stay productive.

## Environment Setup

- Dedicated workspace
- Good lighting
- Ergonomic furniture
- Minimal distractions

## Time Management

### The Pomodoro Technique

Work in focused 25-minute sprints with 5-minute breaks.

### Time Blocking

Schedule specific times for different types of work.

## Communication

- Set clear boundaries
- Use async communication when possible
- Have dedicated sync time

## Tools

- Task managers (Linear, Notion)
- Time trackers
- Focus apps

## Self-Care

Don't forget to:
- Take regular breaks
- Exercise
- Maintain work-life boundaries
    `,
    coverImage: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=500&fit=crop',
    category: 'Productivity',
    tags: ['Productivity', 'Remote Work', 'Tips', 'Lifestyle'],
    author: {
      name: 'Nina Patel',
      avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100&h=100&fit=crop',
    },
    status: 'published',
    createdAt: '2026-04-01T08:00:00Z',
    publishedAt: '2026-04-02T09:00:00Z',
    readTime: '5 min read',
    featured: false,
  },
  {
    id: '8',
    title: 'Understanding React Server Components',
    slug: 'understanding-react-server-components',
    excerpt: 'Deep dive into React Server Components and how they change the way we build React applications.',
    content: `
# Understanding React Server Components

React Server Components (RSC) represent a paradigm shift in how we build React applications. Let's explore what they are and why they matter.

## What Are Server Components?

Server Components are React components that render exclusively on the server. They never ship JavaScript to the client.

## Benefits

- Zero bundle size impact
- Direct database access
- Automatic code splitting
- Improved performance

## Client vs Server Components

Use the \`"use client"\` directive to mark client components.

## When to Use What

**Server Components for:**
- Data fetching
- Backend resources
- Static content

**Client Components for:**
- Interactivity
- Browser APIs
- State management

## Conclusion

RSC allows us to build faster, more efficient applications by moving rendering to the server where appropriate.
    `,
    coverImage: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=500&fit=crop',
    category: 'Development',
    tags: ['React', 'Server Components', 'Next.js', 'Tutorial'],
    author: {
      name: 'David Kim',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop',
    },
    status: 'published',
    createdAt: '2026-03-28T10:30:00Z',
    publishedAt: '2026-03-29T09:00:00Z',
    readTime: '9 min read',
    featured: false,
  },
  {
    id: '9',
    title: 'CSS Grid vs Flexbox: When to Use What',
    slug: 'css-grid-vs-flexbox',
    excerpt: 'A practical guide to choosing between CSS Grid and Flexbox for your layouts.',
    content: `
# CSS Grid vs Flexbox: When to Use What

Both CSS Grid and Flexbox are powerful layout tools, but they excel in different scenarios.

## Flexbox: One-Dimensional

Flexbox is ideal for layouts in a single direction (row or column).

**Use for:**
- Navigation bars
- Card layouts (single row)
- Centering content
- Equal height columns

## CSS Grid: Two-Dimensional

Grid shines when you need control over both rows and columns simultaneously.

**Use for:**
- Page layouts
- Image galleries
- Complex dashboards
- Magazine-style layouts

## Combining Both

Often the best approach is using both together—Grid for overall page layout and Flexbox for component-level layouts.

## Conclusion

There's no need to choose one over the other. Learn both and use the right tool for each job.
    `,
    coverImage: 'https://images.unsplash.com/photo-1517134191118-9d595e4c8c2b?w=800&h=500&fit=crop',
    category: 'Development',
    tags: ['CSS', 'Layout', 'Tutorial', 'Web'],
    author: {
      name: 'Maria Garcia',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop',
    },
    status: 'published',
    createdAt: '2026-03-25T14:00:00Z',
    publishedAt: '2026-03-26T09:00:00Z',
    readTime: '6 min read',
    featured: false,
  },
  {
    id: '10',
    title: 'Getting Started with TypeScript',
    slug: 'getting-started-typescript',
    excerpt: 'Everything you need to know to start using TypeScript in your projects.',
    content: `
# Getting Started with TypeScript

TypeScript adds static typing to JavaScript, catching errors before they reach production.

## Why TypeScript?

- Catch errors at compile time
- Better IDE support
- Self-documenting code
- Easier refactoring

## Basic Types

\`\`\`typescript
let name: string = "John";
let age: number = 30;
let isActive: boolean = true;
\`\`\`

## Interfaces

\`\`\`typescript
interface User {
  id: number;
  name: string;
  email?: string;
}
\`\`\`

## Getting Started

1. Install TypeScript
2. Initialize with \`tsc --init\`
3. Configure tsconfig.json
4. Start writing .ts files

## Conclusion

TypeScript has a learning curve, but the benefits far outweigh the initial investment.
    `,
    coverImage: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800&h=500&fit=crop',
    category: 'Tutorials',
    tags: ['TypeScript', 'JavaScript', 'Tutorial', 'Beginner'],
    author: {
      name: 'Robert Brown',
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop',
    },
    status: 'published',
    createdAt: '2026-03-22T09:45:00Z',
    publishedAt: '2026-03-23T09:00:00Z',
    readTime: '7 min read',
    featured: false,
  },
  {
    id: '11',
    title: 'Exploring the Potential of Edge Computing',
    slug: 'exploring-edge-computing',
    excerpt: 'How edge computing is changing the landscape of web applications.',
    content: `
# Exploring the Potential of Edge Computing

Edge computing brings computation closer to the user, reducing latency and improving performance.

## What is Edge Computing?

Instead of routing all requests to a central server, edge computing processes data at locations closer to the end user.

## Benefits

- Reduced latency
- Better reliability
- Lower bandwidth costs
- Improved user experience

## Use Cases

- Personalization
- Authentication
- A/B testing
- Geolocation-based content

## Edge in Practice

Platforms like Vercel and Cloudflare make it easy to deploy edge functions.

## Conclusion

Edge computing is becoming increasingly important for delivering fast, reliable web experiences.
    `,
    coverImage: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=500&fit=crop',
    category: 'Technology',
    tags: ['Edge Computing', 'Performance', 'Infrastructure', 'Web'],
    author: {
      name: 'Sarah Chen',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    },
    status: 'draft',
    createdAt: '2026-04-20T11:00:00Z',
    publishedAt: null,
    readTime: '5 min read',
    featured: false,
  },
  {
    id: '12',
    title: 'The Psychology of User Onboarding',
    slug: 'psychology-user-onboarding',
    excerpt: 'Understanding user psychology to create better onboarding experiences.',
    content: `
# The Psychology of User Onboarding

Great onboarding is about more than tutorials—it's about understanding human psychology.

## First Impressions Matter

Users form opinions about your product within seconds. Make those seconds count.

## Reduce Cognitive Load

Don't overwhelm users with information. Progressive disclosure is key.

## Celebrate Progress

Small wins build momentum. Celebrate each step the user completes.

## Best Practices

- Start with value, not features
- Use progressive disclosure
- Provide escape hatches
- Personalize when possible

## Conclusion

Effective onboarding sets the foundation for long-term user engagement.
    `,
    coverImage: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&h=500&fit=crop',
    category: 'Design',
    tags: ['UX', 'Psychology', 'Onboarding', 'Product'],
    author: {
      name: 'Lisa Park',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
    },
    status: 'draft',
    createdAt: '2026-04-18T15:30:00Z',
    publishedAt: null,
    readTime: '6 min read',
    featured: false,
  },
]

export const mediaItems: MediaItem[] = [
  {
    id: '1',
    name: 'hero-image.jpg',
    url: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=500&fit=crop',
    type: 'image',
    size: '2.4 MB',
    uploadedAt: '2026-04-15T10:00:00Z',
  },
  {
    id: '2',
    name: 'design-system.jpg',
    url: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=800&h=500&fit=crop',
    type: 'image',
    size: '1.8 MB',
    uploadedAt: '2026-04-12T14:30:00Z',
  },
  {
    id: '3',
    name: 'code-editor.jpg',
    url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=500&fit=crop',
    type: 'image',
    size: '2.1 MB',
    uploadedAt: '2026-04-10T09:15:00Z',
  },
  {
    id: '4',
    name: 'ai-brain.jpg',
    url: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&h=500&fit=crop',
    type: 'image',
    size: '1.5 MB',
    uploadedAt: '2026-04-08T11:00:00Z',
  },
  {
    id: '5',
    name: 'minimal-desk.jpg',
    url: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&h=500&fit=crop',
    type: 'image',
    size: '1.9 MB',
    uploadedAt: '2026-04-05T16:45:00Z',
  },
  {
    id: '6',
    name: 'nextjs-logo.jpg',
    url: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=800&h=500&fit=crop',
    type: 'image',
    size: '0.8 MB',
    uploadedAt: '2026-04-03T13:20:00Z',
  },
  {
    id: '7',
    name: 'remote-work.jpg',
    url: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=500&fit=crop',
    type: 'image',
    size: '2.2 MB',
    uploadedAt: '2026-04-01T08:00:00Z',
  },
  {
    id: '8',
    name: 'react-components.jpg',
    url: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=500&fit=crop',
    type: 'image',
    size: '1.7 MB',
    uploadedAt: '2026-03-28T10:30:00Z',
  },
]

export const adminUser = {
  name: 'Admin User',
  email: 'admin@inkwell.io',
  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
  role: 'Administrator',
}

export const stats = {
  totalBlogs: blogs.length,
  published: blogs.filter(b => b.status === 'published').length,
  drafts: blogs.filter(b => b.status === 'draft').length,
  totalViews: 45892,
  totalReads: 12456,
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

export function getRelatedPosts(currentSlug: string, category: string, limit = 3): Blog[] {
  return blogs
    .filter(blog => blog.slug !== currentSlug && blog.status === 'published')
    .filter(blog => blog.category === category || blog.tags.some(tag => 
      blogs.find(b => b.slug === currentSlug)?.tags.includes(tag)
    ))
    .slice(0, limit)
}
