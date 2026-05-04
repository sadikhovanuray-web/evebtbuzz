const slider = document.querySelector(".slide");
const track = document.querySelector(".allcards");
let cards = document.querySelectorAll(".card");

let index = 1;
let interval;

const firstClone = cards[0].cloneNode(true);
const lastClone = cards[cards.length - 1].cloneNode(true);

track.appendChild(firstClone);
track.insertBefore(lastClone, cards[0]);

cards = document.querySelectorAll(".card");

const gap = 20;

function getWidth() {
  return cards[0].offsetWidth + gap;
}

function moveToCenter() {
  const sliderWidth = slider.offsetWidth;
  const cardWidth = getWidth();

  const offset = (sliderWidth / 2) - (cardWidth / 2);

  track.style.transform =
    `translateX(${offset - (index * cardWidth)}px)`;
}

function setActive() {
  cards.forEach(c => c.classList.remove("active"));
  cards[index].classList.add("active");
}

function slide() {
  index++;

  track.style.transition = "transform 0.6s ease";

  moveToCenter();
  setActive();
}

interval = setInterval(slide, 2500);

track.addEventListener("transitionend", () => {

  const cardWidth = getWidth();

  if (index >= cards.length - 1) {

    track.style.transition = "none";
    index = 1;

    moveToCenter();

    // 🔥 reflow trick (donmanı öldürür)
    track.offsetHeight;

    track.style.transition = "transform 0.6s ease";
  }

  if (index <= 0) {

    track.style.transition = "none";
    index = cards.length - 2;

    moveToCenter();

    track.offsetHeight;

    track.style.transition = "transform 0.6s ease";
  }

});

cards.forEach((card, i) => {

  card.addEventListener("click", () => {

    clearInterval(interval);

    index = i;

    track.style.transition = "transform 0.6s ease";
    moveToCenter();
    setActive();

    interval = setInterval(slide, 2500);
  });

});

const aboutSection = document.querySelector(".review-img");

window.addEventListener("scroll", () => {
    const top = aboutSection.getBoundingClientRect().top;

    if (top < window.innerHeight - 100) {
        aboutSection.classList.add("show");
    }
});

function goPage(page) {
  window.location.href = page;
}

document.getElementById("joinform").addEventListener("submit", function(e){
  e.preventDefault();

  if (this.checkValidity()) {
    alert("Registration successful🎉 welcome to event world!");
  } else {
    this.reportValidity();
  }
});