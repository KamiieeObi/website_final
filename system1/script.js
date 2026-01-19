/*  PROJECT FLIP ON SCROLL (UP & DOWN)*/
const cards = document.querySelectorAll(".project-card .card");
let lastScrollY = window.scrollY;

cards.forEach(card => {
  gsap.set(card, { rotateY: 180, opacity: 0 });

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      const currentScrollY = window.scrollY;
      const scrollingDown = currentScrollY > lastScrollY;

      gsap.set(card, {
        rotateY: scrollingDown ? 180 : -180,
        opacity: 0
      });

      gsap.to(card, {
        rotateY: 0,
        opacity: 1,
        duration: 1.4,
        ease: "power3.out",
        delay: Math.random() * 0.25
      });

      lastScrollY = currentScrollY;
    });
  }, {
    threshold: 0.35
  });

  observer.observe(card);
});


/* VIEW MORE TOGGLE */
document.querySelectorAll(".view-btn").forEach(btn => {
  btn.addEventListener("click", e => {
    e.stopPropagation();

    const paragraph = btn.nextElementSibling;

    if (paragraph.style.maxHeight) {
      paragraph.style.maxHeight = null;
    } else {
      paragraph.style.maxHeight = paragraph.scrollHeight + "px";
    }
  });
});


/* CANVA LINKS (IMAGE CLICK) */
document.querySelectorAll(".project-card").forEach(card => {
  const link = card.dataset.canva;
  if (link) {
    const img = card.querySelector(".card-img");
    img.addEventListener("click", () => {
      window.open(link, "_blank");
    });
  }
});


/* LANDING PAGE FREE FALL (FLIP + BIG BOUNCE)*/

window.addEventListener("load", () => {
  const profile = document.querySelector(".poker-profile-wrapper");
  const landing = document.querySelector("section, header, .hero");

  if (!profile || !landing) return;

  const REST_TOP = 140;
  const HIDE_TOP = -520;
  let active = false;

  /* INITIAL STATE */
  gsap.set(profile, {
    top: HIDE_TOP,
    opacity: 0,
    rotateY: -90,
    rotateX: 35
  });

  /* FALL WITH FLIPS */
  function fallProfile() {
    if (active) return;
    active = true;

    const tl = gsap.timeline();

    tl.set(profile, { opacity: 1 })

      /* MAIN FALL + FLIPS */
      .to(profile, {
        top: REST_TOP,
        rotateY: 720,          // 2 full flips
        rotateX: 0,
        duration: 3.6,
        ease: "power2.out"
      })

      /* BIG, CONFIDENT BOUNCE */
      .to(profile, {
        top: REST_TOP - 60,
        duration: 0.45,
        ease: "power3.out"
      })
      .to(profile, {
        top: REST_TOP,
        duration: 0.9,
        ease: "elastic.out(1, 0.35)"
      });
  }

  /* FADE OUT + RESET */
  function hideProfile() {
    if (!active) return;
    active = false;

    gsap.timeline({
      onComplete: () => {
        gsap.set(profile, {
          top: HIDE_TOP,
          rotateY: -90,
          rotateX: 35
        });
      }
    })
      .to(profile, {
        opacity: 0,
        duration: 1.0,
        ease: "power2.out"
      });
  }

  /* LANDING PAGE OBSERVER */
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        entry.isIntersecting ? fallProfile() : hideProfile();
      });
    },
    { threshold: 0.6 }
  );

  observer.observe(landing);
});

