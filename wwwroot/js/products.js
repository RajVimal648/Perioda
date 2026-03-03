document.addEventListener('DOMContentLoaded', function () {
    // if (!isUserLoggedIn()) {
    //     window.location.href = 'index.html';
    //     return;
    // }

    const userData = getUserData();
    const userNameElement = document.getElementById('userName');
    if (userNameElement && userData.name) {
        userNameElement.textContent = userData.name.split(' ')[0];
    }

    // Filter Logic
    const tabs = document.querySelectorAll('#productTabs .nav-link');
    const products = document.querySelectorAll('.product-item');

    tabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            e.preventDefault();
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const filter = tab.getAttribute('data-filter');

            products.forEach(product => {
                if (filter === 'all' || product.getAttribute('data-category') === filter) {
                    product.style.display = 'block';
                } else {
                    product.style.display = 'none';
                }
            });
        });
    });
});
