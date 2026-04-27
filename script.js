
let cart = [];

// Поиск элементов
const filter = document.querySelector("#categoryFilter");
const products = document.querySelectorAll(".product-item");
const cartList = document.querySelector("#cart-items-list");
const totalDisplay = document.querySelector("#final-price");


const filterProducts = () => {
    const value = filter.value;
    products.forEach(item => {
        const category = item.dataset.category;
        if (value === "all" || category === value) {
            item.style.display = "block";
        } else {
            item.style.display = "none";
        }
    });
};

filter.addEventListener("change", filterProducts);


const calculateTotal = () => {
    let sum = 0;
    cart.forEach(item => sum += item.price);
    totalDisplay.textContent = "Итого: " + sum + "руб.";
};


const renderCart = () => {
    cartList.textContent = ""; 
    cart.forEach((item, index) => {
        const li = document.createElement("li");
        li.textContent = `${item.name} - ${item.price} руб. `;
        
        // Кнопка удаления одного товара
        const delBtn = document.createElement("button");
        delBtn.textContent = "Удалить";
        delBtn.onclick = () => {
            cart.splice(index, 1);
            renderCart();
        };
        
        li.appendChild(delBtn);
        cartList.appendChild(li);
    });
    calculateTotal();
};


document.querySelectorAll(".add-to-cart-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
        const parent = e.target.closest(".product-item");
        const name = parent.dataset.name;
        const price = Number(parent.dataset.price);
        
        cart.push({ name, price });
        renderCart();
    });
});


document.querySelector("#pay-btn").addEventListener("click", () => {
    if (cart.length === 0) {
        alert("Корзина пуста!");
    } else {
        alert("Покупка прошла успешно! Бариста начал готовить ваш кофе.");
        cart = [];
        renderCart();
    }
});

document.querySelector("#clear-btn").addEventListener("click", () => {
    cart = [];
    renderCart();
});

>< == === ! 