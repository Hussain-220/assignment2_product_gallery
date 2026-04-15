// Requirement: Store products in an array (initial 3 products with real images)
let products = [
    { 
        id: 1, 
        name: "Sony WH-1000XM5", 
        price: 349, 
        desc: "Industry-leading noise cancellation with 30-hour battery life.",
        img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&q=80"
    },
    { 
        id: 2, 
        name: "Keychron Q3 TKL", 
        price: 169, 
        desc: "Premium mechanical keyboard with a solid CNC aluminum body.",
        img: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&w=400&q=80"
    },
    { 
        id: 3, 
        name: "Logitech MX Master 3S", 
        price: 99, 
        desc: "Ergonomic wireless mouse designed for high-precision productivity.",
        img: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=400&q=80"
    }
];

const gallery = document.getElementById('product-gallery');
const form = document.getElementById('add-product-form');
const loadBtn = document.getElementById('load-sample-btn');
const loadingAlert = document.getElementById('loading-alert');

// Requirement: Dynamic card rendering from array using a function (ES6 map, arrow functions)
const renderProducts = () => {
    gallery.innerHTML = products.map(product => `
        <div class="col-12 col-md-4 mb-4">
            <div class="card h-100 shadow-sm border-0">
                <img src="${product.img}" class="card-img-top" alt="${product.name}" style="height: 200px; object-fit: cover;">
                <div class="card-body d-flex flex-column">
                    <h5 class="card-title">${product.name}</h5>
                    <p class="card-text text-muted small">${product.desc}</p>
                    <div class="mt-auto d-flex justify-content-between align-items-center">
                        <span class="badge bg-primary fs-6">$${product.price}</span>
                        <button class="btn btn-outline-danger btn-sm" onclick="deleteProduct(${product.id})">Delete</button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
};

// Requirement: Add product functionality (Arrow function, spread operator)
form.addEventListener('submit', (e) => {
    e.preventDefault(); 
    
    const newProduct = {
        id: Date.now(), 
        name: document.getElementById('productName').value,
        price: document.getElementById('productPrice').value,
        desc: document.getElementById('productDesc').value,
        img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=400&q=80"
    };

    // Requirement: Using spread operator to push new product
    products = [...products, newProduct];
    
    renderProducts(); 
    form.reset(); 
});

// Requirement: Delete product functionality (filter method)
window.deleteProduct = (id) => {
    products = products.filter(product => product.id !== id);
    renderProducts();
};

// Requirement: Async/await with setTimeout, fake API, try/catch, loading alert
loadBtn.addEventListener('click', async () => {
    // Show loading alert (Requirement)
    loadingAlert.classList.remove('d-none');
    loadBtn.disabled = true;

    try {
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        const fetchedProducts = [
            { id: Date.now() + 1, name: "Smart Watch", price: 249, desc: "Fitness tracker with heart rate monitor.", img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=400&q=80" },
            { id: Date.now() + 2, name: "Portable SSD", price: 159, desc: "1TB external solid-state drive.", img: "https://images.unsplash.com/photo-1597333332871-d90d9959104b?auto=format&fit=crop&w=400&q=80" }
        ];

        products = [...products, ...fetchedProducts];
        renderProducts();

    } catch (error) {
        console.error("Fetch error:", error);
    } finally {
        loadingAlert.classList.add('d-none');
        loadBtn.disabled = false;
    }
});

// Initial Render
renderProducts();