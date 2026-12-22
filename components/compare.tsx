"use client";

import { useState } from "react";

type Shot = { src: string; alt: string };

/** Drag to wipe between two screenshots of the same size. */
export function Compare({ before, after }: { before: Shot; after: Shot }) {
  const [split, setSplit] = useState(50);

  return (
    <div className="compare" style={{ "--split": `${split}%` } as React.CSSProperties}>
      <img src={after.src} alt={after.alt} width={1600} height={1000} />
      <img className="old" src={before.src} alt={before.alt} width={1600} height={1000} />
      <input
        type="range"
        min={0}
        max={100}
        value={split}
        aria-label="Show more of the 2021 site or the 2026 site"
        onChange={(event) => setSplit(Number(event.target.value))}
      />
    </div>
  );
}

export function SiteCompare() {
  return (
    <figure>
      <Compare
        before={{ src: "/images/work/this-site/before.webp", alt: "The 2021 site: white text and two project icons on black" }}
        after={{ src: "/images/work/this-site/after.webp", alt: "The 2026 site: a short introduction above four key numbers" }}
      />
      <figcaption>2021 on the left, 2026 on the right. Drag to compare.</figcaption>
    </figure>
  );
}
