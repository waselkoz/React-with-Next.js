import styles from './contact.module.css';

export default function Contact() {
    return (
        <section className={styles.container}>
            <h1 className={styles.title}>Contact Me</h1>
            <p className={styles.text}>Feel free to reach out via email or social media.</p>

            <form className={styles.form}>
                <label className={styles.label}>
                    Name:
                    <input type="text" className={styles.input} required />
                </label>
                <label className={styles.label}>
                    Email:
                    <input type="email" className={styles.input} required />
                </label>
                <label className={styles.label}>
                    Message:
                    <textarea className={styles.textarea} rows={5} required></textarea>
                </label>
                <button type="submit" className={styles.button}>
                    Send Message
                </button>
            </form>
        </section>
    );
}
