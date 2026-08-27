let cart = JSON.parse(localStorage.getItem("dgwzCart")) || [];

function saveCart() {
    localStorage.setItem("dgwzCart", JSON.stringify(cart));
    updateCartCount();
}

function updateCartCount() {
    const counter = document.getElementById("cartCount");

    if (!counter) return;

    const amount = cart.reduce(
        (total, product) => total + product.quantity,
        0
    );

    counter.textContent = amount;
}

function addProductToCart(product) {

    const existingProduct = cart.find(
        item => item.id === product.id
    );

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    saveCart();

    alert("Produkt wurde zum Warenkorb hinzugefügt.");
}

function changeQuantity(index, amount) {

    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    saveCart();

    displayCart();
}

function removeProduct(index) {

    cart.splice(index, 1);

    saveCart();

    displayCart();
}

function displayCart() {

    const container =
        document.getElementById("cartProducts");

    if (!container) return;

    if (cart.length === 0) {

        container.innerHTML = `
            <div class="empty-cart">

                <div class="empty-cart-icon">
                    🛒
                </div>

                <h2>
                    Ihr Warenkorb ist leer
                </h2>

                <p>
                    Fügen Sie Produkte hinzu,
                    um sie hier zu sehen.
                </p>

                <a href="index.html">
                    Produkte entdecken
                </a>

            </div>
        `;

        updateTotals();

        return;
    }

    container.innerHTML = cart.map((product, index) => {

        const productTotal =
            product.price * product.quantity;

        return `
            <div class="cart-item">

                <div class="cart-item-image">
                    ${product.icon}
                </div>

                <div>

                    <span class="cart-item-category">
                        ${product.category}
                    </span>

                    <h3>
                        ${product.name}
                    </h3>

                    <div class="cart-item-price">
                        ${product.price.toFixed(2).replace(".", ",")} €
                    </div>

                    <div class="cart-quantity">

                        <button
                            onclick="changeQuantity(${index}, -1)">
                            −
                        </button>

                        <span>
                            ${product.quantity}
                        </span>

                        <button
                            onclick="changeQuantity(${index}, 1)">
                            +
                        </button>

                    </div>

                    <button
                        class="remove-item"
                        onclick="removeProduct(${index})">

                        Produkt entfernen

                    </button>

                </div>

                <div class="cart-item-total">

                    ${productTotal.toFixed(2).replace(".", ",")} €

                </div>

            </div>
        `;

    }).join("");

    updateTotals();
}

function updateTotals() {

    const total =
        cart.reduce(
            (sum, product) =>
                sum + product.price * product.quantity,
            0
        );

    const subtotal =
        document.getElementById("subtotal");

    const totalElement =
        document.getElementById("total");

    if (subtotal) {
        subtotal.textContent =
            total.toFixed(2).replace(".", ",") + " €";
    }

    if (totalElement) {
        totalElement.textContent =
            total.toFixed(2).replace(".", ",") + " €";
    }
}

function goToCheckout() {

    if (cart.length === 0) {

        alert(
            "Ihr Warenkorb ist noch leer."
        );

        return;
    }

    window.location.href =
        "checkout.html";
}

updateCartCount();
displayCart();