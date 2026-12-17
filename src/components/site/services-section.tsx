"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type ServiceEntry = {
  id: string;
  name: string;
  desc: string;
  tag: string | null;
  img: string;
  alt: string;
  kind: "residential" | "commercial";
  href: string;
};

const SERVICES: ServiceEntry[] = [
  {
    id: "house-washing",
    name: "House Washing",
    desc: "Soft-wash render, brick and weatherboard. Algae and grime removed without blasting delicate surfaces.",
    tag: "Most booked",
    img: "/images/residential-aerial.jpg",
    alt: "Aerial view of a soft-washed Brisbane home with clean rendered walls",
    kind: "residential",
    href: "/house-washing/",
  },
  {
    id: "pressure-washing",
    name: "Pressure Washing",
    desc: "Restore driveways, paths and concrete to factory finish with commercial-grade pressure.",
    tag: null,
    img: "/images/commercial-pressure.jpg",
    alt: "Commercial-grade pressure washer restoring a Brisbane concrete surface",
    kind: "residential",
    href: "/pressure-washing/",
  },
  {
    id: "window-cleaning",
    name: "Window Cleaning",
    desc: "Streak-free interior and exterior glass, frames, screens and sills.",
    tag: null,
    img: "/images/commercial-windows.jpg",
    alt: "Streak-free window cleaning of a Brisbane residential exterior",
    kind: "residential",
    href: "/window-cleaning/",
  },
  {
    id: "gutter-cleaning",
    name: "Gutter Cleaning",
    desc: "Unclog, flush and inspect. Protect your home before storm season hits.",
    tag: null,
    img: "/images/soft-wash.jpg",
    alt: "Roof gutter cleaning ahead of South East Queensland storm season",
    kind: "residential",
    href: "/gutter-cleaning/",
  },
  {
    id: "roof-cleaning",
    name: "Roof Cleaning",
    desc: "Tile, Colorbond, terracotta — moss and lichen treated at the root.",
    tag: null,
    img: "/images/aerial-clean.jpg",
    alt: "Soft-washed tile roof in Brisbane after WSI Cleaning treatment",
    kind: "residential",
    href: "/roof-cleaning/",
  },
  {
    id: "driveway-cleaning",
    name: "Driveway Cleaning",
    desc: "Oil, rust and tyre marks lifted. Concrete and pavers restored.",
    tag: null,
    img: "/images/commercial-aerial.jpg",
    alt: "Restored concrete driveway after pressure cleaning in Brisbane",
    kind: "residential",
    href: "/driveway-cleaning/",
  },
  {
    id: "solar-panel",
    name: "Solar Panel Cleaning",
    desc: "Restore up to 25% lost output. Safe deionised-water process.",
    tag: null,
    img: "/images/drone-aerial.jpg",
    alt: "Rooftop solar panel array cleaned with deionised water in Brisbane",
    kind: "residential",
    href: "/solar-panel-cleaning/",
  },
  {
    id: "strata",
    name: "Strata Cleaning",
    desc: "Common areas, car parks and facades. Scheduled or on-demand.",
    tag: "Commercial",
    img: "/images/wsi-team.jpg",
    alt: "WSI Cleaning crew on a strata complex common-area maintenance day",
    kind: "commercial",
    href: "/strata-cleaning/",
  },
  {
    id: "commercial",
    name: "Commercial Buildings",
    desc: "High-access facade work for offices, retail and hospitality.",
    tag: "Commercial",
    img: "/images/glass-wash.jpg",
    alt: "Commercial glass facade wash on a Brisbane office building",
    kind: "commercial",
    href: "/commercial-cleaning/",
  },
];

const FILTERS = [
  { id: "all" as const, label: "All services" },
  { id: "residential" as const, label: "Residential" },
  { id: "commercial" as const, label: "Commercial" },
];

export function ServicesSection() {
  const [filter, setFilter] = useState<"all" | "residential" | "commercial">("all");
  const [showImages, setShowImages] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) setShowImages(true);
      },
      { rootMargin: "200px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const filtered = filter === "all" ? SERVICES : SERVICES.filter((s) => s.kind === filter);

  const counts = {
    all: SERVICES.length,
    residential: SERVICES.filter((s) => s.kind === "residential").length,
    commercial: SERVICES.filter((s) => s.kind === "commercial").length,
  };

  return (
    <section className="services" id="services" ref={sectionRef}>
      <div className="section-head">
        <div className="section-head-left">
          <span className="eyebrow">
            <span className="eyebrow-line" />
            What we clean
          </span>
          <h2 className="section-title">
            One team. <em className="hl-orange">Nine</em> services.
            <br />
            Every surface your property owns.
          </h2>
        </div>
        <div className="section-head-right">
          <p>
            From a single window to a 40-unit strata complex — we bring the
            equipment, the chemistry, and the crew. Quoted in 24 hours,
            on-site within the week.
          </p>
          <a className="btn btn-dark btn-md" href="#quote">
            Request a quote →
          </a>
        </div>
      </div>

      <div className="services-filters">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            className={`filter-chip ${filter === f.id ? "active" : ""}`}
            onClick={() => setFilter(f.id)}
          >
            {f.label}
            <span className="chip-count">{counts[f.id]}</span>
          </button>
        ))}
      </div>

      <div className="services-grid">
        {filtered.map((s, i) => {
          const isExternal = s.href.startsWith("#");
          const inner = (
            <>
              <div className="service-img">
                {showImages ? (
                  <Image
                    src={s.img}
                    alt={s.alt}
                    width={720}
                    height={495}
                    sizes="(max-width: 640px) 100vw, (max-width: 960px) 50vw, 33vw"
                    className="service-photo"
                  />
                ) : null}
                <div className="service-img-overlay">
                  <span>{isExternal ? "Get a quote" : "Learn more"}</span>
                  <span className="service-arrow">→</span>
                </div>
              </div>
              <div className="service-body">
                <div className="service-top">
                  <span className="service-num">{String(i + 1).padStart(2, "0")}</span>
                  {s.tag && (
                    <span className={`service-tag${s.tag === "Specialist" ? " service-tag-cyan" : ""}`}>
                      {s.tag}
                    </span>
                  )}
                </div>
                <h3 className="service-name">{s.name}</h3>
                <p className="service-desc">{s.desc}</p>
              </div>
            </>
          );

          return isExternal ? (
            <a key={s.id} href={s.href} className="service-card">
              {inner}
            </a>
          ) : (
            <Link key={s.id} href={s.href} className="service-card">
              {inner}
            </Link>
          );
        })}
      </div>

      {filter !== "residential" ? (
        <p className="services-related">
          Related guide:{" "}
          <Link href="/guides/commercial-building-washing-brisbane/">
            commercial building washing in Brisbane
          </Link>
          .
        </p>
      ) : null}
    </section>
  );
}
