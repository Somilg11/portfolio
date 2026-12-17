import Image from "next/image";
import { contributions } from "@/data/contributions";
import styles from "./portfolio.module.css";

const icons = ["harbor", "circuitverse", "kubescape", "plone", "requestly", "kmesh"];

export function OpenSource() {
  return (
    <section className={styles.openSource} aria-labelledby="open-source-heading">
      <div className={styles.sectionHeading}>
        <h2 id="open-source-heading" className={styles.handwriting}>out in the open</h2>
        <a href="https://github.com/pulls?q=is%3Apr+author%3ASomilg11+-user%3ASomilg11" target="_blank" rel="noopener noreferrer">all contributions ↗</a>
      </div>
      <ul className={styles.repoIcons}>
        {contributions.map((contribution, index) => (
          <li key={contribution.url}>
            <a
              href={contribution.url}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.repoIcon}
              aria-label={`${contribution.project} #${contribution.number}, ${contribution.status}. ${contribution.summary}`}
            >
              <Image src={`/contributions/${icons[index]}.png`} alt={contribution.project} width={56} height={56} />
              <span className={contribution.status === "merged" ? styles.mergedDot : styles.openDot} aria-hidden="true" />
              <span className={styles.repoTooltip} role="tooltip">
                <strong>{contribution.project} #{contribution.number}</strong>
                <span>{contribution.summary}</span>
                <small>{contribution.status} · checked Dec 17, 2026</small>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
