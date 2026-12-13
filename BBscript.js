
// functions to have the carousel work to navigate through the images

const track = document.querySelector('.carousel-track');
const slides = document.querySelectorAll('.carousel-track img');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');
let index = 0;

//function to show the image in the carousel

function showSlide(i) {
    index = (i + slides.length) % slides.length;
    track.style.transform = `translateX(-${index * 100}%)`;
}
//function as arrow buttons

prevBtn.addEventListener('click', () => showSlide(index - 1));
nextBtn.addEventListener('click', () => showSlide(index + 1));

//function to navigate through these specific images

var images = [
    "img.jpg",
    "img4.jpg",
    "img6.jpg",
    "img10.jpg",
    "img11.jpg"

]
