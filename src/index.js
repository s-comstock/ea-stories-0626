/*--------------------
Import Components
--------------------*/
import { initBunnyPlayer } from "./components/bunny-player.js"
import { initBunnyPlayerBackground } from "./components/bunny-background.js"
import { initBunnyLightboxPlayer } from "./components/bunny-lightbox.js"
import { initSmoothScroll } from "./components/smooth-scroll.js"
import { initPageLoad } from "./components/load.js"
import { initParallax } from "./components/parallax.js"
import { initTextBlurScroll } from "./components/blurry-text-scroll.js"
import { initHorizontalScrolling } from "./components/horizontal-scroll.js"

console.log("SCD-CF-STARTER HERE")

window.addEventListener("load", () => {
  initPageLoad()
  initBunnyPlayer()
  initBunnyPlayerBackground()
  initBunnyLightboxPlayer()
  initSmoothScroll()
  initTextBlurScroll()
  initParallax()
  initHorizontalScrolling()
})
