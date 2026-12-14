const API_URL = 'https://jsonplaceholder.typicode.com/posts';

const postsGrid = document.getElementById('postsGrid');
const statusBox = document.getElementById('statusBox');
const refreshBtn = document.getElementById('refreshBtn');

let pageOffset = 0;
const POSTS_PER_VIEW = 6;

function showLoading() {
  refreshBtn.disabled = true;
  refreshBtn.textContent = 'Loading...';
  statusBox.innerHTML = `
    <div class="loading-state">
      <div class="spinner" aria-hidden="true"></div>
      <span>Fetching live posts from JSONPlaceholder API...</span>
    </div>
  `;
}

function showError(message) {
  statusBox.innerHTML = `
    <div class="error-state">
      <span>Unable to load posts: ${message}</span>
      <button type="button" id="retryBtn" class="btn-refresh">Retry</button>
    </div>
  `;
  const retryBtn = document.getElementById('retryBtn');
  if (retryBtn) {
    retryBtn.addEventListener('click', loadPosts);
  }
}

function renderPosts(posts) {
  statusBox.innerHTML = '';
  postsGrid.innerHTML = '';

  posts.forEach((post) => {
    const card = document.createElement('article');
    card.className = 'post-card';
    card.innerHTML = `
      <div class="post-meta">
        <span>Post #${post.id}</span>
        <span>User ${post.userId}</span>
      </div>
      <h2 class="post-title"></h2>
      <p class="post-body"></p>
    `;
    card.querySelector('.post-title').textContent = post.title;
    card.querySelector('.post-body').textContent = post.body;
    postsGrid.appendChild(card);
  });
}

async function loadPosts() {
  showLoading();

  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const allPosts = await response.json();
    const slice = allPosts.slice(pageOffset, pageOffset + POSTS_PER_VIEW);

    pageOffset = (pageOffset + POSTS_PER_VIEW) % Math.max(allPosts.length - POSTS_PER_VIEW, 1);
    renderPosts(slice);
  } catch (err) {
    postsGrid.innerHTML = '';
    showError(err.message || 'Network request failed');
  } finally {
    refreshBtn.disabled = false;
    refreshBtn.textContent = 'Refresh Posts';
  }
}

refreshBtn.addEventListener('click', loadPosts);
loadPosts();
