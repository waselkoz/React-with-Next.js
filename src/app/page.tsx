import Link from 'next/link';
import styles from './page.module.css';

export default function Home() {
  return (
    <section className={styles.container}>
      <h1 className={styles.title}>Welcome to My Portfolio</h1>
      <p className={styles.description}>
        Hi, I'm a passionate developer building modern web applications.
        Explore my work and get in touch!
      </p>
      <Link href="/projects" className={styles.ctaButton}>
        My Work
      </Link>
    </section>
  );
}
