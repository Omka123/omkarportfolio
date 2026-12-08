"use client";

import { useEffect, useRef } from "react";

export default function PortfolioEffects() {
  const progressRef = useRef(null);

  useEffect(() => {
    const progress = progressRef.current;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    let frame = 0;
    let activeCard = null;

    function updateProgress() {
      const distance = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.transform = `scaleX(${distance > 0 ? Math.min(1, Math.max(0, window.scrollY / distance)) : 0})`;
      frame = 0;
    }
    function scheduleProgress() {
      if (!frame) frame = requestAnimationFrame(updateProgress);
    }
    function resetCard() {
      if (!activeCard) return;
      ["--tilt-x", "--tilt-y", "--spot-x", "--spot-y"].forEach(name => activeCard.style.removeProperty(name));
      activeCard.removeAttribute("data-pointer-active");
      activeCard = null;
    }
    function movePointer(event) {
      if (motion.matches || !pointer.matches) return;
      const card = event.target.closest(".project-card, .featured");
      if (card !== activeCard) resetCard();
      if (!card) return;
      activeCard = card;
      const bounds = card.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width;
      const y = (event.clientY - bounds.top) / bounds.height;
      card.style.setProperty("--tilt-x", `${(0.5 - y) * 4}deg`);
      card.style.setProperty("--tilt-y", `${(x - 0.5) * 4}deg`);
      card.style.setProperty("--spot-x", `${x * 100}%`);
      card.style.setProperty("--spot-y", `${y * 100}%`);
      card.setAttribute("data-pointer-active", "true");
    }

    const resize = new ResizeObserver(scheduleProgress);
    resize.observe(document.body);
    updateProgress();
    window.addEventListener("scroll", scheduleProgress, { passive: true });
    window.addEventListener("resize", scheduleProgress);
    document.addEventListener("pointermove", movePointer, { passive: true });
    document.addEventListener("pointerleave", resetCard);
    window.addEventListener("blur", resetCard);
    motion.addEventListener("change", resetCard);
    return () => {
      resize.disconnect();
      cancelAnimationFrame(frame);
      resetCard();
      window.removeEventListener("scroll", scheduleProgress);
      window.removeEventListener("resize", scheduleProgress);
      document.removeEventListener("pointermove", movePointer);
      document.removeEventListener("pointerleave", resetCard);
      window.removeEventListener("blur", resetCard);
      motion.removeEventListener("change", resetCard);
    };
  }, []);

  return <div ref={progressRef} className="scroll-progress" aria-hidden="true" />;
}
