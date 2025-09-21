document.addEventListener('DOMContentLoaded', () => {
    const navMenuContainer = document.getElementById('nav-menu'); 
    const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));
    const currentPage = window.location.pathname.split('/').pop();
    const protectedPages = ['beli-mobil.html', 'beli-kesehatan.html', 'beli-jiwa.html', 'checkout.html', 'histori.html'];
    
    if (protectedPages.includes(currentPage) && !loggedInUser) {
        alert('Anda harus login untuk mengakses halaman ini.');
        window.location.href = 'login.html';
        return;
    }

    if (loggedInUser && loggedInUser.fullName) {
        navMenuContainer.innerHTML = `
            <span class="user-greeting">Hi, ${loggedInUser.fullName.split(' ')[0]}!</span>
            <button class="menu-toggle" id="menu-toggle">
                <div class="bar"></div>
                <div class="bar"></div>
                <div class="bar"></div>
            </button>
            <div class="dropdown-menu" id="dropdown-menu">
                <a href="histori.html">Riwayat</a>
                <div class="dropdown-divider"></div>
                <a href="#" id="logout-button-dropdown">Logout</a>
            </div>
        `;

        const menuToggle = document.getElementById('menu-toggle');
        const dropdownMenu = document.getElementById('dropdown-menu');
        const logoutButton = document.getElementById('logout-button-dropdown');

        menuToggle.addEventListener('click', (event) => {
            event.stopPropagation();
            dropdownMenu.classList.toggle('show');
        });

        logoutButton.addEventListener('click', (e) => {
            e.preventDefault();
            localStorage.removeItem('loggedInUser');
            alert('Anda telah logout.');
            window.location.href = 'index.html';
        });

        window.addEventListener('click', () => {
            if (dropdownMenu.classList.contains('show')) {
                dropdownMenu.classList.remove('show');
            }
        });

    } else {
        navMenuContainer.innerHTML = `
            <a href="login.html" class="nav-button">Login</a>
            <a href="signup.html" class="nav-button primary">Daftar</a>
        `;
    }

    const historyTableBody = document.querySelector('#historyTable tbody');
    if (historyTableBody && loggedInUser) {
        const userHistoryKey = `history_${loggedInUser.email}`;
        const history = JSON.parse(localStorage.getItem(userHistoryKey)) || [];

        if (history.length === 0) {
            historyTableBody.innerHTML = '<tr><td colspan="5" style="text-align:center;">Anda belum memiliki riwayat pembelian.</td></tr>';
        } else {
            historyTableBody.innerHTML = '';
            history.forEach(item => {
                const row = `
                    <tr>
                        <td>${item.produk}</td>
                        <td>${item.nama || '-'}</td>
                        <td>${new Date(item.tanggal).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</td>
                        <td>Rp ${item.premi.toLocaleString('id-ID')}</td>
                        <td>
                            <div class="status-cell-content">
                                <span>${item.metode || '-'} <span class="status-lunas">${item.status}</span></span>
                                <button class="delete-history-btn" data-timestamp="${item.tanggal}">&times;</button>
                            </div>
                        </td>
                    </tr>
                `;
                historyTableBody.innerHTML += row;
            });
        }
    }

    const productCards = document.querySelectorAll('.service-card, .hero-cta');
    productCards.forEach(card => {
        card.addEventListener('click', (e) => {
            if (!loggedInUser) {
                e.preventDefault();
                alert('Anda harus login terlebih dahulu untuk melanjutkan.');
                window.location.href = 'login.html';
            }
        });
    });
});

