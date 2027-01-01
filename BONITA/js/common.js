const $ = s => document.querySelector(s);

const products = [
  ['Daily Serum', 'Hydrates and evens tone.', '04-category-daily-serum'],
  ['Complexion Concealer', 'Light, natural coverage.', '05-category-concealer'],
  ['Lip Treatment', 'Softens dry lips overnight.', '03-category-lip-treatment'],
  ['Sensitive Skin Duo', 'Gentle cleanse and calm.', '06-category-sensitive-skin'],
  ['Barrier Moisturiser', 'Calms and restores.', '07-product-barrier-moisturiser'],
  ['Gentle Toner', 'Balances oil without sting.', '08-product-gentle-toner'],
  ['Daily SPF 50', 'No white cast.', '09-product-daily-spf-50'],
  ['Overnight Mask', 'Plumper skin by morning.', '10-product-overnight-mask']
];
const src = file => `images/${file}.png`;

const card = i => {
  const [name, desc, img] = products[i];
  return `<article class="card"><a href="product.html?id=${i}"><img src="${src(img)}" alt="${name}"><h3>${name}</h3></a>
    <p>${desc}</p><span>[PRICE]</span> <button class="btn line" data-add>Add to bag</button></article>`;
};
$('#menu').onclick = () => $('#menu').setAttribute('aria-expanded', $('#nav').classList.toggle('open'));
// Bag counter
let count = Number(localStorage.getItem('bag')) || 0;
$('#count').textContent = count;
document.addEventListener('click', e => {
  const button = e.target.closest('[data-add], #p-add');
  if (!button) return;
  $('#count').textContent = ++count;
  localStorage.setItem('bag', count);
  const label = button.textContent;
  button.textContent = 'Added';
  button.disabled = true;
  setTimeout(() => { button.textContent = label; button.disabled = false; }, 1000);
});
