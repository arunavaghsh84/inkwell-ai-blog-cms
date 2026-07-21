import Link from "next/link"
import { FileText, FileEdit, Eye, TrendingUp, Plus, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { PageHeader } from "@/components/admin/header"
import { blogs, stats, formatDate } from "@/lib/mock-data"

const recentBlogs = blogs.slice(0, 5)

const statCards = [
  {
    label: "Total Blogs",
    value: stats.totalBlogs,
    icon: FileText,
    change: "+2 this week",
    trend: "up",
  },
  {
    label: "Published",
    value: stats.published,
    icon: Eye,
    change: "85% of total",
    trend: "neutral",
  },
  {
    label: "Drafts",
    value: stats.drafts,
    icon: FileEdit,
    change: "2 pending review",
    trend: "neutral",
  },
  {
    label: "Total Views",
    value: stats.totalViews.toLocaleString(),
    icon: TrendingUp,
    change: "+12% from last month",
    trend: "up",
  },
]

export default function AdminDashboardPage() {
  return (
    <>
      <PageHeader 
        title="Dashboard" 
        description="Welcome back! Here's an overview of your blog."
      />

      {/* Stats Cards */}
      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-border bg-card p-6"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">{stat.label}</span>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </div>
            <p className="mt-2 text-3xl font-bold">{stat.value}</p>
            <p className="mt-1 text-xs text-muted-foreground">{stat.change}</p>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="mb-8 flex flex-wrap gap-3">
        <Button asChild className="gap-2">
          <Link href="/admin/blogs/create">
            <Plus className="h-4 w-4" />
            Create New Blog
          </Link>
        </Button>
        <Button asChild variant="outline" className="gap-2">
          <Link href="/admin/blogs">
            View All Blogs
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </div>

      {/* Recent Blogs Table */}
      <div className="rounded-2xl border border-border bg-card">
        <div className="flex items-center justify-between border-b border-border px-6 py-4">
          <h2 className="font-semibold">Recent Blogs</h2>
          <Button asChild variant="ghost" size="sm" className="gap-1">
            <Link href="/admin/blogs">
              View all
              <ArrowRight className="h-3 w-3" />
            </Link>
          </Button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border text-left text-sm text-muted-foreground">
                <th className="px-6 py-3 font-medium">Title</th>
                <th className="hidden px-6 py-3 font-medium sm:table-cell">Category</th>
                <th className="px-6 py-3 font-medium">Status</th>
                <th className="hidden px-6 py-3 font-medium md:table-cell">Date</th>
                <th className="px-6 py-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {recentBlogs.map((blog) => (
                <tr key={blog.id} className="border-b border-border last:border-0">
                  <td className="px-6 py-4">
                    <p className="font-medium">{blog.title}</p>
                    <p className="mt-1 text-xs text-muted-foreground sm:hidden">{blog.category}</p>
                  </td>
                  <td className="hidden px-6 py-4 sm:table-cell">
                    <span className="text-sm text-muted-foreground">{blog.category}</span>
                  </td>
                  <td className="px-6 py-4">
                    <Badge variant={blog.status === "published" ? "success" : "warning"}>
                      {blog.status === "published" ? "Published" : "Draft"}
                    </Badge>
                  </td>
                  <td className="hidden px-6 py-4 md:table-cell">
                    <span className="text-sm text-muted-foreground">
                      {formatDate(blog.publishedAt || blog.createdAt)}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <Button asChild variant="ghost" size="sm">
                        <Link href={`/admin/blogs/${blog.id}/edit`}>Edit</Link>
                      </Button>
                      <Button asChild variant="ghost" size="sm">
                        <Link href={`/blog/${blog.slug}`} target="_blank">View</Link>
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}
