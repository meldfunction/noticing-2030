// GitHub API configuration
const GITHUB_USERNAME = 'meldfunction';
const GITHUB_API = `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`;

// Categorization rules
const categories = {
  active: {
    keywords: ['presentofwork', 'noticing-2030', 'carefull-tech', 'bookforge', 'self-help', 'chemex-guide'],
    minYear: 2024
  },
  tools: {
    keywords: ['net-runner', 'md-tools', 'osint-tools', 'andy-m-style-notes', 'pocketpal-ai', 'svg-to-png', 'neon-bites', 'metawork', 'tools', 'cli', 'script', 'util']
  },
  learning: {
    keywords: ['learn', 'tutorial', 'course', 'practice', 'example', 'demo', 'test']
  }
};

// Fetch repositories from GitHub
async function fetchRepositories() {
  try {
    const response = await fetch(GITHUB_API);
    if (!response.ok) throw new Error('Failed to fetch repositories');

    const repos = await response.json();

    // Filter out forked repos
    const ownRepos = repos.filter(repo => !repo.fork);

    return ownRepos;
  } catch (error) {
    console.error('Error fetching repositories:', error);
    throw error;
  }
}

// Categorize a repository
function categorizeRepo(repo) {
  const name = repo.name.toLowerCase();
  const desc = (repo.description || '').toLowerCase();
  const year = new Date(repo.created_at).getFullYear();
  const updated = new Date(repo.updated_at).getFullYear();

  // Check if archived
  if (repo.archived || year < 2020) {
    return 'archived';
  }

  // Check active projects
  if (categories.active.keywords.some(kw => name.includes(kw)) || updated >= categories.active.minYear) {
    return 'active';
  }

  // Check tools
  if (categories.tools.keywords.some(kw => name.includes(kw) || desc.includes(kw))) {
    return 'tools';
  }

  // Check learning
  if (categories.learning.keywords.some(kw => name.includes(kw) || desc.includes(kw))) {
    return 'learning';
  }

  // Default to active if recently updated
  if (updated >= 2023) {
    return 'active';
  }

  return 'archived';
}

// Create project card HTML
function createProjectCard(repo) {
  const hasGitHubPages = repo.has_pages;
  const pagesUrl = hasGitHubPages ? `https://${GITHUB_USERNAME}.github.io/${repo.name}` : null;

  const languages = repo.language ? `<span class="lang">${repo.language}</span>` : '';
  const stars = repo.stargazers_count > 0 ? `<span class="stars">★ ${repo.stargazers_count}</span>` : '';
  const updated = new Date(repo.updated_at).toLocaleDateString('en-US', { year: 'numeric', month: 'short' });

  return `
    <div class="project-card">
      <div class="project-header">
        <h3><a href="${repo.html_url}" target="_blank" rel="noopener">${repo.name}</a></h3>
        ${repo.archived ? '<span class="badge archived">Archived</span>' : ''}
      </div>

      <p class="project-desc">${repo.description || 'No description available'}</p>

      <div class="project-meta">
        ${languages}
        ${stars}
        <span class="updated">Updated ${updated}</span>
      </div>

      <div class="project-links">
        <a href="${repo.html_url}" target="_blank" rel="noopener" class="btn-repo">View Repo</a>
        ${pagesUrl ? `<a href="${pagesUrl}" target="_blank" rel="noopener" class="btn-demo">Live Demo</a>` : ''}
      </div>
    </div>
  `;
}

// Render projects
function renderProjects(repos) {
  const categorized = {
    active: [],
    tools: [],
    learning: [],
    archived: []
  };

  // Categorize all repos
  repos.forEach(repo => {
    const category = categorizeRepo(repo);
    categorized[category].push(repo);
  });

  // Render each category
  const activeContainer = document.getElementById('active-projects');
  const toolsContainer = document.getElementById('tools-utilities');
  const learningContainer = document.getElementById('learning-experiments');
  const archivedContainer = document.getElementById('archived');

  if (categorized.active.length > 0) {
    activeContainer.innerHTML = categorized.active.map(createProjectCard).join('');
  } else {
    activeContainer.innerHTML = '<p class="empty">No active projects found</p>';
  }

  if (categorized.tools.length > 0) {
    toolsContainer.innerHTML = categorized.tools.map(createProjectCard).join('');
  } else {
    toolsContainer.innerHTML = '<p class="empty">No tools found</p>';
  }

  if (categorized.learning.length > 0) {
    learningContainer.innerHTML = categorized.learning.map(createProjectCard).join('');
  } else {
    learningContainer.innerHTML = '<p class="empty">No learning projects found</p>';
  }

  if (categorized.archived.length > 0) {
    archivedContainer.innerHTML = categorized.archived.map(createProjectCard).join('');
  } else {
    archivedContainer.innerHTML = '<p class="empty">No archived projects found</p>';
  }

  // Update last updated timestamp
  document.getElementById('last-updated').textContent = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}

// Initialize
async function init() {
  const loadingEl = document.getElementById('loading');
  const errorEl = document.getElementById('error');
  const projectsEl = document.getElementById('projects');

  try {
    const repos = await fetchRepositories();

    loadingEl.classList.add('hidden');
    projectsEl.classList.remove('hidden');

    renderProjects(repos);
  } catch (error) {
    loadingEl.classList.add('hidden');
    errorEl.classList.remove('hidden');
  }
}

// Run on load
window.addEventListener('load', init);
