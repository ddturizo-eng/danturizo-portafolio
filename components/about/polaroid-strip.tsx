"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import { useRef, useState, type ReactNode } from "react";
import { DottedPattern } from "@/components/ui/dotted-pattern";
import { journeyCards, type JourneyCard } from "@/lib/journey";
import { useReducedMotion } from "@/lib/motion";
import { JourneyCardArt } from "./journey-card-art";
import styles from "./journey-cards.module.css";

function CollectionCard({
  card,
  selected,
  onSelect,
}: {
  card: JourneyCard;
  selected: boolean;
  onSelect: () => void;
}): ReactNode {
  const ref = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  // Original card spring, with smaller travel for a more restrained collection.
  const sx = useSpring(mx, { stiffness: 220, damping: 18, mass: 0.6 });
  const sy = useSpring(my, { stiffness: 220, damping: 18, mass: 0.6 });
  const revealed = selected || hovered;
  const leave = (): void => {
    setHovered(false);
    mx.set(0);
    my.set(0);
  };

  return (
    <li className={styles.item} data-highlighted={revealed}>
      <motion.div style={{ x: reduce ? 0 : sx, y: reduce ? 0 : sy }}>
        <button
          ref={ref}
          type="button"
          className={styles.card}
          style={{ rotate: `${revealed ? 0 : card.rotation}deg` }}
          data-revealed={revealed}
          aria-pressed={selected}
          aria-describedby={`journey-description-${card.id}`}
          onClick={onSelect}
          onPointerEnter={(event) => {
            if (
              event.pointerType === "mouse" &&
              window.matchMedia("(hover: hover) and (pointer: fine)").matches
            )
              setHovered(true);
          }}
          onPointerMove={(event) => {
            if (reduce || event.pointerType !== "mouse") return;
            const rect = ref.current?.getBoundingClientRect();
            if (!rect) return;
            mx.set(
              Math.max(
                -5,
                Math.min(5, (event.clientX - rect.left - rect.width / 2) * 0.08)
              )
            );
            my.set(
              Math.max(
                -5,
                Math.min(5, (event.clientY - rect.top - rect.height / 2) * 0.08)
              )
            );
          }}
          onPointerLeave={leave}
          onPointerCancel={leave}
          onBlur={leave}
        >
          <span className="sr-only">
            {card.number}. {card.title}. {card.subtitle}
          </span>
          <span className={styles.flipper}>
            <span className={styles.back} aria-hidden={revealed}>
              <DottedPattern className={styles.pattern ?? ""} />
              <span className={styles.backNumber}>{card.number}</span>
              <span className={styles.backSignature}>DT — Collection 01</span>
            </span>
            <JourneyCardArt card={card} revealed={revealed} />
          </span>
        </button>
      </motion.div>
      <span id={`journey-description-${card.id}`} className="sr-only">
        {card.description}
        {card.status ? ` ${card.status}.` : ""}
      </span>
    </li>
  );
}

export function PolaroidStrip(): ReactNode {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = journeyCards.find((card) => card.id === selectedId);
  return (
    <div
      className={styles.collection}
      onKeyDown={(event) => {
        if (event.key === "Escape") setSelectedId(null);
      }}
    >
      <div className={styles.scroll} data-lenis-prevent-wheel>
        <ul className={styles.deck} aria-label="Six cards, one journey">
          {journeyCards.map((card) => (
            <CollectionCard
              key={card.id}
              card={card}
              selected={selectedId === card.id}
              onSelect={() =>
                setSelectedId((current) =>
                  current === card.id ? null : card.id
                )
              }
            />
          ))}
        </ul>
      </div>
      <div className={styles.caption}>
        <div className={styles.captionHeading}>
          <h2>Six cards, one journey.</h2>
          <span className={styles.collectionNumber}>
            Collection 01 / 06 piezas
          </span>
        </div>
        <div className={styles.descriptionGrid}>
          <p
            className={styles.introduction}
            data-visible={!selected}
            aria-hidden={!!selected}
          >
            Seis fragmentos de mi historia como desarrollador.
            <br />
            Pulsa una carta para descubrirlos.
          </p>
          {journeyCards.map((card) => (
            <div
              key={card.id}
              className={styles.description}
              data-visible={selectedId === card.id}
              aria-hidden={selectedId !== card.id}
            >
              <span className={styles.descriptionTitle}>
                {card.number} — {card.title}
                {card.status ? ` · ${card.status}` : ""}
              </span>
              <p>{card.description}</p>
            </div>
          ))}
        </div>
        <span role="status" className="sr-only">
          {selected
            ? `${selected.title}. ${selected.description}${selected.status ? ` ${selected.status}.` : ""}`
            : "Ninguna carta seleccionada."}
        </span>
      </div>
    </div>
  );
}
