// Elementos del DOM
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

if(navToggle && navMenu) {
    // Funcionalidad del menú móvil
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        
        // Cambiar el icono del botón
        if (navMenu.classList.contains('active')) {
            navToggle.textContent = '✕';
        } else {
            navToggle.textContent = '☰';
        }
    });

    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            navToggle.textContent = '☰';
        });
    });
}

// Efecto de aparición simple al hacer scroll (Opcional, para hacerlo más llamativo)
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 4px 10px rgba(231, 123, 38, 0.3)';
        } else {
            navbar.style.boxShadow = '0 4px 6px rgba(0,0,0,0.3)';
        }
    }
});

// Lógica de Filtros en la Página de Menú
const filterCards = document.querySelectorAll('.filter-card');
const menuCategories = document.querySelectorAll('.menu-category');

if (filterCards.length > 0 && menuCategories.length > 0) {
    // Mostrar la primera categoría por defecto
    const firstFilter = filterCards[0].getAttribute('data-filter');
    menuCategories.forEach(cat => {
        cat.style.display = cat.getAttribute('data-category') === firstFilter ? 'block' : 'none';
    });

    filterCards.forEach(card => {
        card.addEventListener('click', () => {
            // Remover clase active de todos
            filterCards.forEach(c => c.classList.remove('active'));
            // Añadir active al seleccionado
            card.classList.add('active');

            const filterValue = card.getAttribute('data-filter');

            // Mostrar u ocultar categorías asociadas
            menuCategories.forEach(category => {
                if (category.getAttribute('data-category') === filterValue) {
                    category.style.display = 'block';
                } else {
                    category.style.display = 'none';
                }
            });
        });
    });
}

// Lógica del Carrito de Apuntes (Local Storage)
let cartItems = JSON.parse(localStorage.getItem('tioMigueCart')) || [];

function renderCart() {
    const cartBody = document.getElementById('cartBody');
    if (!cartBody) return;
    
    cartBody.innerHTML = '';
    
    if (cartItems.length === 0) {
        cartBody.innerHTML = '<p style="text-align:center; color:#888; margin-top: 2rem;">Aún no tienes apuntes. Ve al menú para agregar platillos.</p>';
        return;
    }
    
    cartItems.forEach((item, index) => {
        const div = document.createElement('div');
        div.className = 'cart-item';
        div.innerHTML = `
            <span>${item}</span>
            <button class="remove-item" onclick="removeFromCart(${index})">✕</button>
        `;
        cartBody.appendChild(div);
    });
}

function saveCart() {
    localStorage.setItem('tioMigueCart', JSON.stringify(cartItems));
    renderCart();
}

window.removeFromCart = function(index) {
    cartItems.splice(index, 1);
    saveCart();
}

// Modal de Opciones
const optionsModal = document.getElementById('optionsModal');
const optionsTitle = document.getElementById('optionsTitle');
const optionsItemName = document.getElementById('optionsItemName');
const itemQuantity = document.getElementById('itemQuantity');
const itemMeat = document.getElementById('itemMeat');
const meatOptionsGroup = document.getElementById('meatOptionsGroup');
const itemSize = document.getElementById('itemSize');
const sizeOptionsGroup = document.getElementById('sizeOptionsGroup');
const cancelOptionsBtn = document.getElementById('cancelOptionsBtn');
const confirmOptionsBtn = document.getElementById('confirmOptionsBtn');
let currentAddBtn = null;

const addToCartBtns = document.querySelectorAll('.add-to-cart');
addToCartBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const itemName = btn.getAttribute('data-name');
        const hasMeat = btn.getAttribute('data-has-meat') === 'true';
        const hasSize = btn.getAttribute('data-has-size') === 'true';
        
        if (itemName && optionsModal) {
            currentAddBtn = btn;
            optionsTitle.textContent = 'Anotar: ' + itemName;
            optionsItemName.value = itemName;
            itemQuantity.value = 1;
            itemMeat.value = '';
            itemSize.value = '';
            
            if (hasMeat) {
                meatOptionsGroup.style.display = 'block';
            } else {
                meatOptionsGroup.style.display = 'none';
            }
            
            if (hasSize) {
                sizeOptionsGroup.style.display = 'block';
            } else {
                sizeOptionsGroup.style.display = 'none';
            }
            
            optionsModal.classList.add('open');
        }
    });
});

if (cancelOptionsBtn) {
    cancelOptionsBtn.addEventListener('click', () => {
        optionsModal.classList.remove('open');
    });
}

if (confirmOptionsBtn) {
    confirmOptionsBtn.addEventListener('click', () => {
        const name = optionsItemName.value;
        const qty = itemQuantity.value;
        const meat = itemMeat.value;
        const size = itemSize.value;
        
        let finalItem = `${qty}x ${name}`;
        if (meat && meatOptionsGroup.style.display !== 'none') {
            finalItem += ` (de ${meat})`;
        }
        if (size && sizeOptionsGroup.style.display !== 'none') {
            finalItem += ` (Tamaño ${size})`;
        }
        
        cartItems.push(finalItem);
        saveCart();
        
        optionsModal.classList.remove('open');
        
        if (currentAddBtn) {
            currentAddBtn.textContent = '¡Anotado!';
            currentAddBtn.style.backgroundColor = 'var(--orange-bg)';
            currentAddBtn.style.color = 'var(--text-white)';
            setTimeout(() => {
                currentAddBtn.textContent = 'Anotar';
                currentAddBtn.style.backgroundColor = 'var(--dark-grey)';
                currentAddBtn.style.color = 'var(--orange-bg)';
            }, 1000);
        }
        
        const cartModal = document.getElementById('cartModal');
        if(cartModal) cartModal.classList.add('open');
    });
}

// Modal Funcionalidad
const openCartBtn = document.getElementById('openCartBtn');
const closeCartBtn = document.getElementById('closeCartBtn');
const cartModal = document.getElementById('cartModal');

if (openCartBtn && cartModal) {
    openCartBtn.addEventListener('click', () => {
        renderCart();
        cartModal.classList.add('open');
    });
}

if (closeCartBtn && cartModal) {
    closeCartBtn.addEventListener('click', () => {
        cartModal.classList.remove('open');
    });
}

document.addEventListener('DOMContentLoaded', renderCart);
