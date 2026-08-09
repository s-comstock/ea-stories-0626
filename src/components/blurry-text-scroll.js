/*--------------------
Blurry Text Scroll
--------------------*/
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { SplitText } from "gsap/SplitText"

gsap.registerPlugin(ScrollTrigger, SplitText)

export function initTextBlurScroll() {
  const textBlurWrappers = document.querySelectorAll("[data-text-blur-wrapper]")
  let tl
  let splits = [] // Store split instances for cleanup/reuse

  // Loop through each wrapper
  textBlurWrappers.forEach(wrapper => {
    // Find the text element inside THIS wrapper
    const textBlurs = wrapper.querySelectorAll("[data-text-blur]")

    // Loop through each text element
    textBlurs.forEach(textBlur => {
      // Split text into lines
      const split = new SplitText(textBlur, {
        type: "lines",
        linesClass: "blurLine"
      })
      splits.push(split) // Store reference

      // Read custom values from data attributes
      const startPosition = textBlur.dataset.blurStart || "top 70%"
      const endPosition = textBlur.dataset.blurEnd || "center center"
      const delay = parseFloat(textBlur.dataset.blurDelay) || 0
      const duration = parseFloat(textBlur.dataset.blurDuration) || 1
      const lineStagger = parseFloat(textBlur.dataset.blurLineStagger) || 0.05

      // Create scroll-linked timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapper,
          start: startPosition,
          end: endPosition,
          scrub: 1
        }
      })

      tl.from(
        split.lines,
        {
          filter: "blur(1rem)",
          autoAlpha: 0,
          duration: duration,
          stagger: lineStagger
        },
        0
      )
    })
  })
}
