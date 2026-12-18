// The standalone meeting copy can supply the same assets as embedded data.
declare global {
  interface Window {
    caveImages?: Record<string, string>;
  }
}
export function asset(name: string) {
  return window.caveImages?.[name] ?? "/images/" + name + ".webp";
}
