const menuIcon = document.querySelector('.menu-icon');
const navLinks = document.querySelector('.nav-links');

menuIcon.addEventListener('click', () => {
  navLinks.classList.toggle('show');
});


// Fungsi untuk melakukan scroll smooth
function scrollToSection(event) {
    event.preventDefault();
    const targetId = this.getAttribute('href');
    const targetElement = document.querySelector(targetId);
    targetElement.scrollIntoView({ behavior: 'smooth' });
}

// Ambil semua link pada navbar
const navLinks = document.querySelectorAll('nav a');

// Tambahkan event listener pada setiap link
navLinks.forEach(link => {
    link.addEventListener('click', scrollToSection);
});

$(document).ready(function() {
  $(window).scroll(function() {
    var videoTop = $('#testVideo').offset().top;
    var windowTop = $(window).scrollTop();

    if (windowTop >= videoTop) {
      $('#testVideo').get(0).play();
    } else {
      $('#testVideo').get(0).pause();
    }
  });
});
