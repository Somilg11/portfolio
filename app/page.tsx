import Image from "next/image";
import Link from "next/link";
import { getProjectUrl, projects } from "@/data/projects";
import { OpenSource } from "@/components/portfolio/open-source";
import { GithubActivity } from "@/components/portfolio/github-activity";
import styles from "@/components/portfolio/portfolio.module.css";
import { TransitionLink } from "@/components/transitions/page-transition";
import { MobileGallery } from "@/components/portfolio/mobile-gallery";

const featuredSlugs = ["hallway", "storm", "mini-revenant", "lithos", "guts", "ledger-api", "quote", "nautilus", "impulse"];
const featuredProjects = featuredSlugs.flatMap((slug) => {
  const project = projects.find((item) => item.slug === slug);
  return project ? [project] : [];
});

export default function IndexPage() {
  return (
    <main className={styles.page}>
      <div className={styles.layout}>
        <div className={styles.content}>
          <div className={styles.avatar}>
            <Image src="/cover-portrait.jpg" alt="Portrait of Somil Gupta" width={100} height={100} priority />
          </div>

          <div className={styles.introduction}>
            <h1 className={styles.introParagraph}>
              hello, i&apos;m somil. a software developer from <span className={styles.india}>india</span>, building software from the inside out.
            </h1>
            <p className={styles.introParagraph}>
              currently at <Link href="/experience" className={`${styles.inlineTag} ${styles.workTag}`}>recrivio</Link>, building <span className={styles.bright}>verification systems and OCR tools</span>.
            </p>
            <p className={styles.introParagraph}>
              i also build storage engines, developer tools, and interfaces. find me on{" "}
              <a className={`${styles.inlineTag} ${styles.xTag}`} href="https://x.com/somil_1101" target="_blank" rel="noreferrer">x</a>,{" "}
              <a className={`${styles.inlineTag} ${styles.linkedinTag}`} href="https://www.linkedin.com/in/somil-1101s/" target="_blank" rel="noreferrer">linkedin</a>, and{" "}
              <a className={`${styles.inlineTag} ${styles.githubTag}`} href="https://github.com/Somilg11" target="_blank" rel="noreferrer">github</a>.
            </p>
            <p className={`${styles.introParagraph} ${styles.contactLine}`}>
              got something in mind? <a href="mailto:gsomil93@gmail.com" className={`${styles.inlineTag} ${styles.contactTag}`}>work with me</a>
            </p>
          </div>

          <section className={styles.textSection} aria-labelledby="projects-heading">
            <h2 id="projects-heading" className={styles.handwriting}>some things i built <span aria-hidden="true">⤵</span></h2>
            <ul className={styles.textLinks}>
              {featuredProjects.slice(0, 3).map((project) => (
                <li key={project.slug}>
                  <a href={getProjectUrl(project)} target="_blank" rel="noopener noreferrer">{project.title} <span className={styles.description}> / {project.tagline}</span> <span aria-hidden="true">↗</span></a>
                </li>
              ))}
            </ul>
          </section>

          <MobileGallery projects={featuredProjects.map((project) => ({ ...project, href: getProjectUrl(project) }))} />

          <OpenSource />

          <div className={styles.activitySection}>
            <GithubActivity />
          </div>

          <footer className={styles.footer}>
            <p>there&apos;s more to explore <span aria-hidden="true">⤵</span></p>
            <div className={styles.footerActions}>
              <TransitionLink href="/os" className={`${styles.inlineTag} ${styles.osTag}`}>explore os ↗</TransitionLink>
              <a href="/resume.pdf" target="_blank" rel="noreferrer" className={`${styles.inlineTag} ${styles.resumeTag}`}>resume ↗</a>
            </div>
            <p className={styles.footerNote}>a little desktop i made for everything else.</p>
          </footer>
        </div>

        <aside className={styles.galleryAside} aria-label="Selected projects">
          <span className={styles.galleryAnnotation}>some visual stuff <span aria-hidden="true">⟶</span></span>
          <div className={styles.galleryViewport}>
            <div className={styles.galleryTrack}>
              {[0, 1].map((copy) => (
                <div className={styles.galleryGroup} key={copy} aria-hidden={copy === 1 ? true : undefined}>
                  {featuredProjects.map((project) => (
                    <a className={styles.projectCard} key={project.slug} href={getProjectUrl(project)} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.title}`} tabIndex={copy === 1 ? -1 : undefined}>
                      <Image src={project.cover} alt="" fill sizes="(max-width: 1200px) 32vw, 420px" />
                      <span className={styles.projectLabel}>{project.title} ↗</span>
                    </a>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </aside>

      </div>
    </main>
  );
}
