import Link from "next/link"
import { ArrowRight, Feather, Zap, Shield, Globe } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"

const features = [
  {
    icon: Zap,
    title: "AI-Powered Writing",
    description: "Generate drafts, improve your writing, and get suggestions powered by advanced AI models.",
  },
  {
    icon: Shield,
    title: "Secure & Reliable",
    description: "Your content is protected with enterprise-grade security and automatic backups.",
  },
  {
    icon: Globe,
    title: "Global Reach",
    description: "Publish to a worldwide audience with built-in SEO optimization and fast delivery.",
  },
]

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      
      <main className="flex-1">
        {/* Hero */}
        <section className="border-b border-border bg-card">
          <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary">
                <Feather className="h-8 w-8 text-primary-foreground" />
              </div>
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">About Inkwell</h1>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                Inkwell is a modern blog content management system designed for creators who want 
                to focus on writing, not wrestling with technology. Powered by AI, built for humans.
              </p>
            </div>
          </div>
        </section>

        {/* Mission */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Our Mission</h2>
            <div className="mt-6 space-y-4 text-muted-foreground">
              <p>
                We believe that everyone has a story worth sharing. Our mission is to remove the 
                barriers between your ideas and your audience by providing tools that are powerful 
                yet simple to use.
              </p>
              <p>
                Whether you&apos;re a seasoned blogger or just starting out, Inkwell gives you the 
                features you need to create compelling content that resonates with your readers.
              </p>
              <p>
                By integrating artificial intelligence into the writing process, we help you 
                overcome writer&apos;s block, improve your prose, and publish with confidence.
              </p>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="border-y border-border bg-secondary/30">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <h2 className="mb-12 text-center text-2xl font-bold tracking-tight sm:text-3xl">
              Why Choose Inkwell?
            </h2>
            <div className="grid gap-8 sm:grid-cols-3">
              {features.map((feature) => (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-border bg-card p-6 text-center"
                >
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Built by Creators, for Creators</h2>
            <p className="mt-6 text-muted-foreground">
              Our team is made up of writers, designers, and engineers who understand the 
              challenges of content creation. We use Inkwell ourselves every day, and we&apos;re 
              constantly improving it based on our own needs and your feedback.
            </p>
          </div>
        </section>

        {/* CTA */}
        <section className="border-t border-border bg-card">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Ready to Start Your Journey?
              </h2>
              <p className="mt-4 text-muted-foreground">
                Explore our blog to see what&apos;s possible with Inkwell, or dive into the admin 
                dashboard to experience it firsthand.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Button asChild size="lg" className="gap-2">
                  <Link href="/blogs">
                    Explore Blogs
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="/admin/login">Try the Dashboard</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
