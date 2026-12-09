// --- 8. Contact Form Validation & Instant Confirmation ---
        const contactForm = document.getElementById('contact-form');
        const formConfirmation = document.getElementById('form-confirmation');
        const resetFormBtn = document.getElementById('reset-form-btn');

        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const nameInput = document.getElementById('name');
            const emailInput = document.getElementById('email');
            const messageInput = document.getElementById('message');

            const errorName = document.getElementById('error-name');
            const errorEmail = document.getElementById('error-email');
            const errorMessage = document.getElementById('error-message');

            let isValid = true;

            // Validate Name
            if (!nameInput.value.trim()) {
                errorName.classList.remove('hidden');
                isValid = false;
            } else {
                errorName.classList.add('hidden');
            }

            // Validate Email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(emailInput.value.trim())) {
                errorEmail.classList.remove('hidden');
                isValid = false;
            } else {
                errorEmail.classList.add('hidden');
            }

            // Validate Message
            if (messageInput.value.trim().length < 10) {
                errorMessage.classList.remove('hidden');
                isValid = false;
            } else {
                errorMessage.classList.add('hidden');
            }

            if (isValid) {
                document.getElementById('confirmed-name').textContent = nameInput.value.trim();
                const category = document.getElementById('scope').value;
                const subject = encodeURIComponent(`${category} — Portfolio Inquiry`);
                const body = encodeURIComponent(
                    `Name: ${nameInput.value.trim()}\n` +
                    `Email: ${emailInput.value.trim()}\n` +
                    `Category: ${category}\n\n` +
                    `${messageInput.value.trim()}`
                );
                const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=nassermaxion21@gmail.com&su=${subject}&body=${body}`;
                const gmailWindow = window.open(gmailUrl, '_blank', 'noopener,noreferrer');
                if (!gmailWindow) {
                    window.location.href = `mailto:nassermaxion21@gmail.com?subject=${subject}&body=${body}`;
                }
                formConfirmation.classList.remove('hidden');
                contactForm.classList.add('hidden');
                showToast('Gmail compose opened for Nasser Maxion');
                lucide.createIcons();
            }
        });

        resetFormBtn.addEventListener('click', () => {
            contactForm.reset();
            formConfirmation.classList.add('hidden');
            contactForm.classList.remove('hidden');
        });
