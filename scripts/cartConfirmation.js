document.addEventListener('DOMContentLoaded', () => {
    const selectionProductsContainer = document.querySelector('.selection-products #products'); 
    updateSelectionProductsContainer(selectionProductsContainer);
});

function updateSelectionProductsContainer(container) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    if (cart.length === 0) {
        container.innerHTML = `
            <span class="empty-selection-text">
                Empty, Please select product first!
            </span>
        `;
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
                        <div class="product-card">
                            <div class="information">
                                <h3 class="product-title">${product.title}</h3>
                                <p class="product-desc">${product.desc}</p>
                                <span class="product-qty">Quantity: ${item.qty}</span>
                            </div>
                            <div class="cta">
                                <button onclick="deleteSelectionProduct(${product.id})" class="delete-product-btn">Delete</button>
                            </div>
                        </div>
                    `;
                }
            });

            container.innerHTML = html;
        });
}

function deleteSelectionProduct(id) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const updatedCart = cart.filter(item => item.id !== id);
    localStorage.setItem("cart", JSON.stringify(updatedCart));

    const container = document.querySelector('.selection-products #products');
    updateSelectionProductsContainer(container);
}
