//Typing Animation//
var typed= new Typed(".multiple-text", {
    strings:["Frontend Developer","YouTuber","Blogger"],
    typeSpeed:100,
    backSpeed:100,
    backDelay:1000,
    loop:true
})
//Toggle Nav Bar on Mobile//
let menuIcon = document.querySelector("#menu-icon");
let navbar = document.querySelector(".navbar");

menuIcon.onclick = () => {
    navbar.classList.toggle("active");
};
//Highlight Active Nav Link on Scroll//
let sections = document.querySelectorAll("section");
let navLinks = document.querySelectorAll("header nav a");

window.onscroll = () => {
  sections.forEach(sec => {
    let top = window.scrollY;
    let offset = sec.offsetTop - 150;
    let height = sec.offsetHeight;
    let id = sec.getAttribute("id");

    if (top >= offset && top < offset + height) {
      navLinks.forEach(link => {
        link.classList.remove("active");
        document
          .querySelector("header nav a[href*=" + id + "]")
          .classList.add("active");
      });
    }
  });
//Close Nav Bar after clicking a link(mobile UX Improvement)//
navLinks.forEach(link => {
    link.onclick = () => {
      navbar.classList.remove("active");
    };
  });
};
