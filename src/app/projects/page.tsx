import ProjectCard from '@/components/ProjectCard';
import styles from './projects.module.css';

const projects = [
    {
        id: 1,
        title: "E-Commerce Store",
        description: "A full-featured online store built with Next.js and Stripe.",
        imageUrl: "https://via.placeholder.com/600x400"
    },
    {
        id: 2,
        title: "Task Management App",
        description: "A productivity tool for managing daily tasks and workflows.",
        imageUrl: "https://via.placeholder.com/600x400"
    },
    {
        id: 3,
        title: "Portfolio Website",
        description: "This website! Showcase of skills and projects.",
        imageUrl: "https://via.placeholder.com/600x400"
    }
];

export default function Projects() {
    return (
        <section>
            <h1 className={styles.title}>My Projects</h1>
            <div className={styles.grid}>
                {projects.map(project => (
                    <ProjectCard
                        key={project.id}
                        title={project.title}
                        description={project.description}
                        imageUrl={project.imageUrl}
                    />
                ))}
            </div>
        </section>
    );
}
