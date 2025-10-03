const bookingModal = document.getElementById('bookingModal');
const openBooking = document.getElementById('openBooking');
const closeBooking = document.getElementById('closeBooking');
const closeBooking2 = document.getElementById('closeBooking2');

openBooking && openBooking.addEventListener('click', () => {
  bookingModal.setAttribute('aria-hidden', 'false');
});
closeBooking && closeBooking.addEventListener('click', () => {
  bookingModal.setAttribute('aria-hidden', 'true');
});
closeBooking2 && closeBooking2.addEventListener('click', () => {
  bookingModal.setAttribute('aria-hidden', 'true');
});

// close modal on backdrop click
bookingModal && bookingModal.addEventListener('click', (e) => {
  if (e.target === bookingModal) bookingModal.setAttribute('aria-hidden', 'true');
});

// fake submit
const bookingForm = document.getElementById('bookingForm');
bookingForm && bookingForm.addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Thank you! Your request has been submitted.');
  bookingModal.setAttribute('aria-hidden', 'true');
  bookingForm.reset();
});

// Load more gallery
const loadMore = document.getElementById('loadMore');
const galleryGrid = document.getElementById('galleryGrid');

if (loadMore && galleryGrid) {
  loadMore.addEventListener('click', () => {
    const more = [
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=60',
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=60',
      'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1000&q=60'
    ];
    more.forEach(src => {
      const div = document.createElement('div');
      div.className = 'g-item';
      div.innerHTML = `<img src="${src}" alt="gallery">`;
      galleryGrid.appendChild(div);
    });

    loadMore.textContent = 'Loaded';
    loadMore.disabled = true;
    loadMore.classList.remove('primary');
    loadMore.classList.add('ghost');
  });
}
