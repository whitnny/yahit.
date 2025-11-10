const PRODUCTS = [
  { id: 1, name: 'Olla de Carne', price: 3500, desc: 'Sopa tradicional con yuca, elote, carne y vegetales frescos.', img: 'https://th.bing.com/th/id/OSK.7ed61222fbf9b624268c6bc4070459f1?w=194&h=151&rs=2&qlt=80&o=6&cdv=1&cb=12&dpr=1.3&pid=16.1' },
  { id: 2, name: 'Casado Guanacasteco', price: 4000, desc: 'Arroz, frijoles, plátano maduro, carne y ensalada.', img: 'https://th.bing.com/th/id/OIP.5QSUjNdYTf9TYD42Y09A6gHaFZ?w=257&h=188&c=7&r=0&o=7&cb=12&dpr=1.3&pid=1.7&rm=3' },
  { id: 3, name: 'Tamal de Elote', price: 1500, desc: 'Suave mezcla de maíz tierno envuelto en hojas de elote.', img: 'https://th.bing.com/th/id/OIP.zA__QnL81Q9269_oaeB-tQHaED?w=315&h=180&c=7&r=0&o=7&cb=12&dpr=1.3&pid=1.7&rm=3' },
  { id: 4, name: 'Rosquillas Chorotegas', price: 1200, desc: 'Crujientes y doradas, hechas con maíz y queso seco.', img: 'https://sicultura-live.s3.amazonaws.com/public/styles/large_retina/public/media/whatsapp_image_2020-11-25_at_18.31.13.jpeg?itok=ySl9Ygd1' },
  { id: 5, name: 'Chicheme Frío', price: 2000, desc: 'Bebida dulce a base de maíz y leche, servida fría.', img: 'https://th.bing.com/th/id/OIP.OegMY-o5onpPIw4LOx-5qQHaEV?w=299&h=180&c=7&r=0&o=7&cb=12&dpr=1.3&pid=1.7&rm=3' },
  { id: 6, name: 'Tortillas Palmeadas', price: 1000, desc: 'Maíz recién molido, cocidas al comal, con queso fresco.', img: 'https://th.bing.com/th/id/OIP.Ox_gQTydKfJcnxBv2I_hJAHaHa?w=182&h=183&c=7&r=0&o=7&cb=12&dpr=1.3&pid=1.7&rm=3' },
  { id: 7, name: 'Gallo Pinto', price: 2500, desc: 'Desayuno típico con arroz, frijoles, natilla y plátano maduro.', img: 'https://i.pinimg.com/originals/ca/08/c5/ca08c5764604501f3dbe56a1cb34ae49.jpg' },
  { id: 8, name: 'Vigorón', price: 2800, desc: 'Yuca cocida con chicharrones y repollo encurtido.', img: 'https://2.bp.blogspot.com/-9NnrDd66Q8k/WYvR7oMOOQI/AAAAAAACRHg/sEkCG_TWahUF1Y3XMo3DqvLxZOpPs6K5wCLcBGAs/s1600/1200px-VIGORON.JPG' },
  { id: 9, name: 'Sopa Negra', price: 2300, desc: 'Sopa de frijoles negros con huevo duro y cilantro fresco.', img: 'https://tse3.mm.bing.net/th/id/OIP.GuDlhoXLkuSWzdKyT5WZKwHaE3?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3' },
  { id: 10, name: 'Tamal Asado', price: 1800, desc: 'Dulce tradicional de maíz con leche y queso, horneado al carbón.', img: 'https://tse4.mm.bing.net/th/id/OIP.ncmmOkHycmFXfufugg9m1QHaEK?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3' },
  { id: 11, name: 'Chifrijo', price: 3200, desc: 'Capas de arroz, frijoles, chicharrón y pico de gallo.', img: 'https://th.bing.com/th/id/OIP.Acgn6mEiomWjEi6NsGd7jwHaE7?w=246&h=180&c=7&r=0&o=7&cb=12&dpr=1.3&pid=1.7&rm=3' },
  { id: 12, name: 'Empanadas de Queso', price: 1200, desc: 'Hechas de maíz y rellenas con queso tierno fundido.', img: 'https://th.bing.com/th/id/R.376d4bd05df772ba50653318decce4d5?rik=6D0nKA9s9zdOJw&pid=ImgRaw&r=0' },
  { id: 13, name: 'Atol de Maíz', price: 1500, desc: 'Bebida caliente espesa a base de maíz y canela.', img: 'https://th.bing.com/th/id/OIP.CnYI9L86ZUy8fF_24l2SOAHaLH?w=115&h=180&c=7&r=0&o=7&cb=12&dpr=1.3&pid=1.7&rm=3' },
  { id: 14, name: 'Sopa de Mariscos', price: 4500, desc: 'Sopa cremosa con camarones, pescado y vegetales.', img: 'https://th.bing.com/th/id/OIP.KWGEg82a3pwYtqPAUffhtwHaHa?w=177&h=180&c=7&r=0&o=7&cb=12&dpr=1.3&pid=1.7&rm=3' },
  { id: 15, name: 'Ceviche Tico', price: 3500, desc: 'Pescado fresco marinado en limón con cilantro y chile dulce.', img: 'https://th.bing.com/th/id/OIP.vEgkKoqSNWfsCJmWmJYX8AHaE4?w=257&h=180&c=7&r=0&o=7&cb=12&dpr=1.3&pid=1.7&rm=3' },
  { id: 16, name: 'Tamal Mudo', price: 1600, desc: 'Tamal sin relleno, típico de Guanacaste, muy suave y ligero.', img: 'https://tse2.mm.bing.net/th/id/OIP.mA_W7bFQY4aCZgZOkgdV4wHaFj?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3' },
  { id: 17, name: 'Bizcocho Criollo', price: 1000, desc: 'Pequeño pan de maíz con sabor mantecoso y crujiente.', img: 'https://th.bing.com/th/id/OIP.WIXm8oHtci9WJ1ZpP-HNjAHaFj?w=212&h=180&c=7&r=0&o=7&cb=12&dpr=1.3&pid=1.7&rm=3' },
  { id: 18, name: 'Cajeta de Coco', price: 800, desc: 'Dulce artesanal preparado con coco rallado y tapa de dulce.', img: 'https://tatli.gen.tr/images/hindistan-cevizli-tatlilar.gif' },
  { id: 19, name: 'Pescado Frito con Patacones', price: 4800, desc: 'Filete de pescado fresco acompañado de patacones y ensalada.', img: 'https://th.bing.com/th/id/R.4dc9f313ba5aee267d8db344d7b6e79d?rik=egap2z159Llm5A&pid=ImgRaw&r=0' },
  { id: 20, name: 'Chan con Limón', price: 1000, desc: 'Bebida refrescante con semillas de chan, limón y azúcar.', img: 'https://buenprovecho.hn/wp-content/uploads/2020/09/Jugo_de_chan_secundaria.png' }
];


