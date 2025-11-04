document.querySelector('.btn').addEventListener('click', () => {
  alert('Welcome to Green Bloom 🌿!');
});

const plants = document.querySelectorAll('.plant');
plants.forEach((plant, index) => {
  plant.style.animationDelay = `${index * 0.5}s`;
});
