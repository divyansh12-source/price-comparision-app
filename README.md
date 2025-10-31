# Saarthi - Compare Prices Instantly 🛍️

A modern, responsive shopping price comparison website with a beautiful UI that works on desktop, tablet, and mobile devices.

## Features

### 1. Home Screen
- **Navigation Bar**: Logo, search bar, and login button
- **Hero Section**: Eye-catching banner with main search functionality
- **Popular Searches**: Quick access to trending products
- **Feature Cards**: Highlights the main benefits of the platform

### 2. Search Results Screen
- **Product Grid**: Beautiful card-based layout showing products
- **Price Comparison**: Shows prices across multiple platforms (Amazon, Flipkart, Myntra)
- **Visual Indicators**: 
  - Lowest price highlighted in **green** 🟢
  - Highest price highlighted in **red** 🔴
- **Advanced Filters**:
  - Price range slider
  - Brand filter
  - Platform filter
  - Rating filter
- **Grid/List View Toggle**: Switch between different viewing modes

### 3. Product Details Screen
- **Large Product Image**: With thumbnail navigation
- **Detailed Price Comparison**: All platform prices with buy buttons
- **Price History Chart**: Visual representation of price trends over time
- **Price Alert**: Set notifications for price drops
- **Key Features**: Important product specifications
- **Related Products**: Discover similar items

### 4. Design Features
- ✅ Fully responsive (mobile, tablet, desktop)
- ✅ Modern clean UI with white background
- ✅ Beautiful blue accent colors (#0066cc)
- ✅ Smooth hover effects and transitions
- ✅ Professional login modal
- ✅ Clean typography and spacing
- ✅ Cross-page navigation

## How to Use

### Quick Start
1. Simply open `index.html` in your web browser
2. No build process or installation required!
3. All files are ready to use:
   - `index.html` - Home page
   - `search-results.html` - Search results page
   - `product-details.html` - Product details page
   - `styles.css` - All styling
   - `script.js` - Interactivity and functionality

### Navigation Flow
```
Home Page → Search → Search Results → Product Details
    ↓
Popular Searches
```

### Features in Action
1. **Search**: Type in the search bar and click search or press Enter
2. **Filters**: Use the sidebar filters on search results page
3. **View Products**: Click any product card to see details
4. **Price Alerts**: Set target price and get notified
5. **Login**: Click "Login/Profile" button to see login modal

## Files Structure

```
├── index.html              # Home page
├── search-results.html     # Search results page
├── product-details.html    # Product details page
├── styles.css              # All CSS styles
├── script.js               # JavaScript functionality
└── README.md              # This file
```

## Technology Stack

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with Flexbox and Grid
- **JavaScript**: Vanilla JS (no dependencies)
- **Canvas API**: For price history charts

## Mock Data Included

The website comes with 8 sample products:
- Samsung Galaxy S24 Ultra
- Apple iPhone 15 Pro Max
- Sony WH-1000XM5 Headphones
- Samsung 55-inch 4K Smart TV
- Dell XPS 15 Laptop
- OnePlus 12 Pro
- LG 32-inch Gaming Monitor
- AirPods Pro 2

Each product has:
- Image placeholders
- Multiple platform prices
- Price comparison highlighting
- Rating information

## Customization

### Colors
The main accent color is defined in `styles.css`:
```css
--primary-color: #0066cc;
```
Change this value to customize the color scheme.

### Adding More Products
Edit the `products` array in `script.js` to add more items.

### Backend Integration
The website is ready for backend integration. Replace the mock data in `script.js` with API calls to your backend services.

## Responsive Breakpoints

- **Desktop**: > 1024px (Full layout)
- **Tablet**: 768px - 1024px (Adjusted grid)
- **Mobile**: < 768px (Stacked layout)

## Browser Support

Works on all modern browsers:
- Chrome/Edge
- Firefox
- Safari
- Opera

## Future Enhancements

Ready for integration with:
- Backend API for real product data
- User authentication
- Shopping cart functionality
- Payment gateway
- Price tracking backend
- Email notifications for alerts
- Database for product storage

## Author

Created with ❤️ for easy price comparison

---

**Note**: This is a frontend template. Connect it with your backend API for full functionality!

