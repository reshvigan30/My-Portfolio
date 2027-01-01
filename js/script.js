// --- 1. SCROLL SPY (Instruction #3) ---
        const sections = document.querySelectorAll("section");
        const navLi = document.querySelectorAll(".nav-links a");

        window.addEventListener("scroll", () => {
            let current = "";
            
            sections.forEach((section) => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                // Adding a slight offset so it triggers when section is near top
                if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
                    current = section.getAttribute("id");
                }
            });

            navLi.forEach((a) => {
                a.classList.remove("active");
                if (a.getAttribute("href").includes(current)) {
                    a.classList.add("active");
                }
            });
        });

        // --- 2. BACK TO TOP BUTTON (Instruction #4) ---
        const backToTopBtn = document.getElementById("backToTop");

        window.addEventListener("scroll", () => {
            // Show button after scrolling down 300px
            if (window.scrollY > 300) {
                backToTopBtn.classList.add("show");
            } else {
                backToTopBtn.classList.remove("show");
            }
        });

        backToTopBtn.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });

        // --- 3. SMOOTH SCROLL FOR NAVIGATION LINKS ---
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                document.querySelector(this.getAttribute('href')).scrollIntoView({
                    behavior: 'smooth'
                });
            });
        });