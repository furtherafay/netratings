const OMDB_API_KEY = '35987f36'; 
const RATING_ID = 'netflix-imdb-rating';

let currentTitle = null;

function getTitle() {
  const el = document.querySelector('.about-header .previewModal--section-header strong');
  if (!el) return null;
  return el.textContent.trim();
}

async function fetchIMDbRating(title) {
  try {
    const url = `https://www.omdbapi.com/?apikey=${OMDB_API_KEY}&t=${encodeURIComponent(title)}`;
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error('API request failed');
    }
    
    const data = await response.json();
    
    if (data.Response === 'False') {
      return null;
    }
    
    return data.imdbRating && data.imdbRating !== 'N/A' ? data.imdbRating : null;
  } catch (error) {
    return null;
  }
}

function removeRating() {
  const existingRating = document.getElementById(RATING_ID);
  if (existingRating) {
    existingRating.remove();
  }
}

function injectRating(rating) {
  removeRating();
  
  const yearElement = document.querySelector('.videoMetadata--line .year');
  
  if (!yearElement) {
    return;
  }
  
  const ratingElement = document.createElement('span');
  ratingElement.id = RATING_ID;
  ratingElement.className = 'netflix-imdb-rating';
  ratingElement.textContent = `⭐ IMDb ${rating}`;
  
  yearElement.parentNode.insertBefore(ratingElement, yearElement.nextSibling);
}

async function checkAndDisplayRating() {
  const title = getTitle();
  
  if (!title) {
    return;
  }
  
  if (title === currentTitle) {
    return;
  }
  
  currentTitle = title;
  
  removeRating();
  
  const rating = await fetchIMDbRating(title);
  
  if (rating) {
    injectRating(rating);
  }
}

function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

const debouncedCheck = debounce(checkAndDisplayRating, 500);

function observeNetflix() {
  checkAndDisplayRating();
  
  const observer = new MutationObserver((mutations) => {
    const hasRelevantChanges = mutations.some(mutation => {
      return Array.from(mutation.addedNodes).some(node => {
        if (node.nodeType !== Node.ELEMENT_NODE) return false;
        
        return node.matches?.('[data-uia="video-title"], .videoMetadata--line, .year') ||
               node.querySelector?.('[data-uia="video-title"], .videoMetadata--line, .year');
      });
    });
    
    if (hasRelevantChanges) {
      debouncedCheck();
    }
  });
  
  observer.observe(document.body, {
    childList: true,
    subtree: true
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', observeNetflix);
} else {
  observeNetflix();
}

let lastUrl = location.href;
new MutationObserver(() => {
  const url = location.href;
  if (url !== lastUrl) {
    lastUrl = url;
    currentTitle = null;
    removeRating();
    debouncedCheck();
  }
}).observe(document, { subtree: true, childList: true });
