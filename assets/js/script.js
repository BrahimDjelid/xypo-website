const sideNav = document.getElementById("sideNav");
const menuBtn = document.getElementById("menuBtn");
const links = document.querySelectorAll("li a");
const backToTopBtn = document.querySelector(".back-to-top");

sideNav.style.right = "-250px";

menuBtn.onclick = function () {
  if (sideNav.style.right === "-250px") {
    sideNav.style.right = "0";
  } else {
    sideNav.style.right = "-250px";
  }
};

links.forEach((link) => {
  link.addEventListener("click", () => {
    sideNav.style.right = "-250px";
  });
});

window.addEventListener("scroll", () => {
  if (window.pageYOffset > 300) {
    backToTopBtn.classList.add("visible");
  } else {
    backToTopBtn.classList.remove("visible");
  }

  document.querySelectorAll("section").forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;

    if (window.pageYOffset >= sectionTop - sectionHeight / 2) {
      section.classList.add("visible");
    }
  });
});

backToTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

window.addEventListener("load", () => {
  document.querySelector("header").style.opacity = "1";

  document.querySelector("section").classList.add("visible");
});
