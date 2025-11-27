

 // Theme Toggle Functionality
        let themeToggle = document.getElementById('themeToggle');
        let html = document.documentElement;
        let sunIcon = document.getElementById('sunIcon');
        let moonIcon = document.getElementById('moonIcon');

        // Check for saved theme preference or default to 'light'
        const currentTheme = localStorage.getItem('theme') || 'light';
        
        if (currentTheme === 'dark') {
            html.classList.add('dark');
            sunIcon.classList.add('hidden');
            moonIcon.classList.remove('hidden');
        }

        // Toggle theme function
        function toggleTheme() {
            html.classList.toggle('dark');
            
            if (html.classList.contains('dark')) {
                localStorage.setItem('theme', 'dark');
                sunIcon.classList.add('hidden');
                moonIcon.classList.remove('hidden');
            } else {
                localStorage.setItem('theme', 'light');
                sunIcon.classList.remove('hidden');
                moonIcon.classList.add('hidden');
            }
        }

        themeToggle.addEventListener('click', toggleTheme);

        // Smooth scrolling for navigation links
        let navLinks = document.querySelectorAll('a[href^="#"]');
        
        navLinks.forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                const target = document.querySelector(targetId);
                
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Active navigation link on scroll
        let sections = document.querySelectorAll('section');
        
        window.addEventListener('scroll', () => {
            let current = '';
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                
                if (scrollY >= (sectionTop - 100)) {
                    current = section.getAttribute('id');
                }
            });

            navLinks.forEach(link => {
                link.classList.remove('text-purple-600', 'dark:text-purple-400');
                
                if (link.getAttribute('href').slice(1) === current) {
                    link.classList.add('text-purple-600', 'dark:text-purple-400');
                }
            });
        });

        // Contact Form Handling
   let form = document.getElementById('contactForm');
    form.addEventListener('submit', (e) => {
      e.preventDefault(); // Prevent page reload

      const name = document.getElementById('name').value;
      const email = document.getElementById('email').value;
      const message = document.getElementById('message').value;

      // 4️⃣ Save to Firestore
      db.collection("formSubmissions").add({
        name: name,
        email: email,
        message: message,
        timestamp: firebase.firestore.FieldValue.serverTimestamp()
      })
      .then(() => {
        alert("Form submitted successfully!");
        form.reset(); // Clear form
      })
      .catch((error) => {
        console.error("Error adding document: ", error);
      });
    });