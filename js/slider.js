const track = document.getElementById("slider-track");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const dots = document.querySelectorAll(".dot");

const slides = Array.from(track.children);
const total = slides.length;          // 本物のスライド数(3)
const slideCount = total + 2;         // クローン込みの総数(5)

// 先頭の前に「最後のスライドのクローン」、末尾に「最初のスライドのクローン」を追加
const firstClone = slides[0].cloneNode(true);
const lastClone = slides[total - 1].cloneNode(true);
track.appendChild(firstClone);
track.insertBefore(lastClone, slides[0]);

let current = 1; // クローンの分だけ +1 したところが「本物の1枚目」

// 実際の(クローンではない)スライド番号を返す
function getRealIndex(index){
    if (index === 0) return total - 1;
    if (index === slideCount - 1) return 0;
    return index - 1;
}

function updateDots(realIndex){
    dots.forEach(dot => dot.classList.remove("active"));
    dots[realIndex].classList.add("active");
}

function goToSlide(index, withTransition = true){
    track.style.transition = withTransition ? "transform .5s ease" : "none";
    current = index;
    track.style.transform = `translateX(-${current * 100}%)`;
    updateDots(getRealIndex(index));
}

// 端のクローンに着いたら、アニメなしで本物の位置へワープ
track.addEventListener("transitionend", () => {
    if (current === 0){
        goToSlide(total, false);       // 先頭クローン → 本物の最後尾
    } else if (current === slideCount - 1){
        goToSlide(1, false);           // 末尾クローン → 本物の先頭
    }
});

nextBtn.addEventListener("click", () => goToSlide(current + 1));
prevBtn.addEventListener("click", () => goToSlide(current - 1));

dots.forEach((dot, i) => {
    dot.addEventListener("click", () => goToSlide(i + 1));
});

let autoSlide = setInterval(() => {
    goToSlide(current + 1);
}, 4000);

// 初期表示(アニメなしでセット)
goToSlide(1, false);