export const products = [
  { id: 1, name: 'Air — Moon Safari', category: 'Электроника', price: 3490, color: '#b7cafa' },
  { id: 2, name: 'Miles Davis — Kind of Blue', category: 'Джаз', price: 2890, color: '#ff805b' },
  { id: 3, name: 'Radiohead — In Rainbows', category: 'Рок', price: 4190, color: '#d3dc75' },
  { id: 4, name: 'Sade — Love Deluxe', category: 'Соул', price: 3790, color: '#e6b3cd' },
  { id: 5, name: 'Nina Simone — Pastel Blues', category: 'Джаз', price: 3190, color: '#85cebf' },
  { id: 6, name: 'Air — Talkie Walkie', category: 'Электроника', price: 2690, color: '#f5bc57' },
  { id: 7, name: 'Marvin Gaye — I Want You', category: 'Соул', price: 2990, color: '#bca8ed' },
  { id: 8, name: 'The Cure — Wish', category: 'Рок', price: 3890, color: '#ff968c' }
];

export function selectProducts(query, category, sort) {
  const part = query.trim().toLowerCase();
  const result = products.filter(product =>
    product.name.toLowerCase().includes(part) &&
    (!category || product.category === category)
  );
  if (sort === 'asc') result.sort((a, b) => a.price - b.price);
  if (sort === 'desc') result.sort((a, b) => b.price - a.price);
  return result;
}
