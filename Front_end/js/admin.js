   async function checkAdmin() {
    const token = localStorage.getItem("token")
    if (!token) {
        window.location.href = "login.html"
        return
    }
    const response = await fetch(`${API_BASE_URL}/me`, {
        headers: {
            "Authorization": `Bearer ${token}`
        }
    })
    const user = await response.json()
    if (user.role !== "admin") {
        alert("Unauthorized")
        window.location.href = "index.html"
        return;
    }
    setupEventListeners();
}

checkAdmin()

function setupEventListeners(){
    // This event listener is for adding a new product and triggers when the user click the botton submit
            document.getElementById("add_product").addEventListener("submit", async (e) => {
            e.preventDefault();
            const sku = document.getElementById("sku").value;
            const name = document.getElementById("name").value;
            const price = document.getElementById("price").value;
            const type = document.getElementById("type").value;
            const available = document.getElementById("available").checked;
            const stock = document.getElementById("stock").value;
            const description = document.getElementById("description").value;
            const image_url = document.getElementById("img").value;
            const size = document.getElementById("size").value;
            const color = document.getElementById("color").value;

            const token = localStorage.getItem("token");
            const response = await fetch(`${API_BASE_URL}/products`,{
                method: "POST",
                headers: {
                    "Content-type": "application/json",
                    "Authorization": `Bearer ${token}`
                    },
                body: JSON.stringify({
                    sku: parseInt(sku), 
                    name : name,
                    price: parseFloat(price), 
                    type: type,
                    available: available,
                    stock: parseInt(stock), 
                    description: description, 
                    image_url: image_url, 
                    size : size, 
                    color: color
                })
                });
                const data = await response.json();
                if (response.ok){
                    alert("Product added successfully")
                }
                else{
                alert("Error adding product")
                }

            });

            // FUNCTION FOR DELETEN THE ITEM 
            document.getElementById("delete_product").addEventListener("submit", async (e) => {
            e.preventDefault();
            const sku = document.getElementById("dsku").value;
            const token = localStorage.getItem("token");
            const response = await fetch(`${API_BASE_URL}/products/${sku}`,{
                method: "DELETE", 
                headers: {
                    "Authorization": `Bearer ${token}`
                }
                });

                const data = await response.json();
                if (response.ok){
                    alert("Product deleted successfully")
                }
                else{
                    alert("Error deleting product")
                }
            });

}




