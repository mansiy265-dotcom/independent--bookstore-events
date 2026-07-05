'use strict';

const eventData = [
  { id: 1, title: 'Book Launch: The Silent Chapter', date: '12 July 2026', location: 'Delhi', category: 'Book Launch' },
  { id: 2, title: 'Author Meetup with Riya Mehra', date: '18 July 2026', location: 'Mumbai', category: 'Author Event' },
  { id: 3, title: 'Poetry Reading Night', date: '25 July 2026', location: 'Jaipur', category: 'Poetry' },
  { id: 4, title: 'Children Storytelling Session', date: '02 August 2026', location: 'Bengaluru', category: 'Kids Event' },
  { id: 5, title: 'Independent Writers Workshop', date: '09 August 2026', location: 'Pune', category: 'Workshop' },
  { id: 6, title: 'Classic Literature Discussion', date: '16 August 2026', location: 'Kolkata', category: 'Reading Club' }
];

const elements = {
  searchInput: document.querySelector('#searchInput'),
  clearButton: document.querySelector('#clearButton'),
  searchError: document.querySelector('#searchError'),
  eventsGrid: document.querySelector('#eventsGrid'),
  emptyState: document.querySelector('#emptyState'),
  loader: document.querySelector('#loader'),
  resultCount: document.querySelector('#resultCount')
};

function sanitize(value) {
  const safeNode = document.createElement('div');
  safeNode.textContent = String(value);
  return safeNode.innerHTML.trim();
}

function logAnalytics() {
  console.log('[Analytics] User interacted with Independent Bookstore Events Page');
}

function showLoader() {
  elements.loader.hidden = false;
  elements.emptyState.hidden = true;
  elements.eventsGrid.innerHTML = '';
  elements.resultCount.textContent = '';
}

function hideLoader() {
  elements.loader.hidden = true;
}

function showEmptyState() {
  elements.eventsGrid.innerHTML = '';
  elements.emptyState.hidden = false;
  elements.resultCount.textContent = '0 events found';
}

function createEventCard(eventItem) {
  const article = document.createElement('article');
  article.className = 'event-card';
  article.tabIndex = 0;
  article.setAttribute('aria-label', `${eventItem.title} in ${eventItem.location} on ${eventItem.date}`);

  article.innerHTML = `
    <div>
      <div class="event-top">
        <span class="event-category">${sanitize(eventItem.category)}</span>
        <span class="event-id">#${sanitize(eventItem.id)}</span>
      </div>
      <h3>${sanitize(eventItem.title)}</h3>
      <div class="event-meta">
        <p><span>Date:</span> ${sanitize(eventItem.date)}</p>
        <p><span>Location:</span> ${sanitize(eventItem.location)}</p>
      </div>
    </div>
    <button class="details-button" type="button" aria-label="View details for ${sanitize(eventItem.title)}">
      View Details
    </button>
  `;

  return article;
}

function renderEvents(events) {
  hideLoader();
  elements.eventsGrid.innerHTML = '';
  elements.emptyState.hidden = true;

  if (events.length === 0) {
    showEmptyState();
    return;
  }

  const fragment = document.createDocumentFragment();
  events.forEach((eventItem) => fragment.appendChild(createEventCard(eventItem)));
  elements.eventsGrid.appendChild(fragment);
  elements.resultCount.textContent = `${events.length} event${events.length === 1 ? '' : 's'} found`;
}

function setInvalidInput(message) {
  elements.searchInput.classList.add('invalid');
  elements.searchInput.setAttribute('aria-invalid', 'true');
  elements.searchError.textContent = message;
}

function clearInvalidInput() {
  elements.searchInput.classList.remove('invalid');
  elements.searchInput.setAttribute('aria-invalid', 'false');
  elements.searchError.textContent = '';
}

function searchEvents() {
  const rawValue = elements.searchInput.value;

  if (rawValue.length > 0 && rawValue.trim().length === 0) {
    setInvalidInput('Search cannot contain only spaces.');
    return;
  }

  clearInvalidInput();
  const query = sanitize(rawValue).toLowerCase();

  const filteredEvents = eventData.filter((eventItem) => {
    const title = eventItem.title.toLowerCase();
    const location = eventItem.location.toLowerCase();
    return title.includes(query) || location.includes(query);
  });

  logAnalytics();
  renderEvents(filteredEvents);
}

function clearSearch() {
  elements.searchInput.value = '';
  clearInvalidInput();
  logAnalytics();
  renderEvents(eventData);
  elements.searchInput.focus();
}

function initPage() {
  showLoader();

  window.setTimeout(() => {
    renderEvents(eventData);
  }, 1500);
}

elements.searchInput.addEventListener('input', searchEvents);
elements.clearButton.addEventListener('click', clearSearch);

initPage();
