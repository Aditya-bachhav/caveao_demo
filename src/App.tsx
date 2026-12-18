import { asset } from "./asset";
import { useEffect, useState } from "react";

import {
  Menu,
  ShoppingBag,
  CalendarDays,
  ArrowUpRight,
  Plus,
  Phone,
  Mail,
  MapPin,
} from "lucide-react";
import {
  nav,
  menuLinks,
  policies,
  social,
  questions,
  reviews,
  product,
  money,
  type Flow,
  type Open,
} from "./data";
import {
  Hero,
  Introduction,
  Engineering,
  Lifestyle,
  Unit,
  Arrows,
  Photo,
} from "./Product";
import { SavingsCalculator, ProductComparison } from "./Savings";
import { Preview } from "./Preview";
import { useReveals } from "./motion";

const Logo = () => (
  <a href="#overview" className="logo" aria-label="CAVE home">
    <img src={asset("logo")} width="997" height="267" alt="CAVE Air-Orienter" />
  </a>
);
function Navigation({
  open,
  blocked,
  active,
  set,
}: {
  open: Open;
  blocked: boolean;
  active: string;
  set: (id: string) => void;
}) {
  const [hide, change] = useState(false);
  useEffect(() => {
    const sections = menuLinks
      .map(([id]) => document.getElementById(id)!)
      .reverse();
    const purchase = document.getElementById("purchase")!;
    const update = () => {
      const current = sections.find(
        (el) => el.getBoundingClientRect().top <= window.innerHeight * 0.33,
      );
      const atEnd =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 3;
      set(
        atEnd
          ? "contact"
          : current?.id === "faqs" &&
              current.getBoundingClientRect().bottom <= innerHeight * 0.28
            ? ""
            : (current?.id ?? "overview"),
      );
      const rect = purchase.getBoundingClientRect();
      change(
        (rect.top < innerHeight && rect.bottom > 0) ||
          !!document.activeElement?.matches(
            "input:not([type=range]),textarea",
          ) ||
          (visualViewport?.height ?? innerHeight) < innerHeight * 0.76,
      );
    };
    const events = ["scroll", "resize", "focusin", "focusout"];
    events.forEach((e) =>
      window.addEventListener(e, update, { passive: true }),
    );
    visualViewport?.addEventListener("resize", update);
    update();
    return () => {
      events.forEach((e) => window.removeEventListener(e, update));
      visualViewport?.removeEventListener("resize", update);
    };
  }, [set]);
  return (
    <>
      <a className="skip" href="#overview">
        Skip to content
      </a>
      <header>
        <div className="frame between">
          <Logo />
          <nav>
            {nav.map(([id, label]) => (
              <a
                aria-current={id === active ? "location" : undefined}
                key={id}
                href={"#" + id}
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="toolbar">
            <button className="book" onClick={() => open("demo")}>
              Book a demo
            </button>
            <button className="btn" onClick={() => open("buy")}>
              Buy now <ShoppingBag size={16} />
            </button>
            <button
              className="hamburger"
              onClick={() => open("menu")}
              aria-label="Open menu"
              aria-haspopup="dialog"
            >
              <span>Menu</span>
              <Menu />
            </button>
          </div>
        </div>
      </header>
      {!blocked && !hide && (
        <aside className="mobile-bar" aria-label="Quick purchase">
          <button className="btn outline" onClick={() => open("demo")}>
            <CalendarDays />
            Book a demo
          </button>
          <button className="btn" onClick={() => open("buy")}>
            <ShoppingBag />
            Buy now
          </button>
        </aside>
      )}
    </>
  );
}
function Stories() {
  const [i, show] = useState(0);
  const [quote, name, role] = reviews[i];
  return (
    <section className="stories pad">
      <div className="frame">
        <div className="grid">
          <div className="story-img">
            <Photo
              name="installation"
              sizes="auto, (max-width: 700px) 100vw, min(38vw, 620px)"
              alt="CAVE’s photograph of a window installation"
            />
          </div>
          <div className="story-copy">
            <h2 className="eyebrow">Owner stories</h2>
            <div aria-live="polite">
              <blockquote key={name}>
                “{quote.replaceAll("Air-Orienter", "Air‑Orienter")}”
              </blockquote>
              <div className="credit">
                <strong>{name}</strong>
                <p>{role}</p>
              </div>
            </div>
            <Arrows
              label="story"
              move={(dir) => show((i + reviews.length + dir) % reviews.length)}
            />
          </div>
        </div>
        <div className="institutes">
          <span>CAVE collaborations</span>
          <div>
            <img loading="lazy" src={asset("patna")} alt="" />
            FIST – IIT Patna
          </div>
          <div>
            <img loading="lazy" src={asset("kle")} alt="" />
            KLE-CTIE Hubballi
          </div>
        </div>
      </div>
    </section>
  );
}
function FAQ() {
  const [index, set] = useState(-1);
  return (
    <section id="faqs" className="frame pad grid faq">
      <div>
        <h2>
          Common <br />
          questions.
        </h2>
      </div>
      <div>
        {questions.map(([q, a], i) => (
          <div className={index === i ? "current" : ""} key={q}>
            <h3>
              <button
                aria-expanded={index === i}
                aria-controls={"answer" + i}
                onClick={() => set(i === index ? -1 : i)}
              >
                {q}
                <Plus />
              </button>
            </h3>
            <div className="expand" id={"answer" + i}>
              <div>
                <p>{a}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
function Contact() {
  return (
    <div className="contact">
      <a href={"tel:" + product.tel.replaceAll(" ", "")}>
        <Phone />
        {product.tel}
      </a>
      <a href={"mailto:" + product.email}>
        <Mail />
        {product.email}
      </a>
    </div>
  );
}
function Purchase({ open }: { open: Open }) {
  return (
    <section id="purchase" className="purchase">
      <div className="frame grid">
        <div>
          <div className="purchase-name">{product.name}</div>
          <h2 className="reveal">
            Experience it
            <br />
            for yourself.
          </h2>
          <h3>{money(product.price)}</h3>
          <div className="purchase-buttons">
            <button className="btn" onClick={() => open("buy")}>
              Buy now <ShoppingBag />
            </button>
            <button className="btn outline" onClick={() => open("demo")}>
              Book a demo <CalendarDays />
            </button>
          </div>
          <Contact />
        </div>
        <Unit />
      </div>
    </section>
  );
}
function Footer() {
  return (
    <footer id="contact">
      <div className="frame">
        <div className="footer-top">
          <div>
            <Logo />
            <Contact />
            <a href={product.whatsapp} target="_blank" rel="noreferrer">
              WhatsApp <ArrowUpRight />
            </a>
          </div>
          <div>
            <h3>Product</h3>
            {nav.map(([id, title]) => (
              <a key={id} href={"#" + id}>
                {id === "savings" ? "Savings calculator" : title}
              </a>
            ))}
          </div>
          <div>
            <h3>Follow CAVE</h3>
            {social.map(([title, url]) => (
              <a href={url} key={url} target="_blank" rel="noreferrer">
                {title}
                <ArrowUpRight />
              </a>
            ))}
          </div>
          <div>
            <h3>Demo centre</h3>
            <address>{product.centre}</address>
            <a href={product.directions} target="_blank" rel="noreferrer">
              <MapPin />
              Get directions
            </a>
          </div>
        </div>
        <div className="legal">
          <span>Cooling And Ventilation Enterprise Private Limited</span>
          <div>
            {policies.map(([label, path]) => (
              <a
                key={path}
                href={"https://caveao.com/" + path}
                target="_blank"
                rel="noreferrer"
              >
                {label}
              </a>
            ))}
          </div>
        </div>
        <small>
          Independent design concept by Arceaus for private presentation.
          Booking and checkout are previews only.
        </small>
      </div>
    </footer>
  );
}
export default function App() {
  const [flow, open] = useState<Flow | null>(null);
  const [active, set] = useState("overview");
  useEffect(() => {
    if (flow !== "menu") return;
    const desktop = matchMedia("(min-width:971px)");
    const check = () => {
      if (desktop.matches) open(null);
    };
    desktop.addEventListener("change", check);
    return () => desktop.removeEventListener("change", check);
  }, [flow]);
  useReveals();
  return (
    <>
      <Navigation open={open} blocked={!!flow} active={active} set={set} />
      <main>
        <Hero open={open} />
        <Introduction />
        <Engineering />
        <Lifestyle />
        <SavingsCalculator />
        <ProductComparison />
        <Stories />
        <FAQ />
        <Purchase open={open} />
      </main>
      <Footer />
      {flow && (
        <Preview
          active={active}
          key={flow}
          flow={flow}
          open={open}
          close={() => open(null)}
        />
      )}
    </>
  );
}
