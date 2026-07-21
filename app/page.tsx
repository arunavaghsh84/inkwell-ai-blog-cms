import Link from "next/link"
import { ArrowRight, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { BlogCard } from "@/components/blog-card"
import { blogs, categories } from "@/lib/mock-data"
import { Badge } from "@/components/ui/badge"

const featuredBlogs = blogs.filter((blog) => blog.featured && blog.status === "published")
const latestBlogs = blogs.filter((blog) => blog.status === "published").slice(0, 6)

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-border bg-card">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-accent/10 via-transparent to-transparent" />
          <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <Badge variant="secondary" className="mb-4 gap-1.5">
                <Sparkles className="h-3 w-3" />
                AI-Powered Blogging
              </Badge>
              <h1 className="text-4xl font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl">
                Write Better Content with the Power of AI
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground text-balance">
                Inkwell is a modern blog CMS that helps you create, manage, and publish 
                beautiful content. Powered by AI to help you write faster and smarter.
              </p>
              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Button asChild size="lg" className="gap-2">
                  <Link href="/blogs">
                    Explore Blogs
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="/about">Learn More</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Blogs */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mb-10 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Featured Posts</h2>
              <p className="mt-2 text-muted-foreground">Handpicked articles we think you&apos;ll love</p>
            </div>
            <Button asChild variant="ghost" className="hidden gap-2 sm:flex">
              <Link href="/blogs">
                View all
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {featuredBlogs.slice(0, 2).map((blog) => (
              <BlogCard key={blog.id} blog={blog} featured />
            ))}
          </div>
        </section>

        {/* Categories */}
        <section className="border-y border-border bg-secondary/30">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            <h2 className="mb-6 text-center text-lg font-semibold">Browse by Category</h2>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {categories.map((category) => (
                <Link
                  key={category}
                  href={`/blogs?category=${encodeURIComponent(category)}`}
                  className="rounded-full border border-border bg-background px-4 py-2 text-sm font-medium transition-colors hover:border-foreground/30 hover:bg-secondary"
                >
                  {category}
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Latest Blogs */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mb-10 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Latest Posts</h2>
              <p className="mt-2 text-muted-foreground">Fresh content from our community</p>
            </div>
            <Button asChild variant="ghost" className="hidden gap-2 sm:flex">
              <Link href="/blogs">
                View all
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {latestBlogs.map((blog) => (
              <BlogCard key={blog.id} blog={blog} />
            ))}
          </div>
          <div className="mt-10 text-center sm:hidden">
            <Button asChild variant="outline" className="gap-2">
              <Link href="/blogs">
                View all posts
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </section>

        {/* CTA Section */}
        <section className="border-t border-border bg-card">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Ready to Start Creating?</h2>
              <p className="mt-4 text-muted-foreground">
                Join thousands of creators using Inkwell to build their audience and share their ideas.
              </p>
              <Button asChild size="lg" className="mt-8 gap-2">
                <Link href="/admin/login">
                  Get Started
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
