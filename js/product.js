// ==========================
// URLから商品ID取得
// ==========================

const params = new URLSearchParams(window.location.search);
const id = Number(params.get("id"));

const product = products.find(item => item.id === id);

// ==========================
// 商品が存在しない
// ==========================

if (!product) {

    document.body.innerHTML = "<h1>商品が見つかりません。</h1>";

} else {

    // ==========================
    // 商品情報表示
    // ==========================

    document.getElementById("detail-title").textContent =
        product.title;

    document.getElementById("detail-release").textContent =
        product.releaseDate || "";

    document.getElementById("detail-code").textContent =
        product.productCode || "";

    document.getElementById("detail-maker").textContent =
        product.maker || "";

    document.getElementById("detail-genre").textContent =
        product.genre || "";

    document.getElementById("detail-country").textContent =
        product.country || "";

    document.getElementById("detail-accessories").textContent =
        product.accessories || "";

    document.getElementById("detail-weight").textContent =
        product.weight || "";

    document.getElementById("detail-size").textContent =
        `${product.height || "-"} × ${product.width || "-"} × ${product.depth || "-"}`;

    document.getElementById("detail-price").textContent =
        product.price;

    // ==========================
// レビュー平均評価
// ==========================

let averageRating = 0;

if (
    product.reviews &&
    product.reviews.length > 0
) {

    const totalStars =
        product.reviews.reduce(
            (sum, review) => sum + Number(review.stars || 0),
            0
        );

    averageRating =
        totalStars / product.reviews.length;

}

const starPercentage =
    (averageRating / 5) * 100;


document.getElementById("detail-rating").innerHTML = `

    <span
        class="product-average-stars"
        style="--rating:${starPercentage}%;">
        ★★★★★
    </span>

`;

    document.getElementById("detail-description").innerHTML =
    product.description || "";

    document.getElementById("detail-developer").textContent =
        product.developerComment || "";

// ==========================
// 制作者情報
// ==========================

const creator = document.getElementById("detail-creator");
const x = document.getElementById("creator-x");
const pict = document.getElementById("creator-pictbland");
const linksBox = document.querySelector(".creator-links");

creator.textContent = product.creator || "";

let hasLink = false;

if (product.links?.x) {
    x.href = product.links.x;
    x.style.display = "inline-flex";
    hasLink = true;
} else {
    x.style.display = "none";
}

if (product.links?.pictbland) {
    pict.href = product.links.pictbland;
    pict.style.display = "inline-flex";
    hasLink = true;
} else {
    pict.style.display = "none";
}

// リンクが1つも無ければボタンを非表示
if (!hasLink) {
    linksBox.style.display = "none";
}

    // ==========================
    // 注意事項
    // ==========================

    const notice =
    document.getElementById("detail-notice");

if (notice) {

    notice.textContent =
        product.notice || "";

        
const reviewList = document.getElementById("review-list");

const average = document.getElementById("review-average");

const count = document.getElementById("review-count");

if(reviewList){

    reviewList.innerHTML="";

    const avg=
        product.reviews.reduce((a,b)=>a+b.stars,0)
        /product.reviews.length;

    average.innerHTML =
    `<span class="average-stars" style="--rating:${avg};">★★★★★</span> ` +
    avg.toFixed(1);

    count.textContent=
        "（"+product.reviews.length+"件）";

    product.reviews.forEach(review=>{

        const stars="★★★★★☆☆☆☆☆".slice(
            5-review.stars,
            10-review.stars
        );

        const verified=
            review.verified
            ? '<span class="verified">✔ 購入済み</span>'
            : "";

        const card=document.createElement("div");

        card.className="review-card";

        card.innerHTML=`

<h3>${review.title}</h3>

<div class="review-user">

<span class="stars">${stars}</span>

<span>${review.user}</span>

${verified}

<span>${review.date}</span>

</div>

<p>${review.body}</p>

<div class="helpful">

👍 参考になった ${review.helpful}人

</div>

`;

        reviewList.appendChild(card);

    });

}

}

}

    // ==========================
    // 要素取得
    // ==========================

    const detailImage =
        document.getElementById("detail-image");

    const thumbnailList =
        document.getElementById("thumbnail-list");

    const prevBtn =
        document.getElementById("prev-image");

    const nextBtn =
        document.getElementById("next-image");

    const modal =
        document.getElementById("image-modal");

    const modalImage =
        document.getElementById("modal-image");

    const closeModal =
        document.getElementById("close-modal");

    let currentImage = 0;

    // ==========================
    // メイン画像更新
    // ==========================

    function updateImage() {

        detailImage.src =
            product.images[currentImage];

        if (modalImage) {

            modalImage.src =
                product.images[currentImage];

        }

        document
            .querySelectorAll(".thumbnail-large")
            .forEach((thumb, index) => {

                thumb.classList.toggle(
                    "active",
                    index === currentImage
                );

            });

    }

    // ==========================
    // サムネイル生成
    // ==========================

    thumbnailList.innerHTML = "";

    product.images.forEach((image, index) => {

        const img =
            document.createElement("img");

        img.src = image;

        img.className = "thumbnail-large";

        img.addEventListener("click", () => {

            currentImage = index;

            updateImage();

        });

        thumbnailList.appendChild(img);

    });

    updateImage();

    // ==========================
    // 次へ
    // ==========================

    if (nextBtn) {

        nextBtn.addEventListener("click", () => {

            currentImage++;

            if (currentImage >= product.images.length) {

                currentImage = 0;

            }

            updateImage();

        });

    }

    // ==========================
    // 前へ
    // ==========================

    if (prevBtn) {

        prevBtn.addEventListener("click", () => {

            currentImage--;

            if (currentImage < 0) {

                currentImage =
                    product.images.length - 1;

            }

            updateImage();

        });

    }

    // ==========================
    // メイン画像クリックで拡大
    // ==========================

    if (modal && modalImage) {

        detailImage.addEventListener("click", () => {

            modal.style.display = "flex";

            modalImage.src =
                product.images[currentImage];

        });

    }

    // ==========================
    // ×ボタン
    // ==========================

    if (closeModal) {

        closeModal.addEventListener("click", () => {

            modal.style.display = "none";

        });

    }

    // ==========================
    // 背景クリック
    // ==========================

    if (modal) {

        modal.addEventListener("click", (e) => {

            if (e.target === modal) {

                modal.style.display = "none";

            }

        });

    }