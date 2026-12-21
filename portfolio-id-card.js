class PortfolioIdCard {
  constructor(element) {
    this.element = element;
    this.front = element.querySelector(".id-card-front");
    this.back = element.querySelector(".id-card-back");
    this.flip = element.querySelector(".id-card-flip");
    this.returnButton = element.querySelector(".id-card-return");
    this.backHeading = element.querySelector(".id-card-back-heading");
    this.motionButton = element.querySelector(".id-card-motion");
    this.motionLabel = element.querySelector(".id-card-motion-label");
    this.reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!this.front || !this.back || !this.flip || !this.returnButton || !this.motionButton) return;

    this.flip.addEventListener("click", () => this.setFlipped(true));
    this.back.addEventListener("click", (event) => {
      if (event.target.closest("a, button, input, select, textarea, summary")) return;
      if (window.getSelection()?.isCollapsed === false) return;
      this.setFlipped(false);
    });
    element.querySelectorAll(".id-card-header, .id-card-footer").forEach((surface) => {
      surface.addEventListener("click", (event) => {
        if (event.target.closest("button, a")) return;
        this.setFlipped(!element.classList.contains("is-flipped"));
      });
    });
    this.returnButton.addEventListener("click", () => this.setFlipped(false));
    this.motionButton.addEventListener("click", () => {
      this.setMotionPaused(!this.element.classList.contains("motion-paused"));
    });
    this.reducedMotion.addEventListener("change", (event) => {
      if (event.matches) this.setMotionPaused(true);
    });

    this.setFlipped(false, false);
    this.setMotionPaused(this.reducedMotion.matches);
    element.classList.add("is-ready");
    this.loadPortrait();
  }

  setFlipped(flipped, moveFocus = true) {
    this.element.classList.toggle("is-flipped", flipped);
    this.flip.setAttribute("aria-expanded", String(flipped));
    this.front.inert = flipped;
    this.back.inert = !flipped;
    this.front.setAttribute("aria-hidden", String(flipped));
    this.back.setAttribute("aria-hidden", String(!flipped));
    if (moveFocus) {
      (flipped ? (this.backHeading || this.returnButton) : this.flip).focus({ preventScroll: true });
    }
  }

  setMotionPaused(paused) {
    this.element.classList.toggle("motion-paused", paused);
    this.motionButton.setAttribute("aria-pressed", String(paused));
    this.motionLabel.textContent = paused ? "Resume motion" : "Pause motion";
  }

  async loadPortrait() {
    const image = this.element.querySelector(".id-card-portrait img");
    const loader = this.element.querySelector(".id-card-portrait-loader");
    if (!image || !loader || this.reducedMotion.matches) return;

    loader.hidden = false;
    const loaded = image.complete ? Promise.resolve() : new Promise((resolve) => {
      image.addEventListener("load", resolve, { once: true });
      image.addEventListener("error", resolve, { once: true });
    });
    let deadline;
    const timeout = new Promise((resolve) => { deadline = window.setTimeout(resolve, 5000); });
    await Promise.all([
      Promise.race([loaded, timeout]),
      new Promise((resolve) => window.setTimeout(resolve, 1100)),
    ]);
    window.clearTimeout(deadline);
    loader.hidden = true;
  }
}

document.querySelectorAll("[data-portfolio-id-card]").forEach((element) => {
  new PortfolioIdCard(element);
});
