const menuData = [
    { id: 1, name: "Espresso", price: 3, category: "hot" },
    { id: 2, name: "Cappuccino", price: 4, category: "hot" },
    { id: 3, name: "Latte", price: 4.5, category: "hot" },
    { id: 4, name: "Iced Coffee", price: 3.5, category: "cold" },
    { id: 5, name: "Cold Brew", price: 4, category: "cold" }
];

let cart = [];
let total = 0;

function displayMenu(items) {
    const menu = document.getElementById("menu");
    menu.innerHTML = "";

    items.forEach(item => {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
            <h3>${item.name}</h3>
            <p>$${item.price}</p>
            <button onclick="addToCart('${item.name}', ${item.price})">
                Add to Cart
            </button>
        `;
        menu.appendChild(card);
    });
}

function filterMenu(category) {
    if (category === "all") {
        displayMenu(menuData);
    } else {
        const filtered = menuData.filter(item => item.category === category);
        displayMenu(filtered);
    }
}

function addToCart(name, price) {
    cart.push({ name, price });
    total += price;

    const cartItems = document.getElementById("cart-items");
    const li = document.createElement("li");
    li.textContent = `${name} - $${price}`;
    cartItems.appendChild(li);

    document.getElementById("total").textContent = total.toFixed(2);
}

// Initial load
displayMenu(menuData);
