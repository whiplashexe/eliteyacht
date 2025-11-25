document.addEventListener('DOMContentLoaded', () => {
    const cartBtns = document.querySelectorAll('#header .cart-button');
    let cartBadge = document.querySelector('#header .badge-cart');


    updateBadge(cartBadge);

    cartBtns.forEach((cartBtn) => {
        cartBtn.style.position = 'relative';
        const cartWrapper = cartBtn.querySelector('.cart-wrapper');
        const cartContent = cartWrapper.querySelector('.cart-content');


        cartBtn.addEventListener('mouseenter', () => {
            cartWrapper.classList.add('active')
            updateHoverCart(cartContent);
        })
        cartBtn.addEventListener('mouseleave', () => {
            cartWrapper.classList.remove('active')
        })
    });
});

function updateHoverCart(cartContent) {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    if (cart.length === 0) {
        cartContent.innerHTML = '<span class="empty-text">No Product in Cart</span>';
        return;
    }

    fetch("assets/json/products.json")
        .then(res => res.json())
        .then(products => {
            let html = "";
            cart.forEach(item => {
                const product = products.find(p => p.id === item.id);

                if (product) {
                    html += `
                        <div class="cart-item">
                            <h3>${product.title}</h3>
                            <p>${product.desc}</p>
                            <span>Quantity: ${item.qty}</span>
                        </div>
                    `;
                }
            });

            html += `<a href="cart.php" class="cart-hover-confirmation">Edit or Confirmation</a>`;

            cartContent.innerHTML = html;
        });
}


function updateBadge(badge) {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    badge.innerHTML = "Hello";
    if (cart) {
        badge.innerHTML = `${cart.length}`
    }
}