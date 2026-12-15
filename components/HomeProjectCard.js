import Image from 'next/image';
import Link from 'next/link';
import styles from '@/styles/Home.module.css';

function ProjectShell({ project, children }) {
  const content = (
    <div className={`${styles.projectShell} ${styles.projectCard} ${project.kind === 'fun' ? styles.projectCardFun : ''}`}>
      {children}
    </div>
  );

  if (!project.href) {
    return <article>{content}</article>;
  }

  if (project.external) {
    return (
      <a
        href={project.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={project.label}
        className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-4"
      >
        {content}
      </a>
    );
  }

  return (
    <Link
      href={project.href}
      aria-label={project.label}
      className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-4"
    >
      {content}
    </Link>
  );
}

export default function HomeProjectCard({ project }) {
  const isPhone = project.kind === 'noomad' || project.kind === 'parkly';
  const isFun = project.kind === 'fun';

  const meta = project.period && <div className={styles.projectMeta}>
    <span>{project.period}</span>
    <span aria-hidden="true">·</span>
    <span>{project.platform}</span>
  </div>;

  const copyBlock = (
    <div className={styles.projectCardCopy}>
      {isFun && meta}
      {project.title && <div className={styles.projectBrand}>
        {project.icon && <Image src={project.icon} alt="" width={28} height={28} />}
        <span>{project.title}</span>
      </div>}
      <h2 className={styles.projectHeadline}>{project.caseTitle}</h2>
    </div>
  );

  const visualBlock = (
    <div className={styles.projectCardVisual}>
      <div className={isPhone
        ? `${styles.projectPhoneFrame} ${project.kind === 'parkly' ? styles.projectPhoneFrameParkly : ''}`
        : styles.projectImageFrame}>
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          className={isPhone ? styles.projectPhoneImage : styles.projectCardImage}
          sizes="(min-width: 768px) 50vw, 100vw"
        />
      </div>
    </div>
  );

  return (
    <ProjectShell project={project}>
      {!isFun && meta}
      {isFun ? (
        <>
          {visualBlock}
          {copyBlock}
        </>
      ) : (
        <>
          {copyBlock}
          {visualBlock}
        </>
      )}
    </ProjectShell>
  );
}
