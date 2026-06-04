        let allProducts = []; // Variable global para almacenar los productos cargados
        async function loadProducts(){
            const response = await fetch(`${API_BASE_URL}/products`)
            const data = await response.json();
            allProducts = data; // Guardamos los productos en la variable global
            displayProducts(allProducts); // Mostramos los productos inicialmente
        }
        function displayProducts(products){
            console.log(products);
            const container = document.getElementById("products-container");
            container.innerHTML = ""
            products.forEach(product => {
                container.innerHTML += `
                <div class="product-card">
                <h3>${product.name}</h3>
                <p>${product.description}</p>
                <img src="${product.image_url}" alt="${product.name}"><br>
                <p>${"$" + product.price}</p>
                <button onclick="addToCart(${product.sku})" >Add to Cart</button>
                </div>
                `
            })
    }

        async function addToCart(sku){
            const token = localStorage.getItem("token");
            const response = await fetch(`${API_BASE_URL}/cart`, {
            method: "POST",
            headers: {
                "Content-type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify({
                sku: sku,
                quantity:1
            })
            })
            const data = await response.json();
            if (response.ok){
                alert("Product added to cart");
            } 
            else {
                alert("Error adding product to cart");

            }
        }
        async function logout(){
            localStorage.removeItem("token");
            window.location.href = "login.html";
        }

        document.getElementById("search").addEventListener("input", function(){
            const searchText = this.value.toLowerCase()
            const filtered = allProducts.filter(product => product.name.toLowerCase().includes(searchText))
            displayProducts(filtered)
        })

        function filterByCategory(category){
            if (category === `all`){
                displayProducts(allProducts)
            }
            else{
                const filtered = allProducts.filter(product => product.type === category)
                displayProducts(filtered)
            }
        }
        loadProducts();
