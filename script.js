// Initialize Swiper for the apartment gallery
var swiper = new Swiper('.swiper-container.galerija', {
    slidesPerView: 1, // Default to 1 slide on very small screens
    spaceBetween: 20, // Space between slides
    loop: true, // Enable continuous loop mode
    autoplay: { // Optional: Auto-play the carousel
        delay: 5000, // Delay in milliseconds between slides
        disableOnInteraction: false, // Keep autoplaying even after user interaction
    },
    pagination: {
        el: '.swiper-pagination', // The element that contains the pagination dots
        clickable: true, // Make dots clickable to navigate
    },
    navigation: {
        nextEl: '.swiper-button-next', // The element that contains the next button
        prevEl: '.swiper-button-prev', // The element that contains the previous button
    },
    // Responsive breakpoints
    breakpoints: {
        // when window width is >= 640px
        640: {
            slidesPerView: 2, // Show 2 slides on medium screens
            spaceBetween: 20
        },
        // when window width is >= 768px (you have specific styles for this)
        768: {
            slidesPerView: 2, // You can adjust this based on your CSS breakpoints
            spaceBetween: 20
        },
        // when window width is >= 1024px
        1024: {
            slidesPerView: 3, // Show 3 slides on larger screens
            spaceBetween: 30
        },
        // when window width is >= 1200px
        1200: {
            slidesPerView: 3, // Or maybe 4, depending on max-width of container
            spaceBetween: 30
        }
    }
});

// Optional: JavaScript for your mobile menu toggle (if not handled purely by CSS)
// You already have the CSS for this using the checkbox trick, so JS might not be strictly necessary for that.
// If you need more complex mobile menu behavior, you'd add it here.
// Example:
// const menuToggle = document.getElementById('prekidac');
// const navMenu = document.querySelector('nav');
//
// menuToggle.addEventListener('change', function() {
//     if (this.checked) {
//         navMenu.style.display = 'block';
//     } else {
//         navMenu.style.display = 'none';
//     }
// });

