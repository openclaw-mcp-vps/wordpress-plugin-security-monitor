import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "WP Security Monitor – Track Plugin Vulnerabilities",
  description: "Monitor WordPress plugins across all your sites for known security vulnerabilities. Get instant alerts when updates are needed."
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="238098e9-0b16-4e99-856d-d2f4e6c7c267"></script>
      </head>
      <body style={{ backgroundColor: "#0d1117", color: "#c9d1d9", fontFamily: "system-ui, -apple-system, sans-serif" }}>
        {children}
      </body>
    </html>
  )
}
