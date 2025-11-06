
    // Sample posts data
    const samplePosts = [
      {
        id: 1,
        user: "Wahaj Rana",
        avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
        content: "Just launched my new portfolio website! Built with React and Node.js. So excited to share my work with the world! 🚀",
        time: "2 hours ago",
        likes: 45,
        comments: 12,
        shares: 3,
        liked: false
      },
      {
        id: 2,
        user: "Bilal",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
        content: "Beautiful day for coding in the park! ☀️ Working on some exciting new features for our app.",
        time: "4 hours ago",
        likes: 23,
        comments: 5,
        shares: 1,
        liked: true
      }
    ];

    // Initialize the app
    document.addEventListener('DOMContentLoaded', function() {
      // Navigation
      document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
          e.preventDefault();
          // Remove active class from all links
          document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
          // Hide all pages
          document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
          // Add active class to clicked link
          this.classList.add('active');
          // Show corresponding page
          const pageId = this.getAttribute('data-page');
          document.getElementById(pageId).classList.add('active');
        });
      });

      // Create post functionality
      document.getElementById('publishPost').addEventListener('click', function() {
        const content = document.getElementById('postContent').value.trim();
        if (content) {
          createPost(content);
          document.getElementById('postContent').value = '';
        }
      });

      // Load sample posts
      loadPosts();
    });

    function loadPosts() {
      const newsFeed = document.getElementById('newsFeed');
      newsFeed.innerHTML = '';

      samplePosts.forEach(post => {
        const postElement = createPostElement(post);
        newsFeed.appendChild(postElement);
      });
    }

    function createPostElement(post) {
      const postDiv = document.createElement('div');
      postDiv.className = 'post card';
      postDiv.innerHTML = `
        <div class="post-header">
          <img src="${post.avatar}" alt="${post.user}">
          <div class="post-user-info">
            <h4>${post.user}</h4>
            <span class="post-time">${post.time}</span>
          </div>
        </div>
        <div class="post-content">
          <p>${post.content}</p>
        </div>
        <div class="post-stats">
          <span>${post.likes} likes</span>
          <span>${post.comments} comments</span>
          <span>${post.shares} shares</span>
        </div>
        <div class="post-actions-bar">
          <button class="post-action like-btn ${post.liked ? 'liked' : ''}" data-post-id="${post.id}">
            <i class="fas fa-heart"></i>
            <span>Like</span>
          </button>
          <button class="post-action comment-btn" data-post-id="${post.id}">
            <i class="fas fa-comment"></i>
            <span>Comment</span>
          </button>
          <button class="post-action share-btn" data-post-id="${post.id}">
            <i class="fas fa-share"></i>
            <span>Share</span>
          </button>
        </div>
      `;

      // Add event listeners
      const likeBtn = postDiv.querySelector('.like-btn');
      likeBtn.addEventListener('click', function() {
        toggleLike(post.id, likeBtn);
      });

      return postDiv;
    }

    function createPost(content) {
      const newPost = {
        id: Date.now(),
        user: "John Doe",
        avatar: "q.jpeg",
        content: content,
        time: "Just now",
        likes: 0,
        comments: 0,
        shares: 0,
        liked: false
      };

      const newsFeed = document.getElementById('newsFeed');
      const postElement = createPostElement(newPost);
      newsFeed.insertBefore(postElement, newsFeed.firstChild);
    }

    function toggleLike(postId, button) {
      button.classList.toggle('liked');
      const likeCount = button.parentElement.parentElement.querySelector('.post-stats span:first-child');
      const currentLikes = parseInt(likeCount.textContent);
      
      if (button.classList.contains('liked')) {
        likeCount.textContent = `${currentLikes + 1} likes`;
      } else {
        likeCount.textContent = `${currentLikes - 1} likes`;
      }
    }
