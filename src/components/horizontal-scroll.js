/*--------------------
Horizontal Scroll Section
--------------------*/
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export function initHorizontalScrolling() {
  const mm = gsap.matchMedia()
  mm.add(
    {
      isMobile: "(max-width:479px)",
      isMobileLandscape: "(max-width:767px)",
      isTablet: "(max-width:991px)",
      isDesktop: "(min-width:992px)"
    },
    context => {
      const { isMobile, isMobileLandscape, isTablet } = context.conditions
      const ctx = gsap.context(() => {
        const wrappers = document.querySelectorAll("[data-horizontal-scroll-wrap]")
        if (!wrappers.length) return
        wrappers.forEach(wrap => {
          const panels = gsap.utils.toArray("[data-horizontal-scroll-panel]", wrap)
          if (panels.length < 2) return

          const bgContainer = wrap.querySelector("[data-horizontal-scroll-bg]")
          const images = bgContainer ? gsap.utils.toArray("[data-horizontal-img]", bgContainer) : []

          // Set initial image opacity (first image visible)
          if (images.length > 0) {
            gsap.set(images, { opacity: 0 })
            gsap.set(images[0], { opacity: 1 })
          }

          // Check if horizontal scroll is disabled at this breakpoint
          const disable = wrap.getAttribute("data-horizontal-scroll-disable")
          const isHorizontalDisabled = (disable === "mobile" && isMobile) || (disable === "mobileLandscape" && isMobileLandscape) || (disable === "tablet" && isTablet)

          if (isHorizontalDisabled) {
            // Mobile layout: fade images based on which panel is in view
            if (images.length > 0 && panels.length > 0) {
              const imageObserver = new IntersectionObserver(
                entries => {
                  entries.forEach(entry => {
                    if (entry.isIntersecting) {
                      const panelIndex = panels.indexOf(entry.target)
                      if (panelIndex !== -1 && panelIndex < images.length) {
                        images.forEach((img, idx) => {
                          gsap.to(img, {
                            opacity: idx === panelIndex ? 1 : 0,
                            duration: 1.2,
                            overwrite: "auto"
                          })
                        })
                      }
                    }
                  })
                },
                {
                  root: null,
                  threshold: 0.3 // adjust if needed (0–1, how much of panel must be visible)
                }
              )

              panels.forEach(panel => {
                imageObserver.observe(panel)
              })
            }
          } else {
            // Desktop/tablet: horizontal scroll with image fade
            const scrollDistance = wrap.scrollWidth - window.innerWidth

            gsap.to(panels, {
              x: () => -scrollDistance,
              ease: "none",
              scrollTrigger: {
                trigger: wrap,
                start: "top top",
                end: () => "+=" + scrollDistance,
                scrub: true,
                pin: true,
                invalidateOnRefresh: true,
                refreshPriority: 1, // higher = calculated sooner, try 1 first
                onUpdate: self => {
                  const progress = self.progress
                  const imageIndex = Math.round(progress * (images.length - 1))

                  images.forEach((img, idx) => {
                    gsap.to(img, {
                      opacity: idx === imageIndex ? 1 : 0,
                      duration: 1.2,
                      overwrite: "auto"
                    })
                  })
                }
              }
            })
          }
        })
      })
      return () => ctx.revert() // cleanup
    }
  )
  ScrollTrigger.refresh()
}
