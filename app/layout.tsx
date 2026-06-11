import "./globals.css";
import styles from "./Home.module.css"

import Link from "next/link";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body >
        {/* NAVBAR */}
         <nav className={styles.navbar}>
        <a href="/">Home</a>
        <a href="/about">About</a>
        <a href="/projects">Projects</a>
        <a href="/contact">Contact</a>
      </nav>
        <main className={styles.container}>{children}</main>

        {/* FOOTER */}
        <footer className={styles.footer}>
          © 2026 Haifa | Built with Next.js 🚀
        </footer>
      </body>
    </html>
  );
}
