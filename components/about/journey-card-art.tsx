import Image from "next/image";
import type { ReactNode } from "react";
import type { JourneyCard } from "@/lib/journey";
import styles from "./journey-cards.module.css";

export function JourneyCardArt({
  card,
  revealed,
}: {
  card: JourneyCard;
  revealed: boolean;
}): ReactNode {
  const image = card.image;
  return (
    <span
      className={`${styles.front} ${styles[card.id]}`}
      aria-hidden={!revealed}
    >
      <span className={styles.cardTop}>
        <span>{card.number} / 06</span>
        <span>DT</span>
      </span>
      {card.id === "origin" && (
        <span className={styles.originArt}>
          <span className={styles.codeFragment}>&lt;web /&gt;</span>
          <span className={styles.year}>
            20
            <br />
            22<span className={styles.period}>.</span>
          </span>
          <span className={styles.originRule} />
        </span>
      )}
      {card.id === "sicap" && image && (
        <span className={styles.hardwarePhoto}>
          <Image
            src={image.src}
            alt=""
            fill
            sizes="(min-width: 1024px) 176px, 196px"
            className={styles.photo}
            draggable={false}
          />
          <span className={styles.photoLegend}>
            Del sensor
            <br />a la experiencia.
          </span>
        </span>
      )}
      {card.id === "awards" && (
        <span className={styles.awardArt}>
          <span className={styles.awardLabel}>
            Mejor Proyecto
            <br />
            de Aula
          </span>
          <span className={styles.awardNumber}>
            2<span>×</span>
          </span>
          <span className={styles.awardRule} />
          <span className={styles.awardEvent}>
            ExpoSoftware
            <br />
            UPC
          </span>
        </span>
      )}
      {card.id === "averyn" && image && (
        <span className={styles.identityArt}>
          <span className={styles.identityFrame}>
            <Image
              src={image.src}
              alt=""
              width={100}
              height={100}
              className={styles.averynSymbol}
              draggable={false}
            />
          </span>
          <span className={styles.identityNote}>
            Una identidad.
            <br />
            Muchas posibilidades.
          </span>
        </span>
      )}
      {card.id === "sie" && (
        <span className={styles.sieArt}>
          <span className={styles.sieTitle}>
            SIE
            <span className={styles.sieDot} />
          </span>
          <span className={styles.sieName}>
            Sistema de seguimiento
            <br />
            de egresados
          </span>
          <span className={styles.moduleDiagram}>
            <span>Arquitectura</span>
            <span className={styles.diagramBranches}>
              <span>Modular</span>
              <span>Extensible</span>
            </span>
          </span>
          <span className={styles.development}>{card.status}</span>
        </span>
      )}
      {card.id === "building" && image && (
        <span className={styles.buildingArt}>
          <span className={styles.portraitWindow}>
            <Image
              src={image.src}
              alt=""
              fill
              sizes="(min-width: 1024px) 176px, 196px"
              className={styles.portrait}
              draggable={false}
            />
          </span>
          <span className={styles.buildingTitle}>
            Always
            <br />
            Building<span>_</span>
          </span>
        </span>
      )}
      <span className={styles.cardBottom}>
        {["sicap", "averyn"].includes(card.id) && (
          <span className={styles.cardTitle}>{card.title}</span>
        )}
        <span className={styles.subtitle}>{card.subtitle}</span>
        <span className={styles.signature}>DT — Collection 01</span>
      </span>
    </span>
  );
}
