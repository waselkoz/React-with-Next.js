import Image from 'next/image';
import styles from './ProjectCard.module.css';

interface ProjectCardProps {
    title: string;
    description: string;
    imageUrl: string;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ title, description, imageUrl }) => {
    return (
        <div className={styles.card}>
            {/* 
        Using a placeholder image service for demonstration if needed, 
        or standard img tag if local images aren't setup. 
        For Next.js Image, we need width/height if not filling.
      */}
            <div style={{ position: 'relative', width: '100%', height: '200px' }}>
                <Image
                    src={imageUrl}
                    alt={title}
                    fill
                    style={{ objectFit: 'cover' }}
                />
            </div>
            <div className={styles.content}>
                <h3 className={styles.title}>{title}</h3>
                <p className={styles.description}>{description}</p>
            </div>
        </div>
    );
};

export default ProjectCard;
