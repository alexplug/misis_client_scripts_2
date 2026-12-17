const catalog = document.querySelector('#catalog');
const status = document.querySelector('#status');
const currency = new Intl.NumberFormat('ru-RU', {
  style: 'currency', currency: 'RUB', maximumFractionDigits: 0
});

export function fillCategories(select, products) {
  const categories = new Set(products.map(product => product.category));
  for (const category of categories) {
    select.add(new Option(category, category));
  }
}

function createCard(product) {
  const card = document.createElement('article');
  const cover = document.createElement('div');
  cover.className = 'cover';
  cover.setAttribute('aria-hidden', 'true');
  cover.style.setProperty('--color', product.color);
  cover.style.setProperty('--angle', product.id * 35 + 'deg');
  cover.textContent = 'LP / ' + String(product.id).padStart(2, '0');

  const category = document.createElement('small');
  category.textContent = product.category;
  const title = document.createElement('h2');
  title.textContent = product.name;
  const price = document.createElement('strong');
  price.textContent = currency.format(product.price);
  card.append(cover, category, title, price);
  return card;
}

export function render(products) {
  catalog.replaceChildren(...products.map(createCard));
  status.textContent = products.length ? 'Найдено: ' + products.length : 'Товары не найдены';
  status.classList.toggle('empty', !products.length);
}
