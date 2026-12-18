import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

gsap.registerPlugin(ScrollTrigger);

export function startMotion(
  section: HTMLElement,
  header: HTMLElement,
  update: (progress: number) => void,
) {
  const chapters = ScrollTrigger.create({
    trigger: section,
    start: () => "top " + header.offsetHeight,
    end: "bottom bottom",
    onUpdate: (self) => update(self.progress),
    onRefresh: (self) => update(self.progress),
  });
  const mm = gsap.matchMedia();
  mm.add("(pointer: fine) and (min-width: 1025px)", () => {
    const lenis = new Lenis({
      duration: 1.05,
      anchors: true,
      prevent: (el) => el.nodeName === "DIALOG",
    });
    const tick = (time: number) => lenis.raf(time * 1000);
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(tick);
    // React mounts the dialog just before showModal() and removes it on close.
    const lock = () =>
      document.querySelector("dialog") ? lenis.stop() : lenis.start();
    const watcher = new MutationObserver(lock);
    watcher.observe(document.getElementById("root")!, { childList: true });
    lock();
    return () => {
      watcher.disconnect();
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  });
  const resize = new ResizeObserver(() => chapters.refresh());
  resize.observe(document.querySelector("main")!);
  return () => {
    resize.disconnect();
    chapters.kill();
    mm.revert();
  };
}
