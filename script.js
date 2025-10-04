// Simple hover center effect
const photos = document.querySelectorAll('.photo');

photos.forEach(photo => {
  photo.addEventListener('mouseenter', () => {
    photos.forEach(p => p.classList.remove('center'));
    photo.classList.add('center');
  });
});
