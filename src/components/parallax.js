/*--------------------
Image Parallax
--------------------*/

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function initParallax() {
  const imageWrapper = document.querySelectorAll("[data-parallax-wrapper]");
  let tl;

  imageWrapper.forEach((wrapper) => {
    const image = wrapper.querySelector("[data-parallax-img]");

    if (!image) return;

    // Read custom values from data attributes
    const startPosition = wrapper.dataset.parallaxStart || "top bottom";
    const endPosition = wrapper.dataset.parallaxEnd || "bottom top";

    gsap.set(image, { scale: 1.05 });

    tl = gsap.timeline({
      scrollTrigger: {
        trigger: wrapper,
        start: startPosition,
        end: endPosition,
        scrub: 1
      }
    });

    tl.from(image, {
      yPercent: -5

    });

    tl.to(image, {
      yPercent: 5
    });
  });

  ScrollTrigger.refresh();
}