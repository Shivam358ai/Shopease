const API = "http://localhost:3000/products";

let allProducts = [];

// Fetch Products
async function getProducts() {

    try {

        const response = await fetch(API);

        if (!response.ok) {
            throw new Error("Failed to fetch products");
        }

        const data = await response.json();

        allProducts = data;

        renderProducts(allProducts);

    } catch (error) {

        console.log(error);

    }

}

// Render Cards
function renderProducts(products) {

    const container = document.getElementById("product-container");

    container.innerHTML = "";

    products.forEach((product, index) => {

        const randomImage = `https://picsum.photos/400/300?random=${index + 1}`;

        const rating = (4 + Math.random()).toFixed(1);

        const discount = Math.floor(Math.random() * 40) + 10;

        const card = document.createElement("div");

        card.classList.add("card");

        card.innerHTML = `

            <div style="position:relative;">

                <img src="${randomImage}" alt="${product.title}">

                <span style="
                position:absolute;
                top:12px;
                left:12px;
                background:#ef4444;
                color:white;
                padding:6px 12px;
                border-radius:20px;
                font-size:13px;
                font-weight:600;
                ">
                ${discount}% OFF
                </span>

            </div>

            <div class="card-content">

                <h2>${product.title}</h2>

                <p>${product.description}</p>

                <div class="rating">
                    ⭐ ${rating}
                </div>

                <div class="bottom">

                    <span class="price">₹${product.price}</span>

                    <button class="buy-btn">
                        Buy Now
                    </button>

                </div>

            </div>

        `;

        container.appendChild(card);

    });

}

// Search
const searchInput = document.querySelector(".search-box input");

searchInput.addEventListener("keyup", function () {

    const value = this.value.toLowerCase();

    const filterData = allProducts.filter(product => {

        return (

            product.title.toLowerCase().includes(value) ||

            product.description.toLowerCase().includes(value)

        );

    });

    renderProducts(filterData);

});

// Buy Button
document.addEventListener("click", function (e) {

    if (e.target.classList.contains("buy-btn")) {

        alert("🎉 Product Added Successfully!");

    }

});

window.onload = getProducts;