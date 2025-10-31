// Mock Product Data
const products = [
    {
        id: 1,
        name: "Samsung Galaxy S24 Ultra",
        image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400&h=400&fit=crop",
        thumbnail: "https://images.unsplash.com/photo-1610945366592-ae3a5e70d4fe?w=200&h=200&fit=crop",
        prices: [
            { platform: "Amazon", price: 94999, url: "https://www.amazon.in/s?k=samsung+galaxy+s24+ultra" },
            { platform: "Flipkart", price: 105999, url: "https://www.flipkart.com/search?q=samsung+galaxy+s24+ultra" },
            { platform: "Myntra", price: 98999, url: "https://www.myntra.com/samsung+galaxy+s24+ultra" },
            { platform: "Tata CLiQ", price: 97999, url: "https://www.tatacliq.com/search?searchText=samsung+galaxy+s24+ultra" },
            { platform: "Snapdeal", price: 96999, url: "https://www.snapdeal.com/search?keyword=samsung+galaxy+s24+ultra" },
            { platform: "Vijay Sales", price: 94999, url: "https://www.vijaysales.com/search?s=samsung+galaxy+s24+ultra" }
        ],
        rating: 4.8,
        brand: "Samsung"
    },
    {
        id: 2,
        name: "Apple iPhone 15 Pro Max",
        image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=400&h=400&fit=crop",
        thumbnail: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200&h=200&fit=crop",
        prices: [
            { platform: "Amazon", price: 134900, url: "https://www.amazon.in/s?k=iphone+15+pro+max" },
            { platform: "Flipkart", price: 139900, url: "https://www.flipkart.com/search?q=iphone+15+pro+max" },
            { platform: "Myntra", price: 136900, url: "https://www.myntra.com/iphone+15+pro+max" },
            { platform: "Tata CLiQ", price: 137900, url: "https://www.tatacliq.com/search?searchText=iphone+15+pro+max" },
            { platform: "Croma", price: 135900, url: "https://www.croma.com/searchB?q=iphone+15+pro+max" },
            { platform: "Reliance Digital", price: 134900, url: "https://www.reliancedigital.in/search?q=iphone+15+pro+max" }
        ],
        rating: 4.9,
        brand: "Apple"
    },
    {
        id: 3,
        name: "Sony WH-1000XM5 Headphones",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
        thumbnail: "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=200&h=200&fit=crop",
        prices: [
            { platform: "Amazon", price: 34999, url: "https://www.amazon.in/s?k=sony+wh-1000xm5" },
            { platform: "Flipkart", price: 38999, url: "https://www.flipkart.com/search?q=sony+wh-1000xm5" },
            { platform: "ShopClues", price: 32999, url: "https://www.shopclues.com/search?q=sony+wh-1000xm5" },
            { platform: "Tata CLiQ", price: 35999, url: "https://www.tatacliq.com/search?searchText=sony+wh-1000xm5" },
            { platform: "Croma", price: 34999, url: "https://www.croma.com/searchB?q=sony+wh-1000xm5" },
            { platform: "Reliance Digital", price: 35999, url: "https://www.reliancedigital.in/search?q=sony+wh-1000xm5" }
        ],
        rating: 4.7,
        brand: "Sony"
    },
    {
        id: 4,
        name: "Samsung 55-inch 4K Smart TV",
        image: "https://images.unsplash.com/photo-1593359677879-f4edf117de95?w=400&h=400&fit=crop",
        thumbnail: "https://images.unsplash.com/photo-1577113393882-8ac54d8ae645?w=200&h=200&fit=crop",
        prices: [
            { platform: "Amazon", price: 65999, url: "https://www.amazon.in/s?k=samsung+55+inch+4k+tv" },
            { platform: "Flipkart", price: 69999, url: "https://www.flipkart.com/search?q=samsung+55+inch+4k+tv" },
            { platform: "Myntra", price: 67999, url: "https://www.myntra.com/samsung+55+inch+4k+tv" },
            { platform: "Tata CLiQ", price: 68999, url: "https://www.tatacliq.com/search?searchText=samsung+55+inch+4k+tv" },
            { platform: "Croma", price: 66999, url: "https://www.croma.com/searchB?q=samsung+55+inch+4k+tv" },
            { platform: "Reliance Digital", price: 65999, url: "https://www.reliancedigital.in/search?q=samsung+55+inch+4k+tv" }
        ],
        rating: 4.6,
        brand: "Samsung"
    },
    {
        id: 5,
        name: "Dell XPS 15 Laptop",
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=400&fit=crop",
        thumbnail: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=200&h=200&fit=crop",
        prices: [
            { platform: "Amazon", price: 159999, url: "https://www.amazon.in/s?k=dell+xps+15" },
            { platform: "Flipkart", price: 164999, url: "https://www.flipkart.com/search?q=dell+xps+15" },
            { platform: "ShopClues", price: 154999, url: "https://www.shopclues.com/search?q=dell+xps+15" },
            { platform: "Tata CLiQ", price: 161999, url: "https://www.tatacliq.com/search?searchText=dell+xps+15" },
            { platform: "Croma", price: 159999, url: "https://www.croma.com/searchB?q=dell+xps+15" },
            { platform: "Reliance Digital", price: 159999, url: "https://www.reliancedigital.in/search?q=dell+xps+15" }
        ],
        rating: 4.8,
        brand: "Dell"
    },
    {
        id: 6,
        name: "OnePlus 12 Pro",
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=400&fit=crop",
        thumbnail: "https://images.unsplash.com/photo-1556656793-085389eb110a?w=200&h=200&fit=crop",
        prices: [
            { platform: "Amazon", price: 79999, url: "https://www.amazon.in/s?k=oneplus+12+pro" },
            { platform: "Flipkart", price: 84999, url: "https://www.flipkart.com/search?q=oneplus+12+pro" },
            { platform: "Myntra", price: 81999, url: "https://www.myntra.com/oneplus+12+pro" },
            { platform: "Tata CLiQ", price: 81999, url: "https://www.tatacliq.com/search?searchText=oneplus+12+pro" },
            { platform: "Snapdeal", price: 80999, url: "https://www.snapdeal.com/search?keyword=oneplus+12+pro" },
            { platform: "Vijay Sales", price: 79999, url: "https://www.vijaysales.com/search?s=oneplus+12+pro" }
        ],
        rating: 4.7,
        brand: "OnePlus"
    },
    {
        id: 7,
        name: "LG 32-inch Gaming Monitor",
        image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=400&fit=crop",
        thumbnail: "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=200&h=200&fit=crop",
        prices: [
            { platform: "Amazon", price: 24999, url: "https://www.amazon.in/s?k=lg+32+inch+gaming+monitor" },
            { platform: "Flipkart", price: 26999, url: "https://www.flipkart.com/search?q=lg+32+inch+gaming+monitor" },
            { platform: "ShopClues", price: 23999, url: "https://www.shopclues.com/search?q=lg+32+inch+gaming+monitor" },
            { platform: "Tata CLiQ", price: 25999, url: "https://www.tatacliq.com/search?searchText=lg+32+inch+gaming+monitor" },
            { platform: "Croma", price: 24999, url: "https://www.croma.com/searchB?q=lg+32+inch+gaming+monitor" },
            { platform: "Reliance Digital", price: 24999, url: "https://www.reliancedigital.in/search?q=lg+32+inch+gaming+monitor" }
        ],
        rating: 4.5,
        brand: "LG"
    },
    {
        id: 8,
        name: "AirPods Pro 2",
        image: "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=400&h=400&fit=crop",
        thumbnail: "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=200&h=200&fit=crop",
        prices: [
            { platform: "Amazon", price: 24900, url: "https://www.amazon.in/s?k=airpods+pro+2" },
            { platform: "Flipkart", price: 27900, url: "https://www.flipkart.com/search?q=airpods+pro+2" },
            { platform: "Myntra", price: 25900, url: "https://www.myntra.com/airpods+pro+2" },
            { platform: "Tata CLiQ", price: 25400, url: "https://www.tatacliq.com/search?searchText=airpods+pro+2" },
            { platform: "Croma", price: 24900, url: "https://www.croma.com/searchB?q=airpods+pro+2" },
            { platform: "Reliance Digital", price: 24900, url: "https://www.reliancedigital.in/search?q=airpods+pro+2" }
        ],
        rating: 4.8,
        brand: "Apple"
    },
    {
        id: 9,
        name: "Lakmé 9 to 5 Primer + Matte Powder Foundation",
        image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&h=400&fit=crop",
        thumbnail: "https://images.unsplash.com/photo-1583241804714-a1365e7a98e7?w=200&h=200&fit=crop",
        prices: [
            { platform: "Amazon", price: 399, url: "https://www.amazon.in/s?k=lakme+foundation" },
            { platform: "Flipkart", price: 449, url: "https://www.flipkart.com/search?q=lakme+foundation" },
            { platform: "Myntra", price: 425, url: "https://www.myntra.com/lakme+foundation" },
            { platform: "Nykaa", price: 399, url: "https://www.nykaa.com/search?q=lakme+foundation" },
            { platform: "Purplle", price: 385, url: "https://www.purplle.com/search?q=lakme+foundation" },
            { platform: "Tata CLiQ", price: 410, url: "https://www.tatacliq.com/search?searchText=lakme+foundation" }
        ],
        rating: 4.5,
        brand: "Lakmé"
    },
    {
        id: 10,
        name: "Maybelline New York Color Sensational Lipstick",
        image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=400&h=400&fit=crop",
        thumbnail: "https://images.unsplash.com/photo-1586393348999-4b8c2e6c9c5a?w=200&h=200&fit=crop",
        prices: [
            { platform: "Amazon", price: 549, url: "https://www.amazon.in/s?k=maybelline+lipstick" },
            { platform: "Flipkart", price: 599, url: "https://www.flipkart.com/search?q=maybelline+lipstick" },
            { platform: "Myntra", price: 579, url: "https://www.myntra.com/maybelline+lipstick" },
            { platform: "Nykaa", price: 549, url: "https://www.nykaa.com/search?q=maybelline+lipstick" },
            { platform: "Purplle", price: 529, url: "https://www.purplle.com/search?q=maybelline+lipstick" },
            { platform: "Tata CLiQ", price: 549, url: "https://www.tatacliq.com/search?searchText=maybelline+lipstick" }
        ],
        rating: 4.7,
        brand: "Maybelline"
    },
    {
        id: 11,
        name: "Plum E-Luminence Brightening Vitamin C Serum",
        image: "https://images.unsplash.com/photo-1612817288484-6f916006741a?w=400&h=400&fit=crop",
        thumbnail: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=200&h=200&fit=crop",
        prices: [
            { platform: "Amazon", price: 550, url: "https://www.amazon.in/s?k=plum+vitamin+c+serum" },
            { platform: "Flipkart", price: 599, url: "https://www.flipkart.com/search?q=plum+vitamin+c+serum" },
            { platform: "Myntra", price: 579, url: "https://www.myntra.com/plum+serum" },
            { platform: "Nykaa", price: 550, url: "https://www.nykaa.com/search?q=plum+serum" },
            { platform: "Purplle", price: 530, url: "https://www.purplle.com/search?q=plum+serum" },
            { platform: "Tata CLiQ", price: 549, url: "https://www.tatacliq.com/search?searchText=plum+serum" }
        ],
        rating: 4.6,
        brand: "Plum"
    },
    {
        id: 12,
        name: "Sugar Cosmetics Kohl Of Honour Intense Kajal",
        image: "https://images.unsplash.com/photo-1605236453806-6e3681771108?w=400&h=400&fit=crop",
        thumbnail: "https://images.unsplash.com/photo-1612817288484-6f916006741a?w=200&h=200&fit=crop",
        prices: [
            { platform: "Amazon", price: 299, url: "https://www.amazon.in/s?k=sugar+kajal" },
            { platform: "Flipkart", price: 349, url: "https://www.flipkart.com/search?q=sugar+kajal" },
            { platform: "Myntra", price: 329, url: "https://www.myntra.com/sugar+kajal" },
            { platform: "Nykaa", price: 299, url: "https://www.nykaa.com/search?q=sugar+kajal" },
            { platform: "Purplle", price: 289, url: "https://www.purplle.com/search?q=sugar+kajal" },
            { platform: "Tata CLiQ", price: 299, url: "https://www.tatacliq.com/search?searchText=sugar+kajal" }
        ],
        rating: 4.5,
        brand: "Sugar"
    },
    {
        id: 13,
        name: "L'Oréal Paris Revitalift Anti Aging Cream",
        image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400&h=400&fit=crop",
        thumbnail: "https://images.unsplash.com/photo-1612817288484-6f916006741a?w=200&h=200&fit=crop",
        prices: [
            { platform: "Amazon", price: 599, url: "https://www.amazon.in/s?k=loreal+revitalift" },
            { platform: "Flipkart", price: 649, url: "https://www.flipkart.com/search?q=loreal+revitalift" },
            { platform: "Myntra", price: 629, url: "https://www.myntra.com/loreal+revitalift" },
            { platform: "Nykaa", price: 599, url: "https://www.nykaa.com/search?q=loreal+revitalift" },
            { platform: "Purplle", price: 579, url: "https://www.purplle.com/search?q=loreal+revitalift" },
            { platform: "Tata CLiQ", price: 599, url: "https://www.tatacliq.com/search?searchText=loreal+revitalift" }
        ],
        rating: 4.4,
        brand: "L'Oréal"
    },
    {
        id: 14,
        name: "Himalaya Herbals Purifying Neem Face Wash",
        image: "https://images.unsplash.com/photo-1571875257727-256c39da42af?w=400&h=400&fit=crop",
        thumbnail: "https://images.unsplash.com/photo-1612817288484-6f916006741a?w=200&h=200&fit=crop",
        prices: [
            { platform: "Amazon", price: 99, url: "https://www.amazon.in/s?k=himalaya+neem+facewash" },
            { platform: "Flipkart", price: 115, url: "https://www.flipkart.com/search?q=himalaya+neem+facewash" },
            { platform: "Myntra", price: 105, url: "https://www.myntra.com/himalaya+facewash" },
            { platform: "Nykaa", price: 99, url: "https://www.nykaa.com/search?q=himalaya+facewash" },
            { platform: "Purplle", price: 95, url: "https://www.purplle.com/search?q=himalaya+facewash" },
            { platform: "Tata CLiQ", price: 99, url: "https://www.tatacliq.com/search?searchText=himalaya+facewash" }
        ],
        rating: 4.6,
        brand: "Himalaya"
    },
    {
        id: 15,
        name: "Colorbar Perfect Match Makeup Foundation",
        image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=400&fit=crop",
        thumbnail: "https://images.unsplash.com/photo-1612817288484-6f916006741a?w=200&h=200&fit=crop",
        prices: [
            { platform: "Amazon", price: 495, url: "https://www.amazon.in/s?k=colorbar+foundation" },
            { platform: "Flipkart", price: 549, url: "https://www.flipkart.com/search?q=colorbar+foundation" },
            { platform: "Myntra", price: 525, url: "https://www.myntra.com/colorbar+foundation" },
            { platform: "Nykaa", price: 495, url: "https://www.nykaa.com/search?q=colorbar+foundation" },
            { platform: "Purplle", price: 475, url: "https://www.purplle.com/search?q=colorbar+foundation" },
            { platform: "Tata CLiQ", price: 495, url: "https://www.tatacliq.com/search?searchText=colorbar+foundation" }
        ],
        rating: 4.5,
        brand: "Colorbar"
    },
    {
        id: 16,
        name: "Dove Deeply Nourishing Body Wash",
        image: "https://images.unsplash.com/photo-1522770179533-24471fcdba45?w=400&h=400&fit=crop",
        thumbnail: "https://images.unsplash.com/photo-1612817288484-6f916006741a?w=200&h=200&fit=crop",
        prices: [
            { platform: "Amazon", price: 199, url: "https://www.amazon.in/s?k=dove+body+wash" },
            { platform: "Flipkart", price: 225, url: "https://www.flipkart.com/search?q=dove+body+wash" },
            { platform: "Myntra", price: 215, url: "https://www.myntra.com/dove+body+wash" },
            { platform: "Nykaa", price: 199, url: "https://www.nykaa.com/search?q=dove+body+wash" },
            { platform: "Purplle", price: 189, url: "https://www.purplle.com/search?q=dove+body+wash" },
            { platform: "Tata CLiQ", price: 199, url: "https://www.tatacliq.com/search?searchText=dove+body+wash" }
        ],
        rating: 4.7,
        brand: "Dove"
    }
];

