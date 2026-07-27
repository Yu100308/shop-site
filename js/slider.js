const images = [

    "images/banner/banner1.png",

    "images/banner/banner2.png",

    "images/banner/banner3.png"

];

let current = 0;

const sliderImage = document.getElementById("slider-image");

const prevBtn = document.getElementById("prevBtn");

const nextBtn = document.getElementById("nextBtn");

const dots = document.querySelectorAll(".dot");

function showSlide(index){

    current = index;

    sliderImage.src = images[current];

    dots.forEach(dot=>dot.classList.remove("active"));

    dots[current].classList.add("active");

}

nextBtn.addEventListener("click",()=>{

    current++;

    if(current>=images.length){

        current=0;

    }

    showSlide(current);

});

prevBtn.addEventListener("click",()=>{

    current--;

    if(current<0){

        current=images.length-1;

    }

    showSlide(current);

});

setInterval(()=>{

    current++;

    if(current>=images.length){

        current=0;

    }

    showSlide(current);

},5000);