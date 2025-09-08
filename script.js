// SAMPLE PRODUCTS
const products = [
    {id:1, name:"Smart Watch", price:1999, image:"smartwatch.png", rating:4.5},
    {id:2, name:"Bluetooth Earbuds", price:999, image:"earbuds.jpg", rating:4.2},
    {id:3, name:"Gaming Mouse", price:699, image:"gamingmouse.png", rating:4.8},
    {id:4, name:"Laptop", price:49999, image:"gaminglaptop.png", rating:4.6},
    {id:5, name:"Sneakers", price:2199, image:"sneakers.png", rating:4.3},
    {id:6, name:"Smartphone", price:15999, image:"smpartphone.png", rating:4.7},
    {id:7, name:"Keyboard", price:1199, image:"gaming keyboard.jpg", rating:4.5},
    {id:8, name:"Air Conditioner", price:19999, image:"air conditioner.png", rating:4.6},
    {id:9, name:"Cooler", price:2499, image:"cooler.png", rating:4.3},
    {id:10, name:"Kitchen Products", price:15999, image:"kitchen products.png", rating:4.7}, 
    {id:11, name:"Modern Sofa", price:29999, image:"sofa .png", rating:4.7}, 
    {id:12, name:"Bedroom Set", price:1299, image:"furniture.png", rating:4.2},
    
   
    
    
    
];

let cartCount = 0;
let wishlistCount = 0;

function displayProducts() {
    const productList = document.getElementById("productList");
    productList.innerHTML = "";
    products.forEach(product => {
        productList.innerHTML += `
            <div class="product">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>₹${product.price}</p>
                <p>⭐ ${product.rating}</p>
                <button onclick="addToCart()">Add to Cart</button>
                <button onclick="addToWishlist()">Wishlist</button>
            </div>
        `;
    });
}

function addToCart() {
    cartCount++;
    document.getElementById("cartCount").textContent = `🛒 ${cartCount}`;
}

function addToWishlist() {
    wishlistCount++;
    document.getElementById("wishlistCount").textContent = `❤️ ${wishlistCount}`;
}



// SEARCH FUNCTION
document.getElementById("searchBar").addEventListener("input", function() {
    const query = this.value.toLowerCase();
    const filteredProducts = products.filter(p => p.name.toLowerCase().includes(query));
    const productList = document.getElementById("productList");
    productList.innerHTML = "";
    filteredProducts.forEach(product => {
        productList.innerHTML += `
            <div class="product">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>₹${product.price}</p>
                <p>⭐ ${product.rating}</p>
                <button onclick="addToCart()">Add to Cart</button>
                <button onclick="addToWishlist()">Wishlist</button>
            </div>
        `;
    });
});

// LOGIN MODAL
document.getElementById("loginBtn").addEventListener("click", () => {
    document.getElementById("loginModal").style.display = "block";
});

document.getElementById("closeModal").addEventListener("click", () => {
    document.getElementById("loginModal").style.display = "none";
});

window.onclick = function(event) {
    if (event.target === document.getElementById("loginModal")) {
        document.getElementById("loginModal").style.display = "none";
    }
}

// INIT
displayProducts();
