document.addEventListener('DOMContentLoaded', () => {
  const select = document.getElementById('categorySelect');
  const items = document.querySelectorAll('.product-item');

  function filterProducts(category) {
    items.forEach(item => {
      const itemCategory = item.dataset.category;
      if (category === 'all' || category === itemCategory) {
        item.classList.remove('hidden');
      } else {
        item.classList.add('hidden');
      }
    });
  }

  // show all by default
  filterProducts('all');

  // filter on change
  select.addEventListener('change', (e) => {
    filterProducts(e.target.value);
  });
});
