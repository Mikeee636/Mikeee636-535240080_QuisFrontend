document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');

    const showError = (inputElement, message) => {
        const formGroup = inputElement.parentElement;
        const errorElement = formGroup.querySelector('.error-message');
        
        inputElement.classList.add('error');
        errorElement.textContent = message;
    };

    const clearErrors = (form) => {
        const errorInputs = form.querySelectorAll('input.error');
        errorInputs.forEach(input => input.classList.remove('error'));

        const errorMessages = form.querySelectorAll('.error-message');
        errorMessages.forEach(msg => {
            msg.textContent = '';
        });
    };

    if (signupForm) {
        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            clearErrors(signupForm);
            let isValid = true;

            const fullName = document.getElementById('fullName');
            const phone = document.getElementById('phone');
            const email = document.getElementById('email');
            const password = document.getElementById('password');
            const confirmPassword = document.getElementById('confirmPassword');

            if (fullName.value.trim().length < 3 || fullName.value.trim().length > 32) {
                showError(fullName, 'Nama lengkap harus 3-32 karakter.');
                isValid = false;
            } else if (/\d/.test(fullName.value)) {
                showError(fullName, 'Nama lengkap tidak boleh mengandung angka.');
                isValid = false;
            }

            if (!/^08\d{8,14}$/.test(phone.value)) {
                showError(phone, 'Format no. HP: 08xx, 10-16 digit angka.');
                isValid = false;
            }

            if (!/^\S+@\S+\.\S+$/.test(email.value)) {
                showError(email, 'Format email tidak valid.');
                isValid = false;
            }

            if (password.value.length < 8) {
                showError(password, 'Kata sandi minimal 8 karakter.');
                isValid = false;
            }

            if (password.value !== confirmPassword.value) {
                showError(confirmPassword, 'Konfirmasi kata sandi tidak sesuai.');
                isValid = false;
            }

            if (isValid) {
                const users = JSON.parse(localStorage.getItem('users')) || [];
                const userExists = users.some(user => user.email === email.value);

                if (userExists) {
                    showError(email, 'Email ini sudah terdaftar.');
                } else {
                    const newUser = {
                        fullName: fullName.value.trim(),
                        phone: phone.value,
                        email: email.value,
                        password: password.value
                    };
                    users.push(newUser);
                    localStorage.setItem('users', JSON.stringify(users));
                    
                    alert('Sign up berhasil! Anda akan dialihkan ke halaman Login.');
                    window.location.href = 'login.html';
                }
            }
        });
    }

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            clearErrors(loginForm);
            let isValid = true;

            const email = document.getElementById('email');
            const password = document.getElementById('password');

            if (email.value.trim() === '') {
                showError(email, 'Alamat email wajib diisi.');
                isValid = false;
            }

            if (password.value.trim() === '') {
                showError(password, 'Kata sandi wajib diisi.');
                isValid = false;
            }
            
            if (isValid) {
                const users = JSON.parse(localStorage.getItem('users')) || [];
                const user = users.find(u => u.email === email.value && u.password === password.value);

                if (user) {
                    localStorage.setItem('loggedInUser', JSON.stringify(user));
                    alert('Login berhasil! Selamat datang kembali.');
                    window.location.href = 'index.html';
                } else {
                    showError(password, 'Email atau kata sandi yang Anda masukkan salah.');
                }
            }
        });
    }
});

