import Image from "next/image"
import Link from "next/link"
import { type Blog, formatDate } from "@/lib/mock-data"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface BlogCardProps {
  blog: Blog
  featured?: boolean
}

export function BlogCard({ blog, featured = false }: BlogCardProps) {
  return (
    <Link href={`/blog/${blog.slug}`} className="group block">
      <article
        className={cn(
          "overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:border-foreground/20 hover:shadow-lg",
          featured && "md:flex md:flex-row"
        )}
      >
        <div
          className={cn(
            "relative aspect-[16/10] overflow-hidden",
            featured && "md:aspect-auto md:w-1/2"
          )}
        >
          <Image
            src={blog.coverImage}
            alt={blog.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <div
          className={cn("flex flex-col gap-3 p-5", featured && "md:w-1/2 md:p-8")}
        >
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="text-xs font-medium">
              {blog.category}
            </Badge>
            <span className="text-xs text-muted-foreground">{blog.readTime}</span>
          </div>
          <h2
            className={cn(
              "font-semibold leading-tight text-foreground transition-colors group-hover:text-accent",
              featured ? "text-2xl" : "text-lg"
            )}
          >
            {blog.title}
          </h2>
          <p className="line-clamp-2 text-sm text-muted-foreground">
            {blog.excerpt}
          </p>
          <div className="mt-auto flex items-center gap-3 pt-4">
            <div className="relative h-8 w-8 overflow-hidden rounded-full">
              <Image
                src={blog.author.avatar}
                alt={blog.author.name}
                fill
                className="object-cover"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-medium">{blog.author.name}</span>
              <span className="text-xs text-muted-foreground">
                {blog.publishedAt ? formatDate(blog.publishedAt) : formatDate(blog.createdAt)}
              </span>
            </div>
          </div>
        </div>
      </article>
    </Link>
  )
}
