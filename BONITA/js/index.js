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
  return `<article class="card"><a href="#product-${i}"><img src="${src(img)}" alt="${name}"><h3>${name}</h3></a>
    <p>${desc}</p><span>[PRICE]</span> <button class="btn line" data-add>Add to bag</button></article>`;
};
$('#products').innerHTML = products.map((_, i) => card(i)).join('');
$('#routine').innerHTML = [3, 0, 1, 2].map(card).join('');
$('#cats').innerHTML = [['Lip Treatment', 2], ['Daily Serum', 0], ['Concealer', 1], ['Sensitive Skin', 3]]
  .map(([name, i]) => `<a class="card" href="#product-${i}"><h3>${name}</h3><img src="${src(products[i][2])}" alt=""></a>`).join('');
$('#articles').innerHTML = [
  ['What niacinamide does for your skin', '15-article-niacinamide'],
  ['Morning vs night: what goes where', '16-article-morning-vs-night'],
  ['A routine that won’t sting', '06-category-sensitive-skin'],
  ['Find your concealer shade', '05-category-concealer']
].map(([title, img]) => `<article class="card"><img src="${src(img)}" alt=""><h3>${title}</h3></article>`).join('');

// Pages: the part of the address after # picks which section shows
function route() {
  const [page, id] = (location.hash.slice(1) || 'home').split('-');
  const target = $(`main section#${page}`) ? page : 'home';
  document.querySelectorAll('main section').forEach(s => s.classList.toggle('active', s.id === target));
  document.querySelectorAll('nav a').forEach(a => {
    const on = a.hash === `#${target}`;
    a.classList.toggle('active', on);
    on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
  });
  if (target === 'product') {
    const [name, desc, img] = products[id] || products[0];
    $('#p-name').textContent = name;
    $('#p-desc').textContent = desc;
    $('#p-img').src = src(img);
    $('#p-img').alt = name;
  }
  if (target !== 'scan') stopCamera();
  $('#nav').classList.remove('open');
  $('#menu').setAttribute('aria-expanded', 'false');
  scrollTo(0, 0);
}

$('#menu').onclick = () => $('#menu').setAttribute('aria-expanded', $('#nav').classList.toggle('open'));

// Bag counter
let count = 0;
document.addEventListener('click', e => {
  const button = e.target.closest('[data-add], #p-add');
  if (!button) return;
  $('#count').textContent = ++count;
  const label = button.textContent;
  button.textContent = 'Added';
  button.disabled = true;
  setTimeout(() => { button.textContent = label; button.disabled = false; }, 1000);
});

// Contact form (front end only: nothing is sent yet)
$('#form').onsubmit = e => {
  e.preventDefault();
  let ok = true;
  e.target.querySelectorAll('input, textarea').forEach(field => {
    const valid = field.value.trim() && field.checkValidity();
    field.nextElementSibling.textContent = valid ? '' :
      field.type === 'email' ? 'Enter an email like name@example.com' : `Enter your ${field.name}`;
    field.setAttribute('aria-invalid', !valid);
    if (!valid) ok = false;
  });
  $('#sent').textContent = ok ? 'Form checked. Connect a server to send it.' : '';
  if (ok) e.target.reset();
};

// Find your skin
const video = $('#video'), shot = $('#shot');
let stream, timer;

function stopCamera() {
  stream?.getTracks().forEach(t => t.stop());
  stream = null;
  $('#snap').hidden = true;
  $('#start').hidden = false;
}

$('#start').onclick = async () => {
  try {
    stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } });
    if (location.hash !== '#scan') return stopCamera();
    video.srcObject = stream;
    video.hidden = false;
    shot.hidden = true;
    $('#start').hidden = true;
    $('#snap').hidden = false;
    $('#status').textContent = 'Fit your face inside the oval.';
  } catch {
    $('#status').textContent = 'Camera unavailable. Allow access or upload a photo.';
  }
};

$('#snap').onclick = () => {
  if (!video.videoWidth) return;
  const canvas = document.createElement('canvas');
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  canvas.getContext('2d').drawImage(video, 0, 0);
  analyse(canvas.toDataURL('image/jpeg'));
};

$('#upload').onchange = e => {
  const file = e.target.files[0];
  if (file) analyse(URL.createObjectURL(file));
  e.target.value = '';
};

function analyse(photo) {
  stopCamera();
  shot.src = photo;
  shot.hidden = false;
  video.hidden = true;
  clearInterval(timer);
  const bar = $('#bar');
  bar.value = 0;
  bar.hidden = false;
  $('#results').hidden = true;
  $('#status').textContent = 'Reading your skin…';
  timer = setInterval(() => {
    bar.value += 5;
    if (bar.value < 100) return;
    clearInterval(timer);
    bar.hidden = true;
    $('#results').hidden = false;
    $('#status').textContent = 'Done. Your sample routine is below.';
  }, 100);
}

addEventListener('hashchange', route);
route();
