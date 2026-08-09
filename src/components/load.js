/*--------------------
Page Load JavaScript
--------------------*/

import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { SplitText } from "gsap/SplitText"

gsap.registerPlugin(ScrollTrigger, SplitText)

export function initPageLoad() {
  const pageLoadWrapper = document.querySelector("[data-page-load-wrapper]")
  const pageLoadOverlay = document.querySelector("[data-page-load-overlay]")

  let tl
  let splits = [] // Store split instances for cleanup/reuse

  if (!pageLoadWrapper) return // Safety check

  const pageLoadBlurs = pageLoadWrapper.querySelectorAll("[data-page-load-blur]")

  // Loop through each blur element inside the wrapper
  pageLoadBlurs.forEach(blur => {
    const split = new SplitText(blur, {
      type: "lines",
      linesClass: "pageBlurLine"
    })
    splits.push(split)

    const tl = gsap.timeline() // Initialize timeline here

    tl.set(split.lines, {
      filter: "blur(1rem)",
      opacity: 0,
      autoAlpha: 0
    })

    tl.set(pageLoadOverlay, {
      autoAlpha: 1
    })

    tl.to(pageLoadOverlay, {
      autoAlpha: 0,
      duration: 0.8
    })

    tl.to(
      split.lines,
      {
        filter: "blur(0rem)",
        autoAlpha: 1,
        duration: 1.2,
        stagger: 0.5
      },
      0
    )
  })
}
