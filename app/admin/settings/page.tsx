"use client"

import { useState } from "react"
import { User, Mail, Moon, Sun, Monitor, Save, Camera } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PageHeader } from "@/components/admin/header"
import { adminUser } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

type ThemeOption = "light" | "dark" | "system"

export default function SettingsPage() {
  const [name, setName] = useState(adminUser.name)
  const [email, setEmail] = useState(adminUser.email)
  const [theme, setTheme] = useState<ThemeOption>("system")
  const [isSaving, setIsSaving] = useState(false)

  const handleSave = () => {
    setIsSaving(true)
    setTimeout(() => {
      setIsSaving(false)
    }, 1000)
  }

  const themeOptions: { value: ThemeOption; label: string; icon: typeof Sun }[] = [
    { value: "light", label: "Light", icon: Sun },
    { value: "dark", label: "Dark", icon: Moon },
    { value: "system", label: "System", icon: Monitor },
  ]

  return (
    <>
      <PageHeader 
        title="Settings" 
        description="Manage your account and preferences."
      />

      <div className="mx-auto max-w-2xl space-y-8">
        {/* Profile Section */}
        <div className="rounded-2xl border border-border bg-card p-6">
          <h2 className="mb-6 text-lg font-semibold">Profile</h2>
          
          {/* Avatar */}
          <div className="mb-6 flex items-center gap-4">
            <div className="relative">
              <div className="h-20 w-20 overflow-hidden rounded-full bg-secondary">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={adminUser.avatar}
                  alt={adminUser.name}
                  className="h-full w-full object-cover"
                />
              </div>
              <button className="absolute bottom-0 right-0 flex h-8 w-8 items-center justify-center rounded-full border border-border bg-background text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground">
                <Camera className="h-4 w-4" />
              </button>
            </div>
            <div>
              <p className="font-medium">{adminUser.name}</p>
              <p className="text-sm text-muted-foreground">{adminUser.role}</p>
            </div>
          </div>

          {/* Name */}
          <div className="mb-4">
            <label htmlFor="name" className="mb-2 flex items-center gap-2 text-sm font-medium">
              <User className="h-4 w-4 text-muted-foreground" />
              Name
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm transition-colors placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring"
            />
          </div>

          {/* Email */}
          <div className="mb-6">
            <label htmlFor="email" className="mb-2 flex items-center gap-2 text-sm font-medium">
              <Mail className="h-4 w-4 text-muted-foreground" />
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm transition-colors placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring"
            />
          </div>

          <Button onClick={handleSave} disabled={isSaving} className="gap-2">
            {isSaving ? (
              <>
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                Saving...
              </>
            ) : (
              <>
                <Save className="h-4 w-4" />
                Save Changes
              </>
            )}
          </Button>
        </div>

        {/* Appearance Section */}
        <div className="rounded-2xl border border-border bg-card p-6">
          <h2 className="mb-6 text-lg font-semibold">Appearance</h2>
          
          <div>
            <label className="mb-3 block text-sm font-medium">Theme</label>
            <div className="flex gap-3">
              {themeOptions.map((option) => (
                <button
                  key={option.value}
                  onClick={() => setTheme(option.value)}
                  className={cn(
                    "flex flex-1 flex-col items-center gap-2 rounded-xl border-2 p-4 transition-colors",
                    theme === option.value
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-foreground/30"
                  )}
                >
                  <option.icon className={cn(
                    "h-6 w-6",
                    theme === option.value ? "text-primary" : "text-muted-foreground"
                  )} />
                  <span className={cn(
                    "text-sm font-medium",
                    theme === option.value ? "text-foreground" : "text-muted-foreground"
                  )}>
                    {option.label}
                  </span>
                </button>
              ))}
            </div>
            <p className="mt-3 text-sm text-muted-foreground">
              Choose how Inkwell looks to you. Select a single theme, or sync with your system settings.
            </p>
          </div>
        </div>

        {/* Danger Zone */}
        <div className="rounded-2xl border border-destructive/30 bg-destructive/5 p-6">
          <h2 className="mb-2 text-lg font-semibold text-destructive">Danger Zone</h2>
          <p className="mb-4 text-sm text-muted-foreground">
            Once you delete your account, there is no going back. Please be certain.
          </p>
          <Button variant="destructive">Delete Account</Button>
        </div>
      </div>
    </>
  )
}
