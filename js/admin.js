const adminPanels = document.querySelectorAll('.admin-panel');
const adminNavLinks = document.querySelectorAll('.admin-nav-link');

function openAdminPanel(name) {
  adminPanels.forEach(panel => {
    const active = panel.id === `panel-${name}`;
    panel.hidden = !active;
    panel.classList.toggle('active', active);
  });
  adminNavLinks.forEach(link => link.classList.toggle('active', link.dataset.panel === name));
}

adminNavLinks.forEach(link => {
  link.addEventListener('click', () => openAdminPanel(link.dataset.panel));
});

document.querySelectorAll('[data-open-panel]').forEach(button => {
  button.addEventListener('click', () => openAdminPanel(button.dataset.openPanel));
});

const productForm = document.getElementById('productForm');
const productPreview = document.getElementById('productPreview');
const formMessage = document.getElementById('formMessage');
let temporaryProductCount = 0;

productForm.addEventListener('submit', event => {
  event.preventDefault();
  const formData = new FormData(productForm);
  const name = String(formData.get('name')).trim();
  const price = Number(formData.get('price'));
  const category = String(formData.get('category'));
  const description = String(formData.get('description')).trim();
  const image = formData.get('image');

  if (!name || !Number.isFinite(price) || price <= 0) {
    formMessage.textContent = 'Saisissez un nom et un prix valides.';
    return;
  }

  const article = document.createElement('article');
  article.className = 'admin-product-item';
  const imageElement = document.createElement('img');
  imageElement.alt = name;
  if (image instanceof File && image.size > 0) {
    imageElement.src = URL.createObjectURL(image);
  } else {
    imageElement.src = 'img/logo/logo-naira-royale.jpg';
  }

  const details = document.createElement('div');
  const title = document.createElement('strong');
  title.textContent = name;
  title.title = description || name;
  const meta = document.createElement('span');
  meta.textContent = `€ ${price.toFixed(2).replace('.', ',')} · ${category}`;
  details.append(title, meta);
  article.append(imageElement, details);
  productPreview.prepend(article);

  temporaryProductCount += 1;
  document.getElementById('productCount').textContent = String(8 + temporaryProductCount);
  formMessage.textContent = 'Ajouté à cet aperçu uniquement. Rien n’a été enregistré.';
  productForm.reset();
});
