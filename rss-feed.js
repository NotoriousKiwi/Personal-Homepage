const feedUrl = 'https://www.trueachievements.com/newsrss.aspx';
const cacheKey = 'rss-feed-cache';
const cacheExpiry = 24 * 60 * 60 * 1000; // 24 hours in milliseconds

function fetchAndDisplayFeed() {
  const now = Date.now();
  const cached = localStorage.getItem(cacheKey);
  const cachedTime = localStorage.getItem(cacheKey + '-time');
  
  // Check if cache exists and is still fresh
  if (cached && cachedTime && (now - parseInt(cachedTime)) < cacheExpiry) {
    console.log('Using cached feed from last 24 hours');
    displayFeed(cached);
    return;
  }

  // Fetch new feed
  console.log('Fetching fresh feed');
  fetch('https://api.allorigins.win/get?url=' + encodeURIComponent(feedUrl))
    .then(response => response.json())
    .then(data => {
      // Store in localStorage
      localStorage.setItem(cacheKey, data.contents);
      localStorage.setItem(cacheKey + '-time', now.toString());
      
      displayFeed(data.contents);
    })
    .catch(error => console.error('Error fetching feed:', error));
}

function displayFeed(xmlString) {
  const parser = new DOMParser();
  const xmlDoc = parser.parseFromString(xmlString, 'text/xml');
  const items = xmlDoc.querySelectorAll('item');
  const container = document.getElementById('feed-container');
  container.innerHTML = '';
  
  items.forEach(item => {
    const title = item.querySelector('title')?.textContent;
    const link = item.querySelector('link')?.textContent;
    const html = `<div><a href="${link}" target="_blank">${title}</a></div>`;
    container.innerHTML += html;
  });
}

// Run on page load
fetchAndDisplayFeed();