        document.getElementById("login").addEventListener("submit", async function(e) {
        e.preventDefault();
        
        const email = document.getElementById("lemail").value;
        const password = document.getElementById("lpassword").value;
        

        const response = await fetch(`${API_BASE_URL}/login`, {
            method: "POST", 
            headers: {
                "Content-type": "application/json"
            }, 
            body: JSON.stringify({
                email: email, 
                password: password
            })
        })

        const data = await response.json();
        if (response.ok){
            localStorage.setItem("token",data.token);
            window.location.href = "index.html";
        }
        else{
            alert("Email or password incorrect");
        }

        });

        document.getElementById("register").addEventListener("submit", async (e) =>{
        e.preventDefault();

        const name = document.getElementById("name").value;
        const last_name = document.getElementById("lname").value;
        const email = document.getElementById("remail").value;
        const password = document.getElementById("rpassword").value;  
        
        const response = await fetch(`${API_BASE_URL}/register`, {
            method: "POST",
            headers: {
                "Content-type": "application/json"
            },
            body:
             JSON.stringify({
                name: name, 
                last_name: last_name, 
                email: email, 
                password: password
            })
        })
        const data = await response.json();
        if (response.ok){
            localStorage.setItem("token", data.token);
            window.location.href = "index.html";
        }
        else{
            alert("Something went wrong, try later");
        }
        });