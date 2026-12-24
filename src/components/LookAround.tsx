"use client";

import { useEffect } from "react";

/** From this far away (in px) the eyes look as far as they can. */
const FULL_LOOK_DISTANCE = 140;
/** After a finger lifts there is nothing to follow, so the eyes come back. */
const REST_AFTER_TOUCH_MS = 1200;

/**
 * Every pair of eyes on the page (the logo's and the team's) follows the mouse, or the
 * finger on a touch screen, scrolling included. One set of listeners serves them all: it
 * writes --look-x and --look-y (-1 to 1) on each [data-eyes] group and globals.css moves it.
 */
export function LookAround() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let frame = 0;
    let restTimer = 0;

    const allEyes = () => document.querySelectorAll<SVGGElement>("[data-eyes]");

    const lookAt = (x: number, y: number) => {
      window.clearTimeout(restTimer);
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        // Read every position first, then write, so the browser lays out once
        const looks = Array.from(allEyes(), (eyes) => {
          // The parent holds still while the eyes move, so they don't chase themselves
          const box = (eyes.parentElement ?? eyes).getBoundingClientRect();
          const dx = x - (box.left + box.width / 2);
          const dy = y - (box.top + box.height / 2);
          const distance = Math.hypot(dx, dy) || 1;
          const pull = Math.min(1, distance / FULL_LOOK_DISTANCE) / distance;

          return { eyes, x: dx * pull, y: dy * pull };
        });

        for (const look of looks) {
          look.eyes.style.setProperty("--look-x", look.x.toFixed(2));
          look.eyes.style.setProperty("--look-y", look.y.toFixed(2));
        }
      });
    };

    const rest = () => {
      cancelAnimationFrame(frame);
      for (const eyes of allEyes()) {
        eyes.style.removeProperty("--look-x");
        eyes.style.removeProperty("--look-y");
      }
    };

    const onPointer = (event: PointerEvent) => {
      if (event.pointerType !== "touch") {
        lookAt(event.clientX, event.clientY);
      }
    };

    // Touch events, because pointer events stop as soon as a finger starts to scroll
    const onTouch = (event: TouchEvent) => {
      const finger = event.touches[0];

      if (finger) {
        lookAt(finger.clientX, finger.clientY);
      }
    };

    const onTouchEnd = () => {
      window.clearTimeout(restTimer);
      restTimer = window.setTimeout(rest, REST_AFTER_TOUCH_MS);
    };

    const page = document.documentElement;
    const passive = { passive: true };

    window.addEventListener("pointermove", onPointer, passive);
    page.addEventListener("mouseleave", rest);
    window.addEventListener("touchstart", onTouch, passive);
    window.addEventListener("touchmove", onTouch, passive);
    window.addEventListener("touchend", onTouchEnd, passive);
    window.addEventListener("touchcancel", onTouchEnd, passive);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(restTimer);
      window.removeEventListener("pointermove", onPointer);
      page.removeEventListener("mouseleave", rest);
      window.removeEventListener("touchstart", onTouch);
      window.removeEventListener("touchmove", onTouch);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("touchcancel", onTouchEnd);
    };
  }, []);

  return null;
}
