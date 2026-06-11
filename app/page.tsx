import styles from "./Home.module.css"

export default function Home() {
  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <div className={styles.imageWrapper}>
          <img src="/profile.jpeg" alt="Haifa" className={styles.profileImg} />
        </div>
        
        <h1 className={styles.title}>
          Hi, I'm <span className={styles.name}>Haifa</span> 👩‍💻
        </h1>
        
        <p className=" flex items-center justify-center">
          Computer Science student passionate about  
          web development.
        </p>

        <div className={styles.ctaContainer}>
          <a href="/projects" className={`${styles.button} ${styles.primary}`}>
            🚀 View Projects
          </a>
          <a href="/contact" className={`${styles.button} ${styles.secondary}`}>
            ✉️ Contact Me
          </a>
        </div>
      </div>
    </main>
  )
}