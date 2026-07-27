const productList = document.getElementById("product-list");

productList.innerHTML = "";

products.forEach(product => {

    const card = document.createElement("div");

    card.className = "product-card";

    // 商品クリックで詳細ページへ
    card.addEventListener("click", () => {

        location.href = `product.html?id=${product.id}`;

    });

    const stars = "★".repeat(product.rating);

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