
let splitContainers = document.querySelectorAll('.js-split-text');
splitContainers.forEach(container => {
  container.querySelectorAll('p').forEach(p => {
    new SplitText(p, { type: "lines", linesClass: "lineChild" });
    new SplitText(p, { type: "lines", linesClass: "lineParent" });
  });
});


let splitContainers2 = document.querySelectorAll('.js-split-text-v2');
splitContainers2.forEach(container => {
  container.querySelectorAll('p').forEach(p => {
    new SplitText(p, { type: "lines", linesClass: "SplitTextChild" });
    new SplitText(p, { type: "lines", linesClass: "SplitTextParent" });
  });
});
// Функция для запуска анимации
function activateSplitText(){
  let splitTextElements = document.querySelectorAll(".lineChild");
  splitTextElements.forEach((element) => {
    gsap.fromTo(element, {
      y: "110%",
    },{
      duration: 1,
      y: "0",
      stagger: 0.1,
      ease: "power4.out",
      scrollTrigger: {
        trigger: element,
        start: "top 80%",
        end: "bottom 20%",
        toggleActions: "play pause resume reverse",
        // markers: 'true'
      },
    });
  });
}


let buttonsMore = document.querySelectorAll('.button-more');
buttonsMore.forEach(button => {
  button.addEventListener('click', (event) => {
    console.log(button.parentElement);
    button.parentElement.classList.toggle('is_open');
  })
})

//anim clip
document.addEventListener("DOMContentLoaded", () => {
  gsap.utils.toArray(".anim-clip").forEach((item) => {
    ScrollTrigger.create({
      trigger: item,
      start: "top bottom",
      end: "center center",
      scrub: 0.5,
      // markers: true,
      animation: gsap.fromTo(
        item,
        {
          clipPath: "polygon(25% 25%, 75% 40%, 100% 100%, 0% 100%)",
        },
        {
          clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
          ease: "none",
        }
      ),
    });
    ScrollTrigger.create({
      trigger: item,
      start: "bottom bottom",
      end: "bottom top",
      scrub: 0.5,
      animation: gsap.fromTo(
        item,
        {
          clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        },
        {
          clipPath: "polygon(0% 0%, 100% 0%, 75% 60%, 25% 75%)",
          ease: "none",
        }
      ),
    });
  });
  ScrollTrigger.refresh();
});
