import { products, selectProducts } from './data.js';
import { fillCategories, render } from './ui.js';

const form = document.querySelector('#filters');
const search = document.querySelector('#search');
const category = document.querySelector('#category');
const sort = document.querySelector('#sort');

function update() {
  render(selectProducts(search.value, category.value, sort.value));
}

fillCategories(category, products);
search.addEventListener('input', update);
category.addEventListener('change', update);
sort.addEventListener('change', update);
form.addEventListener('submit', event => event.preventDefault());
form.addEventListener('reset', () => render(products));
update();
