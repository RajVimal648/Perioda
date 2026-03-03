// Community Forum JavaScript
document.addEventListener('DOMContentLoaded', function () {
    // if (!isUserLoggedIn()) { window.location.href = 'index.html'; return; }

    const userData = getUserData();
    const userNameElement = document.getElementById('userName');
    if (userNameElement && userData.name) {
        userNameElement.textContent = userData.name.split(' ')[0];
    }

    // Category filtering
    const categoryTabs = document.querySelectorAll('.category-tab');
    const postCards = document.querySelectorAll('.post-card');

    categoryTabs.forEach(tab => {
        tab.addEventListener('click', function () {
            categoryTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');

            const category = this.dataset.category;
            postCards.forEach(card => {
                if (category === 'all' || card.dataset.category === category) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // Upvote functionality
    const upvoteButtons = document.querySelectorAll('.upvote-btn');
    upvoteButtons.forEach(btn => {
        btn.addEventListener('click', function () {
            this.classList.toggle('active');
            const countSpan = this.querySelector('span');
            let count = parseInt(countSpan.textContent);
            countSpan.textContent = this.classList.contains('active') ? count + 1 : count - 1;
        });
    });

    // Create post form
    const createPostForm = document.getElementById('createPostForm');
    if (createPostForm) {
        createPostForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const category = document.getElementById('postCategory').value;
            const title = document.getElementById('postTitle').value;
            const content = document.getElementById('postContent').value;

            // Save post (in real app, this would be an API call)
            const post = {
                category,
                title,
                content,
                author: userData.name || 'Anonymous',
                timestamp: new Date().toISOString(),
                upvotes: 0,
                comments: 0
            };

            // Save to localStorage
            let posts = JSON.parse(localStorage.getItem('communityPosts') || '[]');
            posts.unshift(post);
            localStorage.setItem('communityPosts', JSON.stringify(posts));

            // Close modal
            const modal = bootstrap.Modal.getInstance(document.getElementById('createPostModal'));
            modal.hide();

            // Show success notification
            showNotification('Post created successfully!', 'success');

            // Reset form
            createPostForm.reset();
        });
    }
});