const formatColones = n => `₡${Number(n).toLocaleString('es-CR')}`;
let state = { cart: JSON.parse(localStorage.getItem('cart_v2') || '{}') };

const productsEl = document.getElementById('products');
const cartItemsEl = document.getElementById('cartItems');
const cartCountEl = document.getElementById('cartCount');
const subtotalEl = document.getElementById('subtotal');
const cartEl = document.getElementById('cart');
const modal = document.getElementById('modal');
const yearEl = document.getElementById('year');
yearEl.textContent = new Date().getFullYear();

renderProducts(PRODUCTS);
renderCart();

document.getElementById('search').addEventListener('input', e => {
  const q = e.target.value.toLowerCase();
  renderProducts(PRODUCTS.filter(p => p.name.toLowerCase().includes(q)));
});

document.getElementById('sort').addEventListener('change', e => {
  let sorted = [...PRODUCTS];
  if (e.target.value === 'price-asc') sorted.sort((a,b)=>a.price-b.price);
  if (e.target.value === 'price-desc') sorted.sort((a,b)=>b.price-a.price);
  if (e.target.value === 'name-asc') sorted.sort((a,b)=>a.name.localeCompare(b.name));
  renderProducts(sorted);
});

document.getElementById('cartToggle').addEventListener('click', ()=>toggleCart(true));
document.getElementById('closeCart').addEventListener('click', ()=>toggleCart(false));
document.getElementById('checkoutBtn').addEventListener('click', checkout);
document.getElementById('closeModal').addEventListener('click', ()=>openModal(false));
document.getElementById('confirmOrder').addEventListener('click', confirmOrder);

