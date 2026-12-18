import { asset } from "./asset";
import { useState, useRef, useEffect } from "react";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Maximize2,
} from "lucide-react";
import { type Open, product, money, facts, chapters, gallery } from "./data";
import { reduced, useChapters } from "./motion";

export function Unit() {
  return (
    <img
      className="unit"
      src={asset("product")}
      srcSet={`${asset("product-sm")} 330w, ${asset("product")} 616w`}
      sizes="(max-width:700px) 100px, 240px"
      width={616}
      height={1778}
      alt="White CAVE Air-Orienter with a green illuminated control"
      loading="lazy"
    />
  );
}
function Airflow() {
  const svg = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const node = svg.current!;
    const observer = new IntersectionObserver((entries) =>
      node.classList.toggle("offscreen", !entries[0].isIntersecting),
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  const id = "air-stream";
  return (
    <svg
      ref={svg}
      aria-hidden="true"
      className="air"
      viewBox="0 0 1000 600"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id={id}>
          {[0, 0.23, 0.51, 0.81, 1].map((n, i) => (
            <stop
              key={n}
              offset={n}
              stopColor={i % 2 ? "#fff" : "#80e2ff"}
              stopOpacity={[0, 0.95, 0.9, 0.94, 0][i]}
            />
          ))}
        </linearGradient>
      </defs>
      <g fill="none" stroke={"url(#" + id + ")"}>
        {[0, 1].map((band) => (
          <g key={band} className={"stream stream" + band}>
            {Array.from({ length: 26 }, (_, i) => {
              const n = i / 25 - 0.5;
              const d =
                band === 0
                  ? `M0 ${235 + n * 250} C195 ${200 - n * 90} 297 ${462 + n * 240} 550 ${310 + n * 58} S790 ${150 + n * 235} 1000 ${215 + n * 235}`
                  : `M0 ${485 + n * 190} C160 ${495 + n * 130} 290 ${243 + n * 155} 540 ${331 + n * 65} S790 ${460 - n * 135} 1000 ${288 + n * 315}`;
              return (
                <g key={i} opacity={0.74 - Math.abs(n) * 0.8}>
                  <path d={d} strokeWidth={i % 4 === 0 ? 1.6 : 0.72} />
                  {i % 3 === 0 && (
                    <path
                      d={d}
                      className="pulse"
                      pathLength="100"
                      strokeWidth={2}
                      style={{ animationDelay: -i * 0.8 + "s" }}
                    />
                  )}
                </g>
              );
            })}
          </g>
        ))}
      </g>
    </svg>
  );
}
export function Hero({ open }: { open: Open }) {
  return (
    <section id="overview" className="hero" aria-labelledby="hero-title">
      <div className="hero-inner">
        <div className="hero-text">
          <p className="identity">
            {product.name} <span>{money(product.price)}</span>
          </p>
          <h1 className="headline" id="hero-title">
            <span>A different</span> <span>kind of cool.</span>
          </h1>
          <p className="summary">{product.summary}</p>
          <div className="actions">
            <a className="btn" href="#technology">
              Explore technology <ArrowDown size={18} />
            </a>
            <button className="demo-link" onClick={() => open("demo")}>
              Book a demo <ArrowUpRight size={17} />
            </button>
          </div>
        </div>
      </div>
      <button
        type="button"
        className="hero-photo"
        aria-label="Enlarge product photo"
        aria-haspopup="dialog"
        onClick={() => open("photo")}
      >
        <img
          className="hero-unit"
          alt="CAVE Air-Orienter mounted on a sunlit wall beside a teak window"
          width="1254"
          height="1254"
          src={asset("home")}
          srcSet={asset("home-sm") + " 820w, " + asset("home") + " 1254w"}
          sizes="(min-width: 500px) and (min-aspect-ratio: 3/5) 50vw, (max-width: 700px) 100vw, 50vw"
          loading="eager"
          fetchPriority="high"
        />
        <span className="enlarge">
          <Maximize2 size={18} />
        </span>
      </button>
    </section>
  );
}
export function Photo({
  name,
  alt,
  sizes = "auto, (max-width: 700px) 100vw, min(89vw, 1520px)",
}: {
  name: string;
  alt: string;
  sizes?: string;
}) {
  const [width, height] =
    name === "room"
      ? [1672, 941]
      : name === "living"
        ? [1537, 1023]
        : [1600, 900];
  return (
    <img
      loading="lazy"
      decoding="async"
      width={width}
      height={height}
      src={asset(name)}
      srcSet={`${asset(name + "-sm")} 920w, ${asset(name)} ${width}w`}
      sizes={sizes}
      alt={alt}
    />
  );
}
export function Introduction() {
  return (
    <section className="frame pad grid intro" id="introduction">
      <div className="intro-photo unveil">
        <img
          loading="lazy"
          width="616"
          height="1778"
          alt="Fluted rim and illuminated button on the front of the Air-Orienter"
          src={asset("product")}
          srcSet={`${asset("product-sm")} 330w, ${asset("product")} 616w`}
          sizes="auto, (max-width: 700px) 70vw, 400px"
        />
      </div>
      <div className="intro-copy">
        <div className="eyebrow">At a glance</div>
        <h2 className="reveal">
          More comfort.
          <br />
          Less consumption.
        </h2>
        <p>
          As water evaporates, it takes heat out of the air. The Air-Orienter
          circulates that cooler air through the room without a compressor.
        </p>
        <dl>
          {facts.map(([value, label, desc]) => (
            <div className="fact reveal" key={label}>
              <dt>{value}</dt>
              <dd>
                <strong>{label}</strong>
                {desc}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
export function Engineering() {
  const section = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  useChapters(section, setActive);
  function select(i: number) {
    const el = section.current!,
      top = document.querySelector("header")!.offsetHeight;
    const y =
      el.getBoundingClientRect().top +
      window.scrollY -
      top +
      (el.offsetHeight - window.innerHeight + top) * [0, 0.5, 0.98][i];
    window.scrollTo({ top: y, behavior: reduced() ? "instant" : "smooth" });
  }
  return (
    <section
      id="technology"
      className="engineering"
      ref={section}
      data-step={active}
    >
      <div className="pinned">
        <div className="frame grid">
          <div className="tech-art">
            <Airflow />
            <div className="halo" />
            <div className="specimen">
              <Unit />
            </div>
            <span className="annotation" aria-hidden="true" key={active}>
              0{active + 1} / {chapters[active][0]}
            </span>
            <small>Conceptual visualisation</small>
          </div>
          <div className="tech-copy">
            <div className="eyebrow">Technology</div>
            <h2>
              Feel the difference.
              <br />
              See the engineering.
            </h2>
            <div className="chapters">
              {chapters.map(([name, title, body], i) => (
                <div key={name} className={i === active ? "current" : ""}>
                  <button
                    onClick={() => select(i)}
                    aria-expanded={active === i}
                  >
                    <span>0{i + 1}</span>
                    {name}
                    <ArrowDownRight size={19} />
                  </button>
                  <div className="mobile-chapter">
                    0{i + 1} / {name}
                  </div>
                  <div className="expand">
                    <div>
                      <h3>{title}</h3>
                      <p>{body}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
export function Arrows({
  move,
  label,
}: {
  move: (dir: number) => void;
  label: string;
}) {
  return (
    <div className="arrows">
      <button aria-label={"Previous " + label} onClick={() => move(-1)}>
        <ArrowLeft />
      </button>
      <button aria-label={"Next " + label} onClick={() => move(1)}>
        <ArrowRight />
      </button>
    </div>
  );
}
export function Lifestyle() {
  const [index, set] = useState(0);
  const start = useRef(0);
  const move = (dir: number) =>
    set((k) => (k + gallery.length + dir) % gallery.length);
  const [name, title, caption, alt] = gallery[index];
  return (
    <section className="pad frame rooms" id="gallery">
      <div className="section-head">
        <div>
          <div className="eyebrow">Room gallery</div>
          <h2 className="reveal">
            Made for the rooms
            <br />
            you live in.
          </h2>
        </div>
        <Arrows move={move} label="room" />
      </div>
      <figure
        tabIndex={0}
        aria-label="Room gallery"
        onKeyDown={(e) => {
          if (["ArrowLeft", "ArrowRight"].includes(e.key))
            move(e.key === "ArrowLeft" ? -1 : 1);
        }}
        onPointerDown={(e) => {
          start.current = e.clientX;
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerUp={(e) => {
          const dx = e.clientX - start.current;
          if (Math.abs(dx) > 42) move(dx < 0 ? 1 : -1);
        }}
      >
        <div className="room-img unveil">
          <Photo key={name} name={name} alt={alt} />
        </div>
        <figcaption aria-live="polite">
          <strong>{title}</strong>
          <span>{caption}</span>
          <b>0{index + 1} / 03</b>
        </figcaption>
      </figure>
    </section>
  );
}
