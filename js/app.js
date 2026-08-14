const productList = document.getElementById("product-list");

productList.innerHTML = "";

products.forEach(product => {

    const card = document.createElement("div");

    card.className = "product-card";

    // 商品クリックで詳細ページへ
    card.addEventListener("click", () => {

        location.href = `product.html?id=${product.id}`;

    });


    // ==========================
    // レビュー平均を計算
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


    // ==========================
    // 星を表示
    // ==========================

    const starPercentage =
        (averageRating / 5) * 100;

    const stars = `
        <span
            class="product-average-stars"
            style="--rating:${starPercentage}%;">
            ★★★★★
        </span>
    `;


    // ==========================
    // 商品カード
    // ==========================

    card.innerHTML = `

        <img
            src="${product.images[0]}"
            alt="${product.title}">

        <div class="product-info">

            <h3>${product.title}</h3>

            <p class="maker">

                ${product.maker}

            </p>

            <p class="rating">

                ${stars}

            </p>

            <p class="price">

                ${product.price}

            </p>

        </div>

    `;


    productList.appendChild(card);

});