function renderProducts(list) {
  productsEl.innerHTML = '';
  list.forEach(p => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
      <img src="${p.img}" alt="${p.name}" class="product-image">
      <div class="product-media">${p.name}</div>
      <div>${p.desc}</div>
      <div class="product-price">${formatColones(p.price)}</div>
      <button class="btn primary" onclick="addToCart(${p.id})">Agregar</button>
    `;
    productsEl.appendChild(card);
  });
}

function addToCart(id) {
  const prod = PRODUCTS.find(p=>p.id===id);
  if(!prod) return;
  if(state.cart[id]) state.cart[id].qty +=1;
  else state.cart[id] = {...prod, qty:1};
  saveCart();
  renderCart();
  toggleCart(true);
}

function renderCart() {
  cartItemsEl.innerHTML = '';
  const items = Object.values(state.cart);
  if(items.length===0) {
    cartItemsEl.innerHTML = '<p style="color:gray; text-align:center;">Tu pedido está vacío</p>';
  } else {
    items.forEach(it=>{
      const div = document.createElement('div');
      div.className='cart-item';
      div.innerHTML=`
        <div>
          <strong>${it.name}</strong><br>
          <small>${formatColones(it.price)}</small>
        </div>
        <div>
          <button class="qty-btn" onclick="changeQty(${it.id},-1)">-</button>
          ${it.qty}
          <button class="qty-btn" onclick="changeQty(${it.id},1)">+</button>
          <button class="qty-btn" style="background:#c0392b" onclick="removeFromCart(${it.id})">✕</button>
        </div>
      `;
      cartItemsEl.appendChild(div);
    });
  }
  cartCountEl.textContent = items.reduce((s,i)=>s+i.qty,0);
  subtotalEl.textContent = formatColones(items.reduce((s,i)=>s+i.price*i.qty,0));
}

function changeQty(id,delta) {
  if(!state.cart[id]) return;
  state.cart[id].qty+=delta;
  if(state.cart[id].qty<=0) delete state.cart[id];
  saveCart();
  renderCart();
}

function removeFromCart(id){
  delete state.cart[id];
  saveCart();
  renderCart();
}

function saveCart(){
  localStorage.setItem('cart_v2', JSON.stringify(state.cart));
}

function toggleCart(show){
  cartEl.setAttribute('aria-hidden', !show);
  cartEl.style.display = show ? 'flex' : 'none';
}

function checkout(){
  const items=Object.values(state.cart);
  if(items.length===0) return alert('Tu pedido está vacío');
  const total=items.reduce((s,i)=>s+i.qty*i.price,0);
  document.getElementById('orderSummary').innerHTML=
    items.map(it=>`${it.name} x${it.qty} — ${formatColones(it.price*it.qty)}`).join('<br>')+
    `<hr><strong>Total: ${formatColones(total)}</strong>`;
  openModal(true);
}

function openModal(show){
  modal.setAttribute('aria-hidden',!show);
  modal.style.display = show?'grid':'none';
}

function confirmOrder(){
  alert('¡Pedido confirmado! Gracias por apoyar la gastronomía guanacasteca.');
  state.cart={};
  saveCart();
  renderCart();
  openModal(false);
  toggleCart(false);
}

