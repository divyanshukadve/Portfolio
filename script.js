// =======================
// Navbar Sidebar Functions
// =======================
function openNav() {
  document.getElementById("mySidebar").style.width = "250px";
}

function closeNav() {
  document.getElementById("mySidebar").style.width = "0";
}

// =======================
// Home Page Typing Effect
// =======================
const typed = new Typed(".multiple-text", {
  strings: ["Frontend Developer", "Web Developer", "Software Engineer"],
  typeSpeed: 55,
  backSpeed: 50,
  backDelay: 1000,
  loop: true,
});

// =======================
// Mobile Slider for Projects & Certificates
// =======================
function initMobileSlider(containerSelector, trackSelector, itemSelector) {
  const container = document.querySelector(containerSelector);
  const slider = container.querySelector(trackSelector);
  const items = container.querySelectorAll(itemSelector);

  if (!container || !slider || items.length === 0) return;

  let index = 0;

  function update() {
    const itemWidth = items[0].offsetWidth;
    const gap = parseInt(getComputedStyle(slider).gap) || 0;
    const offset = -(index * (itemWidth + gap));
    slider.style.transform = `translateX(${offset}px)`;
  }

  container.addEventListener("click", (e) => {
    const rect = container.getBoundingClientRect();
    const clickX = e.clientX - rect.left;

    if (clickX < rect.width / 2 && index > 0) {
      index--;
      update();
    } else if (clickX >= rect.width / 2 && index < items.length - 1) {
      index++;
      update();
    }
  });

  window.addEventListener("resize", update);

  update();
}

// Initialize mobile sliders only if screen width < 900px
if (window.innerWidth < 900) {
  initMobileSlider(".projects-container", ".allProjects", ".project");
  initMobileSlider(".certificates-container", ".allCertificates", ".certificate");
}
