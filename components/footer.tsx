import Link from "next/link"
import { Feather, Twitter, Github, Linkedin } from "lucide-react"

const footerLinks = {
  product: [
    { href: "/blogs", label: "Blogs" },
    { href: "/about", label: "About" },
    { href: "/admin/login", label: "Admin" },
  ],
  categories: [
    { href: "/blogs?category=technology", label: "Technology" },
    { href: "/blogs?category=design", label: "Design" },
    { href: "/blogs?category=development", label: "Development" },
  ],
  social: [
    { href: "#", label: "Twitter", icon: Twitter },
    { href: "#", label: "GitHub", icon: Github },
    { href: "#", label: "LinkedIn", icon: Linkedin },
  ],
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
                <Feather className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold tracking-tight">Inkwell</span>
            </Link>
            <p className="mt-4 text-sm text-muted-foreground">
              AI-powered blog CMS for modern creators. Write, publish, and grow your audience.
            </p>
          </div>

          {/* Product Links */}
          <div>
            <h3 className="text-sm font-semibold">Product</h3>
            <ul className="mt-4 flex flex-col gap-3">
              {footerLinks.product.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Category Links */}
          <div>
            <h3 className="text-sm font-semibold">Categories</h3>
            <ul className="mt-4 flex flex-col gap-3">
              {footerLinks.categories.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="text-sm font-semibold">Connect</h3>
            <ul className="mt-4 flex gap-4">
              {footerLinks.social.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground transition-colors hover:text-foreground"
                    aria-label={link.label}
                  >
                    <link.icon className="h-5 w-5" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-8">
          <p className="text-center text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Inkwell. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
