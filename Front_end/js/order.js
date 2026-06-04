        async function loadOrders(){
            const token = localStorage.getItem("token");
            const response = await fetch(`${API_BASE_URL}/orders`, {
            method: "GET",
            headers: {
                "Content-type": "application/json",
                "Authorization": `Bearer ${token}`
            },
        });
            const data = await response.json();
            console.log(data);
            const container = document.getElementById("ordersList");
            data.forEach(order =>{
                container.innerHTML +=`
                <div class="order">
                <p> Status: ${order.status}</p>
                <p> Date: ${order.purchase_date}</p>
                <div class="order-items">
                <p> Items: ${JSON.stringify(order.items)}</p>
                </div>
                </div>
                `
            })
        }
        async function logout(){
            localStorage.removeItem("token");
            window.location.href = "login.html";
        }

        loadOrders();