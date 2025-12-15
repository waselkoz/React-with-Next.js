import styles from './about.module.css';

export default function About() {
    return (
        <section className={styles.container}>
            <h1 className={styles.title}>About Me</h1>
            <p className={styles.text}>
                I specialize in React, Next.js, and TypeScript. I love creating efficient and scalable solutions.
                My journey started with simple HTML pages and evolved into building complex full-stack applications.
            </p>
            <h2 className={styles.subtitle}>Skills</h2>
            <ul className={styles.skillsList}>
                <li className={styles.skillItem}>JavaScript / TypeScript</li>
                <li className={styles.skillItem}>React / Next.js</li>
                <li className={styles.skillItem}>Node.js</li>
                <li className={styles.skillItem}>CSS Modules</li>
            </ul>
        </section>
    );
}
