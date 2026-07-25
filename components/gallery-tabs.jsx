"use client";

import Image from "next/image";
import { Camera, Dumbbell, Users } from "lucide-react";
import { gallerySections } from "../data/site";
import { useState } from "react";

const icons = {
  matchday: <Camera size={18} />,
  training: <Dumbbell size={18} />,
  fans: <Users size={18} />
};

export function GalleryTabs() {
  const [activeId, setActiveId] = useState(gallerySections[0].id);
  const active = gallerySections.find((section) => section.id === activeId) ?? gallerySections[0];

  return (
    <div className="gallery-tabs">
      <div className="gallery-options" role="tablist" aria-label="Gallery sections">
        {gallerySections.map((section) => (
          <button
            aria-selected={section.id === activeId}
            className={section.id === activeId ? "active" : ""}
            key={section.id}
            onClick={() => setActiveId(section.id)}
            role="tab"
            type="button"
          >
            {icons[section.id]}
            <span>{section.label}</span>
          </button>
        ))}
      </div>
      <div className="gallery-section-copy">
        <span className="eyebrow">{active.label}</span>
        <h2>{active.title}</h2>
        <p>{active.description}</p>
      </div>
      <div className="gallery-three-panel">
        {active.items.map((item, index) => (
          <figure className={index === 0 ? "featured" : ""} key={`${active.id}-${item.title}`}>
            <Image src={item.image} alt={item.title} width={1000} height={760} />
            <figcaption>
              <span>{item.meta}</span>
              <strong>{item.title}</strong>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
