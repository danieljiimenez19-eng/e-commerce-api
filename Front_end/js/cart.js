async function removeFromCart(sku) {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API_BASE_URL}/cart/${sku}`, {
    method: "DELETE",
    headers: {
        "Authorization": `Bearer ${token}`
        }
    })
        if (response.ok) {
            alert("Product removed from cart")
            loadCart()  // reload cart items after deletion
        } else {
            alert("Error removing product")
        }
}


async function loadCart(){
    const token = localStorage.getItem("token");
    const response = await fetch(`${API_BASE_URL}/cart`, {
        method: "GET",
        headers: {
            "Content-type": "application/json",
            "Authorization": `Bearer ${token}`
        },
    })
    const data = await response.json();
    const container = document.getElementById("cart_container");
    container.innerHTML = ""  // ← cleans before loading new items
    let total = 0;
    data[0].items.forEach(item =>{
        container.innerHTML +=`
        <div class="cart_item">
        <div class="cart-item-info">
        <p>${item.product.name}</p>
        <p>${item.product.price}</p>
        <img src="${item.product.image_url}" alt="${item.product.name}" width="100">
        <button onclick="removeFromCart(${item.sku}); return false;">Remove</button>
        </div>
        </div>
        `
        total += item.product.price * item.quantity;
    })
    document.getElementById("cart_total").innerHTML = `total: $${total.toFixed(2)}`
};

async function checkout(){
    const token = localStorage.getItem("token");
    const response = await fetch(`${API_BASE_URL}/orders`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        }
    })
    const data = await response.json();
    if (response.ok){
        alert("Order created successfully!")
        window.location.href = "index.html"
    } else {
        alert("Error creating order")
    }
}
async function logout(){
            localStorage.removeItem("token");
            window.location.href = "login.html";
        }
loadCart();