// Requirement: Store products in an array (initial 3 products)
let products = [
    { id: 1, name: "Wireless Headphones", price: 199, desc: "Noise-cancelling over-ear headphones." },
    { id: 2, name: "Mechanical Keyboard", price: 129, desc: "RGB backlit mechanical keyboard with tactile switches." },
    { id: 3, name: "Gaming Mouse", price: 59, desc: "Ultra-lightweight gaming mouse with adjustable DPI." }
];

const gallery = document.getElementById('product-gallery');
const form = document.getElementById('add-product-form');
const loadBtn = document.getElementById('load-sample-btn');
const loadingAlert = document.getElementById('loading-alert');

// Requirement: Dynamic card rendering (ES6 map, arrow functions)
const renderProducts = () => {
    // Generates HTML string using map, then joins it into a single string
    gallery.innerHTML = products.map(product => `
        <div class="col-12 col-md-4 mb-4">
            <div class="card h-100 shadow-sm">
                <img src="https://via.placeholder.com/300x200?text=${encodeURIComponent(product.name)}" class="card-img-top" alt="Product">
                <div class="card-body d-flex flex-column">
                    <h5 class="card-title">${product.name}</h5>
                    <p class="card-text text-muted">${product.desc}</p>
                    <div class="mt-auto d-flex justify-content-between align-items-center">
                        <span class="badge bg-primary fs-6">$${product.price}</span>
                        <button class="btn btn-danger btn-sm" onclick="deleteProduct(${product.id})">Delete</button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
};

// Requirement: Add product functionality (Arrow function, spread operator)
form.addEventListener('submit', (e) => {
    e.preventDefault(); // Prevent page reload
    
    const newProduct = {
        id: Date.now(), // Generate a unique ID
        name: document.getElementById('productName').value,
        price: document.getElementById('productPrice').value,
        desc: document.getElementById('productDesc').value
    };

    // Using spread operator to push new product
    products = [...products, newProduct];
    
    renderProducts(); // Re-render gallery
    form.reset(); // Clear form fields
});

// Requirement: Delete product functionality (filter method)
// Using window.deleteProduct to make it accessible to inline HTML onclick
window.deleteProduct = (id) => {
    products = products.filter(product => product.id !== id);
    renderProducts();
};

// Requirement: Async/await with setTimeout, fake API, try/catch, loading alert
loadBtn.addEventListener('click', async () => {
    // Show loading alert
    loadingAlert.classList.remove('d-none');
    loadBtn.disabled = true;

    try {
        // Simulate fake API call delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        const fetchedProducts = [
            { id: Date.now() + 1, name: "Smart Watch", price: 249, desc: "Fitness tracker with heart rate monitor." },
            { id: Date.now() + 2, name: "Portable SSD", price: 159, desc: "1TB external solid-state drive." }
        ];

        // Combine arrays using spread operator
        products = [...products, ...fetchedProducts];
        renderProducts();

    } catch (error) {
        console.error("Failed to load sample products:", error);
        alert("An error occurred while fetching data.");
    } finally {
        // Hide loading alert and re-enable button
        loadingAlert.classList.add('d-none');
        loadBtn.disabled = false;
    }
});

// Initial Render
renderProducts();