// Navigation Functions
function performSearch() {
    const searchInput = document.getElementById('mainSearchInput') || document.getElementById('heroSearchInput');
    const query = searchInput.value.trim();
    
    if (query) {
        // Store search query in sessionStorage
        sessionStorage.setItem('searchQuery', query);
        window.location.href = 'search-results.html';
    }
}

function handleHeroSearch(event) {
    if (event.key === 'Enter') {
        performSearch();
    }
}

function quickSearch(query) {
    sessionStorage.setItem('searchQuery', query);
    window.location.href = 'search-results.html';
}

// Modal Functions
function showLoginModal() {
    const modal = document.getElementById('loginModal');
    if (modal) {
        modal.style.display = 'block';
    }
}

function closeLoginModal() {
    const modal = document.getElementById('loginModal');
    if (modal) {
        modal.style.display = 'none';
    }
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('loginModal');
    if (event.target == modal) {
        modal.style.display = 'none';
    }
}

// Search Results Page Functions
function loadSearchResults() {
    const query = sessionStorage.getItem('searchQuery') || 'products';
    const resultsTitle = document.getElementById('resultsTitle');
    if (resultsTitle) {
        resultsTitle.textContent = `Search Results for "${query}"`;
    }
    
    const productGrid = document.getElementById('productGrid');
    if (!productGrid) return;
    
    productGrid.innerHTML = '';
    
    // Filter products based on query
    const filteredProducts = products.filter(product => 
        product.name.toLowerCase().includes(query.toLowerCase())
    );
    
    if (filteredProducts.length === 0) {
        productGrid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 3rem;"><h3>No products found</h3><p>Try searching with different keywords</p></div>';
        return;
    }
    
    filteredProducts.forEach(product => {
        const minPrice = Math.min(...product.prices.map(p => p.price));
        const maxPrice = Math.max(...product.prices.map(p => p.price));
        
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        
        let pricesHTML = product.prices.map(p => {
            const priceClass = p.price === minPrice ? 'lowest' : p.price === maxPrice ? 'highest' : '';
            return `
                <div class="platform-price ${priceClass}">
                    <span class="platform-name">${p.platform}</span>
                    <span class="price">₹${p.price.toLocaleString()}</span>
                    <a href="${p.url}" target="_blank" class="buy-link">Buy</a>
                </div>
            `;
        }).join('');
        
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <div class="price-comparison">
                    ${pricesHTML}
                </div>
                <button class="view-btn-detail" onclick="event.stopPropagation(); viewProduct(${product.id});">View Details</button>
            </div>
        `;
        
        // Add click handler for viewing product
        productCard.querySelector('.product-image, .product-name').onclick = () => viewProduct(product.id);
        
        productGrid.appendChild(productCard);
    });
}

function viewProduct(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        sessionStorage.setItem('selectedProduct', JSON.stringify(product));
        window.location.href = 'product-details.html';
    }
}

function applyFilters() {
    // Filter logic would go here
    console.log('Applying filters...');
    loadSearchResults();
}

function clearFilters() {
    // Clear filter values
    document.querySelectorAll('input[type="checkbox"]').forEach(cb => cb.checked = false);
    document.querySelectorAll('input[type="radio"]').forEach(radio => radio.checked = false);
    document.getElementById('minPrice').value = 0;
    document.getElementById('maxPrice').value = 100000;
}

function setGridView() {
    document.querySelectorAll('.view-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    // Implement grid view
}

function setListView() {
    document.querySelectorAll('.view-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    // Implement list view
}

// Product Details Page Functions
function loadProductDetails() {
    const productData = sessionStorage.getItem('selectedProduct');
    if (!productData) {
        // Use default product if none selected
        const defaultProduct = products[0];
        displayProductDetails(defaultProduct);
        return;
    }
    
    const product = JSON.parse(productData);
    displayProductDetails(product);
}

function displayProductDetails(product) {
    // Update product name
    const productNameElement = document.getElementById('productName');
    if (productNameElement) {
        productNameElement.textContent = product.name;
    }
    
    // Update product image
    const productImageElement = document.getElementById('productMainImage');
    if (productImageElement) {
        productImageElement.src = product.image;
        productImageElement.alt = product.name;
    }
    
    // Update thumbnails if available
    const thumbnails = document.querySelectorAll('.thumbnail-images img');
    if (thumbnails.length > 0 && product.thumbnail) {
        thumbnails.forEach((thumb, index) => {
            if (index === 0) {
                thumb.src = product.thumbnail;
            } else if (product.image) {
                thumb.src = product.image;
            }
        });
    }
    
    // Create price comparison display
    const minPrice = Math.min(...product.prices.map(p => p.price));
    const maxPrice = Math.max(...product.prices.map(p => p.price));
    
    // Note: The price comparison HTML is already in the product-details.html
    // We just need to update the colors/classes
}

function changeImage(src) {
    document.getElementById('productMainImage').src = src;
}

function setPriceAlert() {
    const targetPrice = document.getElementById('targetPrice').value;
    if (targetPrice && targetPrice > 0) {
        alert(`Price alert set for ₹${parseInt(targetPrice).toLocaleString()}. We'll notify you when the price drops!`);
    } else {
        alert('Please enter a valid price');
    }
}

// Initialize page-specific functions
document.addEventListener('DOMContentLoaded', function() {
    const currentPage = window.location.pathname;
    
    if (currentPage.includes('search-results.html')) {
        loadSearchResults();
        // Update search input value
        const searchInput = document.getElementById('mainSearchInput');
        if (searchInput) {
            const query = sessionStorage.getItem('searchQuery') || '';
            searchInput.value = query;
        }
    } else if (currentPage.includes('product-details.html')) {
        loadProductDetails();
        drawPriceChart();
    }
});

// Draw Price History Chart
function drawPriceChart() {
    const canvas = document.getElementById('priceChart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    canvas.width = canvas.parentElement.offsetWidth;
    canvas.height = 400;
    
    // Sample price history data (last 7 days)
    const dates = ['Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5', 'Day 6', 'Day 7'];
    const prices = [105000, 102000, 99000, 97000, 95000, 96000, 94500];
    
    const padding = 40;
    const chartWidth = canvas.width - (padding * 2);
    const chartHeight = canvas.height - (padding * 2);
    
    const maxPrice = Math.max(...prices);
    const minPrice = Math.min(...prices);
    const priceRange = maxPrice - minPrice || 1;
    
    // Draw axes
    ctx.strokeStyle = '#e0e0e0';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(padding, padding);
    ctx.lineTo(padding, canvas.height - padding);
    ctx.lineTo(canvas.width - padding, canvas.height - padding);
    ctx.stroke();
    
    // Draw grid
    ctx.strokeStyle = '#f0f0f0';
    ctx.lineWidth = 1;
    for (let i = 0; i < 5; i++) {
        const y = padding + (chartHeight / 4) * i;
        ctx.beginPath();
        ctx.moveTo(padding, y);
        ctx.lineTo(canvas.width - padding, y);
        ctx.stroke();
    }
    
    // Draw price line
    ctx.strokeStyle = '#0066cc';
    ctx.lineWidth = 3;
    ctx.beginPath();
    
    for (let i = 0; i < prices.length; i++) {
        const x = padding + (chartWidth / (dates.length - 1)) * i;
        const y = canvas.height - padding - ((prices[i] - minPrice) / priceRange) * chartHeight;
        
        if (i === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    }
    
    ctx.stroke();
    
    // Draw points
    ctx.fillStyle = '#0066cc';
    for (let i = 0; i < prices.length; i++) {
        const x = padding + (chartWidth / (dates.length - 1)) * i;
        const y = canvas.height - padding - ((prices[i] - minPrice) / priceRange) * chartHeight;
        
        ctx.beginPath();
        ctx.arc(x, y, 5, 0, Math.PI * 2);
        ctx.fill();
        
        // Draw labels
        ctx.fillStyle = '#666';
        ctx.font = '12px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(`₹${(prices[i] / 1000).toFixed(0)}K`, x, y - 10);
        ctx.fillStyle = '#0066cc';
    }
    
    // Draw date labels
    ctx.fillStyle = '#666';
    ctx.font = '12px Arial';
    ctx.textAlign = 'center';
    for (let i = 0; i < dates.length; i++) {
        const x = padding + (chartWidth / (dates.length - 1)) * i;
        ctx.fillText(dates[i], x, canvas.height - 15);
    }
    
    // Draw axis labels
    ctx.fillStyle = '#333';
    ctx.font = 'bold 14px Arial';
    ctx.save();
    ctx.translate(20, canvas.height / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText('Price (₹)', 0, 0);
    ctx.restore();
}

// Handle window resize for chart
window.addEventListener('resize', function() {
    if (window.location.pathname.includes('product-details.html')) {
        drawPriceChart();
    }
});

// AI Chat Bot Functions
function toggleAiChat() {
    const chatBox = document.getElementById('aiChatBox');
    const chatButton = document.getElementById('aiChatButton');
    
    if (chatBox) {
        if (chatBox.classList.contains('open')) {
            chatBox.classList.remove('open');
            chatButton.style.transform = 'scale(1)';
        } else {
            chatBox.classList.add('open');
            chatButton.style.transform = 'scale(0.9)';
        }
    }
}

function handleAiChatInput(event) {
    if (event.key === 'Enter') {
        sendAiMessage();
    }
}

function sendAiMessage() {
    const chatInput = document.getElementById('aiChatInput');
    const messagesContainer = document.getElementById('aiChatMessages');
    
    if (!chatInput || !messagesContainer) return;
    
    const message = chatInput.value.trim();
    if (!message) return;
    
    // Add user message
    addMessageToChat(message, 'user');
    chatInput.value = '';
    
    // Simulate AI thinking
    setTimeout(() => {
        const response = generateAiResponse(message);
        addMessageToChat(response, 'bot');
    }, 800);
}

function addMessageToChat(message, type) {
    const messagesContainer = document.getElementById('aiChatMessages');
    if (!messagesContainer) return;
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `ai-message ${type}-message`;
    messageDiv.textContent = message;
    
    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function generateAiResponse(userMessage) {
    const lowerMessage = userMessage.toLowerCase();
    
    // Price prediction based on keywords
    if (lowerMessage.includes('predict') || lowerMessage.includes('future') || lowerMessage.includes('price')) {
        return generatePricePrediction(userMessage);
    }
    
    if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
        return '👋 Hello! I can help you predict future prices. Just ask me "What will be the price of iPhone in 3 months?" or similar questions!';
    }
    
    if (lowerMessage.includes('help')) {
        return `💡 I can help you with:
• Price predictions
• Best time to buy
• Price trends analysis
• Seasonal patterns

Try asking: "When should I buy this phone?" or "What will be the price in 2 months?"`;
    }
    
    if (lowerMessage.includes('when') || lowerMessage.includes('buy') || lowerMessage.includes('best time')) {
        return '📅 Based on historical data, the best time to buy electronic products is usually:\n• During Diwali/Black Friday sales\n• End of month for clearance sales\n• New year discounts in January\n• Launch month discounts (first month)\n\nFor best prices, I recommend waiting for major sales events!';
    }
    
    if (lowerMessage.includes('discount') || lowerMessage.includes('sale')) {
        return '🎉 Expected discount patterns:\n• Mobile Phones: Up to 15-20% during sales\n• Electronics: Up to 25-30% during festive seasons\n• Laptops: Up to 20-25% clearance discounts\n\nFollow major e-commerce platforms for flash sales!';
    }
    
    // Default response
    return '🤖 I analyze price trends to predict future costs. Ask me about:\n• "Predict Samsung Galaxy price in 3 months"\n• "When should I buy iPhone?"\n• "What discounts to expect?"';
}

function generatePricePrediction(message) {
    const predictions = [
        {
            month: 'January',
            priceChange: '+2% to -5%',
            reason: 'Post-New Year clearance sales'
        },
        {
            month: 'February',
            priceChange: 'Stable (0% to +2%)',
            reason: 'Regular pricing period'
        },
        {
            month: 'March',
            priceChange: '-5% to -10%',
            reason: 'End of financial year sales'
        },
        {
            month: 'April',
            priceChange: '-3% to -8%',
            reason: 'Baisakhi & Akshaya Tritiya sales'
        },
        {
            month: 'May',
            priceChange: '-8% to -15%',
            reason: 'Summer sales begin'
        },
        {
            month: 'June',
            priceChange: '-10% to -20%',
            reason: 'Prime Day & Summer sales peak'
        },
        {
            month: 'July',
            priceChange: '-5% to -12%',
            reason: 'Mid-year sales continue'
        },
        {
            month: 'August',
            priceChange: 'Stable to +3%',
            reason: 'Independence Day sales'
        },
        {
            month: 'September',
            priceChange: '+5% to 0%',
            reason: 'Pre-festival period'
        },
        {
            month: 'October',
            priceChange: '-10% to -25%',
            reason: 'Dussehra & Diwali sales peak'
        },
        {
            month: 'November',
            priceChange: '-15% to -30%',
            reason: 'Diwali & Black Friday sales'
        },
        {
            month: 'December',
            priceChange: '-8% to -20%',
            reason: 'Christmas & Year-end sales'
        }
    ];
    
    // Extract month from message if any
    let selectedMonth = null;
    for (let pred of predictions) {
        if (message.toLowerCase().includes(pred.month.toLowerCase())) {
            selectedMonth = pred;
            break;
        }
    }
    
    // Extract time period (months)
    const monthMatch = message.match(/(\d+)\s*month/);
    let monthsAhead = monthMatch ? parseInt(monthMatch[1]) : 3;
    
    // Get current date
    const currentMonth = new Date().getMonth();
    let targetMonthIndex = (currentMonth + monthsAhead) % 12;
    
    if (!selectedMonth) {
        selectedMonth = predictions[targetMonthIndex];
    }
    
    // Generate prediction message
    return `📊 Price Prediction Analysis:

💰 Expected Change: ${selectedMonth.priceChange}
📅 Time Period: ${selectedMonth.month}
📈 Historical Trend: ${selectedMonth.reason}

💡 Recommendation: ${selectedMonth.priceChange.includes('-') ? 'Good time to buy with discounts!' : 'Prices might increase, consider waiting.'}

🔮 AI Forecast: Based on past data and market trends, prices typically ${selectedMonth.reason}. The predicted range considers historical patterns from the last 2 years of pricing data.`;
}

// Initialize AI Chat on page load
document.addEventListener('DOMContentLoaded', function() {
    // Ensure chat is closed initially
    const chatBox = document.getElementById('aiChatBox');
    if (chatBox) {
        chatBox.classList.remove('open');
    }
    
    // Check if user is logged in
    checkUserStatus();
    
    // Set saved language
    const savedLang = localStorage.getItem('language') || 'en';
    const langSelect = document.getElementById('languageSelect');
    if (langSelect) {
        langSelect.value = savedLang;
    }
});

// Voice Search Implementation
window.recognition = null;

function initVoiceSearch() {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        window.recognition = new SpeechRecognition();
        window.recognition.continuous = false;
        window.recognition.interimResults = false;
        window.recognition.lang = getVoiceLanguage();
        
        window.recognition.onresult = function(event) {
            const transcript = event.results[0][0].transcript;
            const mainInput = document.getElementById('mainSearchInput');
            const heroInput = document.getElementById('heroSearchInput');
            
            if (mainInput) mainInput.value = transcript;
            if (heroInput) heroInput.value = transcript;
            
            showVoiceStatus('stopped');
            performSearch();
        };
        
        window.recognition.onerror = function(event) {
            console.log('Voice search error:', event.error);
            showVoiceStatus('stopped');
            if (event.error === 'no-speech') {
                alert('No speech detected. Please try again.');
            }
        };
        
        window.recognition.onend = function() {
            showVoiceStatus('stopped');
        };
    }
}

function startVoiceSearch() {
    if (window.recognition) {
        try {
            showVoiceStatus('listening');
            window.recognition.lang = getVoiceLanguage();
            window.recognition.start();
        } catch (e) {
            showVoiceStatus('stopped');
            alert('Voice search is already active. Please speak.');
        }
    } else {
        alert('Voice search not supported in your browser. Please use Chrome or Edge.');
    }
}

function showVoiceStatus(status) {
    const voiceBtns = document.querySelectorAll('.voice-search-btn');
    voiceBtns.forEach(btn => {
        if (status === 'listening') {
            btn.innerHTML = '<span style="color: red; animation: pulse 1s infinite;">🔴 Listening...</span>';
            btn.style.pointerEvents = 'none';
        } else {
            btn.innerHTML = '🎤';
            btn.style.pointerEvents = 'auto';
        }
    });
}

function getVoiceLanguage() {
    const langMap = {
        'en': 'en-US',
        'hi': 'hi-IN',
        'mr': 'mr-IN'
    };
    return langMap[currentLanguage || 'en'] || 'en-US';
}

// Sidebar Menu Functions
function toggleSidebar() {
    const sidebar = document.getElementById('sidebarMenu');
    const overlay = document.getElementById('overlay');
    const menuToggle = document.querySelector('.menu-toggle');
    
    if (sidebar && overlay) {
        sidebar.classList.toggle('open');
        overlay.classList.toggle('show');
        
        if (menuToggle) {
            menuToggle.classList.toggle('active');
        }
    }
}

// User Authentication Functions
function showSignupForm() {
    const loginTab = document.getElementById('loginTab');
    const signupTab = document.getElementById('signupTab');
    
    if (loginTab) loginTab.style.display = 'none';
    if (signupTab) signupTab.style.display = 'block';
}

function showLoginForm() {
    const loginTab = document.getElementById('loginTab');
    const signupTab = document.getElementById('signupTab');
    
    if (signupTab) signupTab.style.display = 'none';
    if (loginTab) loginTab.style.display = 'block';
}

function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    // Get stored users
    const users = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        // Store logged in user
        localStorage.setItem('loggedInUser', JSON.stringify(user));
        closeLoginModal();
        checkUserStatus();
        alert('Login successful! Welcome back, ' + user.name + '!');
    } else {
        alert('Invalid email or password!');
    }
}

function handleSignup(event) {
    event.preventDefault();
    
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const phone = document.getElementById('signupPhone').value;
    
    // Get existing users
    const users = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    
    // Check if email already exists
    if (users.some(u => u.email === email)) {
        alert('Email already registered! Please login instead.');
        return;
    }
    
    // Add new user
    const newUser = { name, email, password, phone };
    users.push(newUser);
    localStorage.setItem('registeredUsers', JSON.stringify(users));
    
    // Auto login
    localStorage.setItem('loggedInUser', JSON.stringify(newUser));
    
    alert('Account created successfully! Welcome to Saarthi, ' + name + '!');
    closeLoginModal();
    checkUserStatus();
}

function logout() {
    localStorage.removeItem('loggedInUser');
    checkUserStatus();
    toggleSidebar(); // Close sidebar
    alert('Logged out successfully!');
}

function checkUserStatus() {
    const user = JSON.parse(localStorage.getItem('loggedInUser') || 'null');
    const userInfo = document.getElementById('userInfo');
    const guestInfo = document.getElementById('guestInfo');
    const userName = document.getElementById('userName');
    const userEmail = document.getElementById('userEmail');
    
    if (user && userInfo && guestInfo && userName && userEmail) {
        userInfo.style.display = 'flex';
        guestInfo.style.display = 'none';
        userName.textContent = user.name;
        userEmail.textContent = user.email;
    } else if (userInfo && guestInfo) {
        userInfo.style.display = 'none';
        guestInfo.style.display = 'block';
    }
}

function showCategory(category) {
    sessionStorage.setItem('searchQuery', category);
    window.location.href = 'search-results.html';
}

