import { asset } from "./asset";
import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Minus,
  Plus,
  X,
  ChevronRight,
  ShoppingBag,
} from "lucide-react";
import { type Open, type Flow, product, menuLinks, money } from "./data";
import { Unit } from "./Product";

function Done({ demo, close }: { demo: boolean; close: () => void }) {
  return (
    <div className="done">
      <Check size={48} />
      <h2 id="dialog-title">{demo ? "Demo" : "Order"} preview complete</h2>
      <p>
        No {demo ? "appointment was booked" : "order was placed"} and no payment
        was taken.
      </p>
      <button className="btn" onClick={close}>
        Done
      </button>
    </div>
  );
}
function Order({ close }: { close: () => void }) {
  const [qty, set] = useState(1);
  const [done, finish] = useState(false);
  if (done) return <Done close={close} demo={false} />;
  return (
    <>
      <h2 id="dialog-title">Order summary</h2>
      <div className="order-item">
        <Unit />
        <div>
          <h3>{product.name}</h3>
          <p>{money(product.price)} each</p>
          <div className="qty">
            <button
              aria-label="Decrease quantity"
              disabled={qty === 1}
              onClick={() => set(qty - 1)}
            >
              <Minus />
            </button>
            <b aria-live="polite">{qty}</b>
            <button aria-label="Increase quantity" onClick={() => set(qty + 1)}>
              <Plus />
            </button>
          </div>
        </div>
      </div>
      <div className="between total">
        Product total <strong>{money(product.price * qty)}</strong>
      </div>
      <p className="note">
        At the listed price. Check delivery and installation charges with CAVE.
        This preview takes no payment.
      </p>
      <button className="btn full" onClick={() => finish(true)}>
        Preview order <ArrowRight />
      </button>
    </>
  );
}

