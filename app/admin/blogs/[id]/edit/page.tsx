"use client"

import { useState, use } from "react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, Image as ImageIcon, Sparkles, Save, Send, X, Bold, Italic, List, ListOrdered, Quote, Code, Link as LinkIcon, Heading1, Heading2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { PageHeader } from "@/components/admin/header"
import { blogs, categories } from "@/lib/mock-data"

const editorTools = [
  { icon: Bold, label: "Bold" },
  { icon: Italic, label: "Italic" },
  { icon: Heading1, label: "Heading 1" },
  { icon: Heading2, label: "Heading 2" },
  { icon: List, label: "Bullet List" },
  { icon: ListOrdered, label: "Numbered List" },
  { icon: Quote, label: "Quote" },
  { icon: Code, label: "Code" },
  { icon: LinkIcon, label: "Link" },
  { icon: ImageIcon, label: "Image" },
]

interface EditBlogPageProps {
  params: Promise<{ id: string }>
}

export default function EditBlogPage({ params }: EditBlogPageProps) {
  const { id } = use(params)
  const blog = blogs.find((b) => b.id === id)

  if (!blog) {
    notFound()
  }

  const [title, setTitle] = useState(blog.title)
  const [slug, setSlug] = useState(blog.slug)
  const [category, setCategory] = useState(blog.category)
  const [tags, setTags] = useState<string[]>(blog.tags)
  const [tagInput, setTagInput] = useState("")
  const [content, setContent] = useState(blog.content)
  const [aiPrompt, setAiPrompt] = useState("")
  const [isGenerating, setIsGenerating] = useState(false)

  const handleTitleChange = (value: string) => {
    setTitle(value)
    setSlug(value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""))
  }

  const handleAddTag = () => {
    if (tagInput.trim() && !tags.includes(tagInput.trim())) {
      setTags([...tags, tagInput.trim()])
      setTagInput("")
    }
  }

  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter((tag) => tag !== tagToRemove))
  }

  const handleAiGenerate = () => {
    if (!aiPrompt.trim()) return
    setIsGenerating(true)
    setTimeout(() => {
      setContent(
        content + `\n\n## ${aiPrompt}\n\nThis is AI-generated content based on your prompt.`
      )
      setIsGenerating(false)
      setAiPrompt("")
    }, 2000)
  }

  return (
    <>
      <div className="mb-6">
        <Button asChild variant="ghost" size="sm" className="mb-4 gap-2">
          <Link href="/admin/blogs">
            <ArrowLeft className="h-4 w-4" />
            Back to Blogs
          </Link>
        </Button>
        <div className="flex items-center gap-3">
          <PageHeader 
            title="Edit Blog" 
            description={`Editing: ${blog.title}`}
          />
          <Badge variant={blog.status === "published" ? "success" : "warning"} className="mt-1">
            {blog.status === "published" ? "Published" : "Draft"}
          </Badge>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Main Content */}
        <div className="lg:col-span-2">
          {/* Title */}
          <div className="mb-6">
            <label htmlFor="title" className="mb-2 block text-sm font-medium">
              Title
            </label>
            <input
              id="title"
              type="text"
              value={title}
              onChange={(e) => handleTitleChange(e.target.value)}
              placeholder="Enter blog title..."
              className="h-12 w-full rounded-lg border border-input bg-background px-4 text-lg font-medium transition-colors placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring"
            />
          </div>

          {/* Slug */}
          <div className="mb-6">
            <label htmlFor="slug" className="mb-2 block text-sm font-medium">
              Slug
            </label>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">/blog/</span>
              <input
                id="slug"
                type="text"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="url-friendly-slug"
                className="h-10 flex-1 rounded-lg border border-input bg-background px-3 text-sm transition-colors placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring"
              />
            </div>
          </div>

          {/* AI Section */}
          <div className="mb-6 rounded-2xl border border-accent/30 bg-accent/5 p-6">
            <div className="mb-4 flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-accent" />
              <h3 className="font-semibold">Enhance with AI</h3>
            </div>
            <div className="flex gap-3">
              <input
                type="text"
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                placeholder="Describe what to add or improve..."
                className="h-10 flex-1 rounded-lg border border-input bg-background px-3 text-sm transition-colors placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring"
                onKeyDown={(e) => e.key === "Enter" && handleAiGenerate()}
              />
              <Button 
                onClick={handleAiGenerate}
                disabled={!aiPrompt.trim() || isGenerating}
                className="gap-2"
              >
                {isGenerating ? (
                  <>
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4" />
                    Generate
                  </>
                )}
              </Button>
            </div>
          </div>

          {/* Editor */}
          <div className="mb-6">
            <label className="mb-2 block text-sm font-medium">Content</label>
            <div className="overflow-hidden rounded-2xl border border-input">
              {/* Toolbar */}
              <div className="flex flex-wrap gap-1 border-b border-input bg-secondary/30 p-2">
                {editorTools.map((tool) => (
                  <button
                    key={tool.label}
                    type="button"
                    className="flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                    aria-label={tool.label}
                  >
                    <tool.icon className="h-4 w-4" />
                  </button>
                ))}
              </div>
              {/* Editor Area */}
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Start writing your blog content..."
                className="min-h-[400px] w-full resize-y bg-background p-4 font-mono text-sm transition-colors placeholder:text-muted-foreground focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Cover Image */}
          <div className="rounded-2xl border border-border bg-card p-6">
            <h3 className="mb-4 font-semibold">Cover Image</h3>
            <div className="relative aspect-video overflow-hidden rounded-lg border border-border">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={blog.coverImage}
                alt="Cover"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-background/80 opacity-0 transition-opacity hover:opacity-100">
                <Button variant="outline" size="sm">
                  Change Image
                </Button>
              </div>
            </div>
          </div>

          {/* Category */}
          <div className="rounded-2xl border border-border bg-card p-6">
            <h3 className="mb-4 font-semibold">Category</h3>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm transition-colors focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring"
            >
              <option value="">Select category</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Tags */}
          <div className="rounded-2xl border border-border bg-card p-6">
            <h3 className="mb-4 font-semibold">Tags</h3>
            <div className="flex gap-2">
              <input
                type="text"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                placeholder="Add a tag..."
                className="h-10 flex-1 rounded-lg border border-input bg-background px-3 text-sm transition-colors placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring"
                onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), handleAddTag())}
              />
              <Button variant="outline" size="icon" onClick={handleAddTag}>
                +
              </Button>
            </div>
            {tags.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <Badge
                    key={tag}
                    variant="secondary"
                    className="gap-1 pr-1"
                  >
                    {tag}
                    <button
                      onClick={() => handleRemoveTag(tag)}
                      className="ml-1 rounded-full p-0.5 hover:bg-foreground/10"
                      aria-label={`Remove ${tag}`}
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="rounded-2xl border border-border bg-card p-6">
            <h3 className="mb-4 font-semibold">Actions</h3>
            <div className="flex flex-col gap-3">
              <Button variant="outline" className="w-full gap-2">
                <Save className="h-4 w-4" />
                Save Changes
              </Button>
              {blog.status === "draft" ? (
                <Button className="w-full gap-2">
                  <Send className="h-4 w-4" />
                  Publish
                </Button>
              ) : (
                <Button variant="secondary" className="w-full gap-2">
                  Unpublish
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
