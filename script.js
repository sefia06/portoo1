window.addEventListener("load", () => {
  document.querySelector(".hero-text").classList.add("show");
  document.querySelector(".hero-img").classList.add("show");
});






// animasi muncul saat scroll
window.addEventListener("scroll", () => {
  const aboutImg = document.querySelector(".about-img");
  const aboutText = document.querySelector(".about-text");

  const trigger = window.innerHeight * 0.85;

  if (aboutImg.getBoundingClientRect().top < trigger) {
    aboutImg.classList.add("show");
    aboutText.classList.add("show");
  }
});





window.addEventListener("scroll", () => {
  const skills = document.querySelector(".skills-section");
  const trigger = window.innerHeight * 0.85;

  if (skills.getBoundingClientRect().top < trigger) {
    skills.classList.add("show");

    // animasi progress bar
    const bars = document.querySelectorAll(".progress-bar");
    bars.forEach(bar => {
      bar.style.width = bar.getAttribute("data-width");
    });
  }
});



window.addEventListener("scroll", () => {
  const items = document.querySelectorAll(".project-item");
  const trigger = window.innerHeight * 0.85;

  items.forEach((item, i) => {
    if (item.getBoundingClientRect().top < trigger) {
      setTimeout(() => {
        item.classList.add("show");
      }, i * 150); // delay biar muncul satu-satu
    }
  });
});





window.addEventListener("scroll", () => {
  const contact = document.querySelector(".contact-box");
  const trigger = window.innerHeight * 0.85;

  if (contact.getBoundingClientRect().top < trigger) {
    contact.classList.add("show");
  }
});