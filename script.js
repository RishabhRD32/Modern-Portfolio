
        const menuBtn = document.getElementById("menuBtn");
     
        const navLinks = document.getElementById("navLinks");
        menuBtn.addEventListener("click", () => {
            navLinks.classList.toggle("active");
        });

        const buttons = document.querySelectorAll(".btn");
        buttons.forEach(button => {
            button.addEventListener("click", () => {
                alert("Welcome to the futuristic portfolio");

            });

        });

        window.addEventListener("scroll", () => {
            const header = document.querySelector("header");
            if(window.scrollY > 50){
                header.style.background = "rgba(15,23,42,0.95)";
            }
            else{
                header.style.background = "rgba(15,23,42,0.7)";
            }
        });