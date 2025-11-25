document.addEventListener('DOMContentLoaded', () => {
    let cartBadge = document.querySelector('#header .badge-cart');
    fetch("assets/json/products.json")
        .then(res => res.json())
        .then(data => {
            const productWrapper = document.getElementById("product-wrapper");
            data.forEach(item => {
                productWrapper.innerHTML += `
                    <div class="col-md-3 col-6 px-md-2 px-1 mb-3">
                        <div class="card h-100 p-md-3 px-2">
                            <div class="img w-100">
                            <img src="${item.img}" alt="${item.alt}" class="w-100">
                            </div>
                            <div class="card-body">
                            <h3>${item.title}</h3>
                            <p>${item.desc}</p>
                            <a href="#" data-id="${item.id}" class="btn btn-add"><i class="fa-solid fa-cart-plus"></i></a>
                            <a href="${item.link}" class="btn">Learn More</a>
                            </div>
                        </div>
                    </div>
                `;
            });
        });

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    function saveCart() {
        localStorage.setItem("cart", JSON.stringify(cart));
    }

    function addToCart(productId) {
        const existing = cart.find(item => item.id === productId);

        if (existing) {
            existing.qty += 1;
        } else {
            cart.push({
                id: productId,
                qty: 1
            });
        }

        saveCart();
        updateBadge(cartBadge);
        console.log("Cart:", cart);
        alert("Added to cart!");
    }

    document.addEventListener("click", function(e) {
        const btn = e.target.closest(".btn-add");
        if (!btn) return;

        e.preventDefault();

        const id = parseInt(btn.dataset.id);
        addToCart(id);
    });

});