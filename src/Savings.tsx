import { useLayoutEffect, useState, useRef } from "react";
import { Check, ChevronDown, RotateCcw } from "lucide-react";
import { calculate, compare, defaults, fields, money, product } from "./data";
import { reduced } from "./motion";

function Value({
  value,
  percent = false,
}: {
  value: number;
  percent?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const current = useRef(value);
  useLayoutEffect(() => {
    const from = current.current;
    if (from === value || reduced()) {
      current.current = value;
      return;
    }
    const start = performance.now();
    let frame: number;
    const tick = (now: number) => {
      const progress = Math.min(1, Math.max(0, (now - start) / 400));
      current.current = value + (from - value) * (1 - progress) ** 4;
      ref.current!.textContent = formatValue(current.current, percent);
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    tick(start);
    return () => cancelAnimationFrame(frame);
  }, [value, percent]);
  return <span ref={ref}>{formatValue(value, percent)}</span>;
}
function formatValue(value: number, percent: boolean) {
  return percent
    ? Number(value.toFixed(1)) + "%"
    : money(Math.round(value * 100) / 100);
}
export function SavingsCalculator() {
  const [values, set] = useState(defaults.map(String));
  const change = (i: number, v: string) =>
    set((old) => old.map((n, k) => (i === k ? v : n)));
  const valid = fields.map(
    ([, , min, max, step], i) =>
      Number(values[i]) >= min &&
      Number(values[i]) <= max &&
      Math.abs(
        Number(values[i]) / step - Math.round(Number(values[i]) / step),
      ) < 0.00001,
  );
  const ok = valid.every(Boolean);
  const result = calculate(ok ? values.map(Number) : defaults);
  return (
    <section className="savings pad" id="savings">
      <div className="frame">
        <div className="eyebrow">Savings calculator</div>
        <h2 className="reveal">What could you save?</h2>
        <div className="grid calc">
          <div className="controls">
            <div className="between">
              <h3>Your usage</h3>
              <button
                className="text-link"
                onClick={() => set(defaults.map(String))}
              >
                <RotateCcw size={15} />
                Reset
              </button>
            </div>
            {fields.map(([label, unit, min, max, step], i) => (
              <div key={label} className={"control " + (i >= 3 ? "power" : "")}>
                <div className="between">
                  <label htmlFor={"input" + i}>{label}</label>
                  <div className="numeric">
                    <input
                      id={"input" + i}
                      aria-label={label + " (" + unit + ")"}
                      type="number"
                      inputMode={i === 1 ? "decimal" : "numeric"}
                      min={min}
                      max={max}
                      step={step}
                      value={values[i]}
                      aria-invalid={!valid[i]}
                      onChange={(e) => change(i, e.target.value)}
                    />
                    <span>{unit}</span>
                  </div>
                </div>
                {i < 3 && (
                  <input
                    aria-label={label + " slider"}
                    type="range"
                    min={min}
                    max={max}
                    step={step}
                    value={Number(values[i])}
                    onChange={(e) => change(i, e.target.value)}
                    style={{
                      backgroundSize:
                        Math.max(
                          0,
                          Math.min(
                            100,
                            (100 * (Number(values[i]) - min)) / (max - min),
                          ),
                        ) + "% 4px,100% 4px",
                    }}
                  />
                )}
                {!valid[i] && (
                  <small className="error" role="alert">
                    Enter {min} to {max}
                    {step === 1 ? " in whole numbers" : " in steps of 0.1"}.
                  </small>
                )}
              </div>
            ))}
            <p className="note">{product.power}</p>
          </div>
          <div className="result" aria-label="Cost comparison">
            {ok ? (
              <>
                <div className="eyebrow">Estimated annual difference</div>
                <div
                  className="amount"
                  data-size={
                    money(Math.abs(result.year)).length +
                      (result.year < 0 ? 1 : 0) >
                    11
                      ? "long"
                      : money(Math.abs(result.year)).length > 8
                        ? "medium"
                        : "normal"
                  }
                >
                  <Value value={result.year} />
                </div>
                <p className="delta">
                  {result.percent === 0 ? (
                    "Both cost the same to run in this example."
                  ) : (
                    <>
                      CAVE costs{" "}
                      <b>
                        <Value value={Math.abs(result.percent)} percent />{" "}
                        {result.percent < 0 ? "more" : "less"}
                      </b>{" "}
                      to run in this example.
                    </>
                  )}
                </p>
                <div className="bars">
                  {(["ac", "cave"] as const).map((key, i) => (
                    <div key={key}>
                      <div className="between">
                        <span>{i ? product.name : "Conventional AC"}</span>
                        <strong>
                          <Value value={result[key]} />
                        </strong>
                      </div>
                      <div className="track">
                        <div
                          style={{
                            width:
                              (result[key] / Math.max(result.ac, result.cave)) *
                                100 +
                              "%",
                          }}
                        />
                      </div>
                    </div>
                  ))}
                  <div className="between month">
                    Monthly difference
                    <strong>
                      <Value value={result.month} />
                    </strong>
                  </div>
                  <small>
                    Monthly costs assume 30 days of use. Annual costs use your
                    selected days.
                  </small>
                </div>
              </>
            ) : (
              <p>Check the highlighted inputs to see your estimate.</p>
            )}
          </div>
        </div>
        <div className="sr" role="status">
          {ok
            ? "Estimated annual difference " +
              money(result.year) +
              ", monthly difference " +
              money(result.month)
            : "Check inputs"}
        </div>
        <p className="note disclaimer">
          Estimates assume constant power and compare electricity costs only.
          Actual costs and cooling depend on climate, room conditions, settings
          and usage. An evaporative cooler and an AC deliver different levels of
          cooling.
        </p>
      </div>
    </section>
  );
}
const alternatives = ["Traditional air cooler", "Conventional AC"];

function ComparisonPicker({
  value,
  onChange,
}: {
  value: number;
  onChange: (index: number) => void;
}) {
  const trigger = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const open = active !== null;
  const close = () => setActive(null);
  const choose = (index: number) => {
    onChange(index);
    close();
    trigger.current?.focus({ preventScroll: true });
  };

  useLayoutEffect(() => {
    if (!open) return;
    const button = trigger.current!;
    const popup = list.current!;
    const outside = (e: PointerEvent) => {
      if (!button.parentElement?.contains(e.target as Node)) close();
    };
    const position = () => {
      const rect = button.parentElement!.getBoundingClientRect();
      const top = document
        .querySelector("header")!
        .getBoundingClientRect().bottom;
      const bottom =
        document.querySelector(".mobile-bar")?.getBoundingClientRect().top ??
        innerHeight;
      if (!rect.width || rect.bottom <= top || rect.top >= bottom)
        return close();
      const above = rect.top - top;
      const below = bottom - rect.bottom;
      const needed = popup.offsetHeight + 12;
      const flip = below < needed && above > below;
      popup.classList.toggle("opens-up", flip);
      // Short landscape screens may need a few extra pixels above the sticky bar.
      if (Math.max(above, below) < needed) {
        window.scrollBy({
          top: flip ? above - needed : needed - below,
          behavior: "instant",
        });
      }
    };
    position();
    document.addEventListener("pointerdown", outside);
    window.addEventListener("resize", position);
    return () => {
      document.removeEventListener("pointerdown", outside);
      window.removeEventListener("resize", position);
    };
  }, [open]);

  return (
    <div className="select">
      <label id="compare-label" htmlFor="compare-trigger">
        Compare CAVE with
      </label>
      <button
        type="button"
        ref={trigger}
        id="compare-trigger"
        role="combobox"
        aria-labelledby="compare-label"
        aria-controls="compare-options"
        aria-expanded={open}
        aria-activedescendant={open ? "alternative-" + active : undefined}
        onClick={() => setActive(open ? null : value)}
        onBlur={close}
        onKeyDown={(e) => {
          if (e.metaKey || e.ctrlKey) return;
          const last = alternatives.length - 1;
          switch (e.key) {
            case "ArrowDown":
              setActive(Math.min(last, (active ?? value) + 1));
              break;
            case "ArrowUp":
              setActive(Math.max(0, (active ?? value) - 1));
              break;
            case "Home":
              setActive(0);
              break;
            case "End":
              setActive(last);
              break;
            case "Enter":
            case " ":
              if (active === null) setActive(value);
              else choose(active);
              break;
            case "Escape":
              close();
              break;
            case "Tab":
              close();
              return;
            default: {
              const match = alternatives.findIndex((name) =>
                name.toLowerCase().startsWith(e.key.toLowerCase()),
              );
              if (match === -1) return;
              setActive(match);
            }
          }
          e.preventDefault();
        }}
      >
        {alternatives[value]} <ChevronDown size={18} aria-hidden="true" />
      </button>
      <ul
        ref={list}
        id="compare-options"
        role="listbox"
        aria-labelledby="compare-label"
        hidden={!open}
      >
        {alternatives.map((name, i) => (
          <li
            key={name}
            id={"alternative-" + i}
            role="option"
            aria-selected={value === i}
            className={active === i ? "highlight" : undefined}
            onMouseDown={(e) => e.preventDefault()}
            onPointerMove={(e) => {
              if (e.pointerType === "mouse") setActive(i);
            }}
            onClick={() => choose(i)}
          >
            {name}
            {value === i && <Check size={18} aria-hidden="true" />}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ProductComparison() {
  const [choice, set] = useState(0);
  return (
    <section className="frame pad comparison" id="compare" data-choice={choice}>
      <div className="eyebrow">Compare cooling systems</div>
      <h2 className="reveal">
        Choose what works <br />
        for your home.
      </h2>
      <ComparisonPicker value={choice} onChange={set} />
      <table>
        <thead>
          <tr>
            {["At a glance", product.name, ...alternatives].map((x) => (
              <th key={x} scope="col">
                {x}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {compare.map(([label, ...row]) => (
            <tr key={label}>
              <th scope="row">{label}</th>
              {row.map((x, k) => (
                <td key={k}>{x}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="note">
        Typical configurations only. Check the model, local humidity and
        installation requirements before choosing.
      </p>
    </section>
  );
}