const inputs = [
  ["Name", "Your full name"],
  ["Mobile number", "10-digit Indian mobile"],
  ["City", "Your city"],
  ["PIN code", "6-digit PIN"],
];
function today() {
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Kolkata" }).format(
    new Date(),
  );
}
function Booking({ close }: { close: () => void }) {
  const [step, go] = useState(0);
  const [data, update] = useState(["", "", "", "", "", ""]);
  const [errors, set] = useState<string[]>([]);
  const form = useRef<HTMLFormElement>(null);
  function change(i: number, v: string) {
    update((a) => a.map((item, j) => (i === j ? v : item)));
    set((e) => e.map((item, j) => (i === j ? "" : item)));
  }
  const date = today();
  const cleaned = data.map((s) => s.trim());
  const [name, phone, city, pin, day, time] = cleaned;
  function submit(e: FormEvent) {
    e.preventDefault();
    const messages =
      step === 0
        ? [
            /\p{L}/u.test(name) ? "" : "Enter your name.",
            /^(?:\+91|91|0)?[6-9]\d{9}$/.test(phone.replace(/[\s()-]/g, ""))
              ? ""
              : "Enter a valid Indian mobile starting with 6, 7, 8 or 9.",
            /\p{L}/u.test(city) ? "" : "Enter your city.",
            /^[1-9]\d{5}$/.test(pin)
              ? ""
              : "Enter a six-digit Indian PIN code.",
          ]
        : [
            "",
            "",
            "",
            "",
            day > today() ? "" : "Choose a future date.",
            time ? "" : "Choose your preferred time.",
          ];
    if (messages.some(Boolean)) {
      set(messages);
      if (step === 2) go(1);
      requestAnimationFrame(() =>
        form.current
          ?.querySelector<HTMLElement>("[aria-invalid=true]")
          ?.focus(),
      );
      return;
    }
    go(step + 1);
  }
  useEffect(() => {
    form.current?.closest("dialog")?.scrollTo(0, 0);
    form.current?.querySelector("h2")?.focus({ preventScroll: true });
  }, [step]);
  if (step === 3) return <Done demo close={close} />;
  const min = new Date(Date.parse(date) + 86400000).toISOString().slice(0, 10);
  return (
    <form ref={form} noValidate onSubmit={submit} autoComplete="off">
      <small>STEP 0{step + 1} / 03</small>
      <h2 id="dialog-title" tabIndex={-1}>
        {["Book a demo", "Choose a time", "Review your demo"][step]}
      </h2>
      <p className="note">
        Preview only. Use sample details. Nothing is sent or saved.
      </p>
      {step === 0 &&
        inputs.map(([label, placeholder], i) => (
          <label className="field" key={label}>
            {label}
            <input
              placeholder={placeholder}
              type={i === 1 ? "tel" : "text"}
              inputMode={i === 3 ? "numeric" : undefined}
              maxLength={i === 3 ? 6 : i === 1 ? 18 : 80}
              value={data[i]}
              onChange={(e) => change(i, e.target.value)}
              aria-invalid={!!errors[i]}
              aria-describedby={"err" + i}
              required
            />
            <small className="error" id={"err" + i} role="alert">
              {errors[i]}
            </small>
          </label>
        ))}
      {step === 1 && (
        <>
          <label className="field">
            Preferred date
            <input
              type="date"
              min={min}
              value={day}
              onChange={(e) => change(4, e.target.value)}
              required
              aria-invalid={!!errors[4]}
            />
            <small className="error" role="alert">
              {errors[4]}
            </small>
          </label>
          <label className="field">
            Preferred time slot (IST)
            <select
              value={time}
              onChange={(e) => change(5, e.target.value)}
              required
              aria-invalid={!!errors[5]}
            >
              <option value="">Select a time</option>
              {product.slots.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
            <small className="error" role="alert">
              {errors[5]}
            </small>
          </label>
          <p className="note">
            These are preferred arrival windows. CAVE confirms availability
            separately.
          </p>
        </>
      )}
      {step === 2 && (
        <>
          <dl className="review">
            {[...inputs.map((i) => i[0]), "Date", "Time (IST)"].map(
              (label, i) => (
                <div className="between" key={label}>
                  <dt>{label}</dt>
                  <dd>
                    {i === 4
                      ? new Date(day + "T12:00:00").toLocaleDateString(
                          "en-IN",
                          { dateStyle: "medium" },
                        )
                      : cleaned[i]}
                  </dd>
                </div>
              ),
            )}
          </dl>
          <p className="note">{product.booking}</p>
        </>
      )}
      <div className="modal-actions">
        {step > 0 && (
          <button
            className="back"
            type="button"
            onClick={() => {
              go(step - 1);
              set([]);
            }}
          >
            <ArrowLeft />
            Back
          </button>
        )}
        <button className="btn" type="submit">
          {step === 2 ? "Finish preview" : "Continue"}
          <ArrowRight />
        </button>
      </div>
    </form>
  );
}
export function Preview({
  flow,
  active,
  open,
  close,
}: {
  flow: Flow;
  active: string;
  open: Open;
  close: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [zoom, setZoom] = useState(false);
  function toggleZoom() {
    setZoom(!zoom);
    requestAnimationFrame(() => {
      const frame = dialog.current?.querySelector(".photo-frame");
      if (frame)
        frame.scrollTo(
          (frame.scrollWidth - frame.clientWidth) / 2,
          (frame.scrollHeight - frame.clientHeight) * 0.36,
        );
    });
  }
  useEffect(() => {
    const d = dialog.current!;
    d.showModal();
    if (flow === "menu") {
      d.querySelector<HTMLButtonElement>(".modal-head button")?.focus({
        preventScroll: true,
      });
    }
    return () => d.close();
  }, [flow]);
  return (
    <dialog
      ref={dialog}
      data-lenis-prevent=""
      className={flow}
      aria-labelledby="dialog-title"
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === dialog.current) {
          const r = dialog.current!.getBoundingClientRect();
          if (
            e.clientX < r.left ||
            e.clientX > r.right ||
            e.clientY < r.top ||
            e.clientY > r.bottom
          )
            close();
        }
      }}
    >
      <div className="modal-head">
        {flow === "menu" ? (
          <img
            className="logo"
            src={asset("logo")}
            width="997"
            height="267"
            alt="CAVE Air-Orienter"
          />
        ) : flow === "photo" ? (
          <h2 id="dialog-title">{product.name}</h2>
        ) : (
          <div className="eyebrow">Private preview</div>
        )}
        <button aria-label="Close" onClick={close}>
          <X />
        </button>
      </div>
      {flow === "photo" ? (
        <div className={zoom ? "photo-frame zoomed" : "photo-frame"}>
          <button
            type="button"
            aria-label={zoom ? "Zoom out" : "Zoom in"}
            onClick={toggleZoom}
          >
            <img
              src={asset("home")}
              alt="Air-Orienter beside a window in a residential design study"
              width={1254}
              height={1254}
            />
          </button>
        </div>
      ) : flow === "menu" ? (
        <>
          <h2 id="dialog-title" className="sr">
            Menu
          </h2>
          <nav aria-label="Main menu">
            {menuLinks.map(([id, label]) => (
              <a
                href={"#" + id}
                key={id}
                aria-current={id === active ? "location" : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  close();
                  requestAnimationFrame(() => {
                    if (location.hash !== "#" + id) location.hash = id;
                    const target = document.getElementById(id);
                    if (target) {
                      target.tabIndex = -1;
                      target.focus({ preventScroll: true });
                      target.scrollIntoView({ behavior: "instant" });
                    }
                  });
                }}
              >
                {label}
                <ChevronRight size={20} />
              </a>
            ))}
          </nav>
          <div className="menu-foot">
            <div className="menu-item">
              <Unit />
              <div>
                <strong>{product.name}</strong>
                <p>{money(product.price)}</p>
              </div>
            </div>
            <div className="menu-actions">
              <button className="btn outline" onClick={() => open("demo")}>
                Book a demo
              </button>
              <button className="btn" onClick={() => open("buy")}>
                Buy now <ShoppingBag size={17} />
              </button>
            </div>
          </div>
        </>
      ) : flow === "demo" ? (
        <Booking close={close} />
      ) : (
        <Order close={close} />
      )}
    </dialog>
  );
}
