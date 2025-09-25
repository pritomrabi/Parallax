var mixer = mixitup(".portFolio");
AOS.init();

/*---------------Preloader-----*/

document.addEventListener("DOMContentLoaded", function () {
  let preloader = document.getElementById("preloader");
  let content = document.getElementById("content");
  setTimeout(function () {
    preloader.style.display = "none";
    content.style.display = "block";
  }, 3000);
});

/*---------------Navbar-----*/

function openNav() {
  document.getElementById("mySidenav").style.width = "100%";
}
function closeNav() {
  document.getElementById("mySidenav").style.width = "0";
}
document.addEventListener("DOMContentLoaded", () => {
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll("nav ul li a");

  function changeLinkState() {
    let index = sections.length;

    while (--index && window.scrollY + 50 < sections[index].offsetTop) {}

    navLinks.forEach((link) =>
      link.classList.remove("text-red-700", "text-red-700")
    );
    navLinks[index].classList.add("text-gray-700", "text-red-700");
  }

  changeLinkState();
  window.addEventListener("scroll", changeLinkState);
});

/*---------------Team-----*/

$(".teamSlider").slick({
  slidesToShow: 3,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 2000,
  prevArrow: "",
  nextArrow: "",
  dots: true,
  responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 3,
        infinite: true,
        dots: true,
      },
    },
    {
      breakpoint: 600,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
      },
    },
    {
      breakpoint: 480,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
      },
    },
  ],
});

/*------------------Scroll Back To Top Button-----*/

let mybutton = document.getElementById("scrollBtn");

window.onscroll = function () {
  scrollFunction();
};

function scrollFunction() {
  if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
    mybutton.style.display = "block";
  } else {
    mybutton.style.display = "none";
  }
}

function topFunction() {
  document.body.scrollTop = 0;
  document.documentElement.scrollTop = 0;
}

/*---------------work-----*/
document.addEventListener("DOMContentLoaded", function () {
  lightGallery(document.getElementById("lightgallery"), {
    zoom: true,
    share: true,
    download: true,
    actualSize: true,
    thumbnail: true,
    animateThumb: true,
    showThumbByDefault: true,
    selector: "a",
  });
});

/*---------------Server-Side Rendering code-----*/
document.addEventListener("contextmenu", (event) => event.preventDefault());
document.onkeydown = function (e) {
  if (e.keyCode == 123) {
    return false;
  }
  if (e.ctrlKey && e.shiftKey && e.keyCode == "I".charCodeAt(0)) {
    return false;
  }
  if (e.ctrlKey && e.shiftKey && e.keyCode == "J".charCodeAt(0)) {
    return false;
  }
  if (e.ctrlKey && e.keyCode == "U".charCodeAt(0)) {
    return false;
  }
};