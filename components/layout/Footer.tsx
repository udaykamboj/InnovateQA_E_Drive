"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { Instagram, Linkedin, Twitter, Youtube, Send, Github, ExternalLink } from "lucide-react"
import Link from "next/link"
import siteMetadata from "@/data/siteMetadata"

function Footerdemo() {
  return (
    <footer className="relative border-t bg-background text-foreground transition-colors duration-300">
      <div className="container mx-auto max-w-container px-8 py-12">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="relative">
            <h2 className="mb-4 text-3xl font-bold tracking-tight">Stay Connected</h2>
            <p className="mb-6 text-muted-foreground">
              Join our newsletter for the latest updates, speaker announcements, and exclusive conference offers.
            </p>
            <form className="relative">
              <Input
                type="email"
                placeholder="Enter your email"
                className="pr-12 backdrop-blur-sm"
              />
              <Button
                type="submit"
                size="icon"
                className="absolute right-1 top-1 h-8 w-8 rounded-full bg-primary text-primary-foreground transition-transform hover:scale-105"
              >
                <Send className="h-4 w-4" />
                <span className="sr-only">Subscribe</span>
              </Button>
            </form>
            <div className="absolute -right-4 top-0 h-24 w-24 rounded-full bg-primary/10 blur-2xl" />
          </div>
          <div>
            <h3 className="mb-4 text-lg font-semibold">Quick Links</h3>
            <nav className="space-y-2 text-sm">
              {(siteMetadata.footerLinks || []).map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block transition-colors hover:text-primary"
                >
                  {link.title}
                </Link>
              ))}
            </nav>
          </div>
          <div>
            <h3 className="mb-4 text-lg font-semibold">Contact Us</h3>
            <address className="space-y-2 text-sm not-italic text-muted-foreground">
              <p className="font-semibold text-foreground">{siteMetadata.title}</p>
              {siteMetadata.description ? <p>{siteMetadata.description}</p> : null}
              {siteMetadata.email ? (
                <p>Email: <a href={`mailto:${siteMetadata.email}`} className="underline">{siteMetadata.email}</a></p>
              ) : null}
            </address>
          </div>
          <div className="relative">
            <h3 className="mb-4 text-lg font-semibold">Follow Us</h3>
            <div className="mb-6 flex space-x-4">
              {(() => {
                const socialsEntries = Object.entries(siteMetadata.socials || {});

                return socialsEntries
                  .filter(([, s]) => s && s.url)
                  .map(([key, s]) => {
                    const Icon = s.icon || ExternalLink;
                    return (
                      <TooltipProvider key={key}>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button variant="outline" size="icon" className="rounded-full" asChild>
                              <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={key}>
                                <Icon className="h-4 w-4" />
                                <span className="sr-only">{key}</span>
                              </a>
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>{`Follow us on ${key.charAt(0).toUpperCase() + key.slice(1)}`}</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    );
                  });
              })()}
            </div>
          </div>
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t pt-8 text-center md:flex-row">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Innovate QA Events. All rights reserved.
          </p>
          <nav className="flex gap-4 text-sm">
            <Link href="/privacy" className="transition-colors hover:text-primary">
              Privacy Policy
            </Link>
            <Link href="/diversity" className="transition-colors hover:text-primary">
              Diversity & Inclusion
            </Link>
            <Link href="/contact" className="transition-colors hover:text-primary">
              Contact
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  )
}

export { Footerdemo }
