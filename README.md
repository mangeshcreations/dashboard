# Mangesh Creations - E-Commerce Website

A professional e-commerce website for selling premium printed t-shirts, designed to meet Razorpay's merchant approval requirements.

## 🌟 Features

- **Professional Design**: Modern, responsive UI with smooth animations
- **Product Catalog**: 20 unique t-shirt designs across various categories
- **Shopping Cart**: Full-featured cart with add/remove functionality
- **Contact Information**: Clear business contact details throughout the site
- **Complete Policies**: All required legal pages for Razorpay approval
  - Privacy Policy
  - Terms & Conditions
  - Refund & Cancellation Policy
  - Shipping & Delivery Policy
- **Mobile Responsive**: Works perfectly on all devices
- **Easy Navigation**: Smooth scrolling and intuitive menu

## 📋 Razorpay Requirements Met

This website is specifically designed to meet all Razorpay merchant approval requirements:

### ✅ Business Information
- Clear business name: "Mangesh Creations"
- Valid contact phone: +91 93413 05632
- Business email: mageshkumar0205000@gmail.com
- Professional About Us section with business details

### ✅ Legal Pages (Mandatory)
- **Privacy Policy**: Detailed data collection and usage information
- **Terms & Conditions**: Clear terms for website use and purchases
- **Refund Policy**: Comprehensive return, refund, and cancellation terms
- **Shipping Policy**: Complete shipping and delivery information

### ✅ Website Requirements
- Professional design and branding
- Clear product listings with prices
- Contact information on every page
- Business hours listed
- Product descriptions and categories

### ✅ Trust Indicators
- Secure design aesthetics
- Clear pricing (no hidden charges)
- Transparent policies
- Multiple contact methods
- Professional email and phone support

## 🚀 Getting Started

1. **Open the Website**
   - Simply open `index.html` in a web browser
   - No installation or server required for basic functionality

2. **Customize Content** (if needed)
   - Update contact information in all HTML files if business details change
   - Modify product details in `script.js` if you want to add/change products
   - Adjust colors and styling in `styles.css` to match your brand

## 📱 Pages Included

1. **index.html** - Main homepage with all sections
   - Hero section
   - Products catalog
   - About Us
   - Contact form
   - Policies overview
   
2. **privacy-policy.html** - Comprehensive privacy policy
3. **terms-conditions.html** - Detailed terms and conditions
4. **refund-policy.html** - Return, refund, and cancellation policy
5. **shipping-policy.html** - Shipping and delivery information

## 🎨 Customization

### Adding New Products
Edit the `products` array in `script.js`:

```javascript
{
    id: 21,
    name: "Your Product Name",
    description: "Product description",
    price: 599,
    image: "emoji or image URL",
    category: "Category"
}
```

### Changing Colors
Edit CSS variables in `styles.css`:

```css
:root {
    --primary-color: #2c3e50;
    --secondary-color: #e74c3c;
    --accent-color: #3498db;
}
```

### Updating Contact Info
Search and replace in all HTML files:
- Phone: +91 93413 05632
- Email: mageshkumar0205000@gmail.com

## 💳 Razorpay Integration

To integrate Razorpay payment gateway:

### Step 1: Get Razorpay Account
1. Visit [razorpay.com](https://razorpay.com)
2. Sign up for a merchant account
3. Submit your website URL during registration
4. Wait for approval (usually 24-48 hours)

### Step 2: Get API Keys
1. Log in to Razorpay Dashboard
2. Go to Settings → API Keys
3. Generate Test/Live keys
4. Copy Key ID and Key Secret

### Step 3: Add Razorpay Code
Add this to your `index.html` before closing `</body>` tag:

```html
<script src="https://checkout.razorpay.com/v1/checkout.js"></script>
```

### Step 4: Update Checkout Function
Replace the checkout button function in `script.js`:

```javascript
const checkoutBtn = document.getElementById('checkoutBtn');
checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    var options = {
        "key": "YOUR_RAZORPAY_KEY_ID", // Enter your Razorpay Key ID
        "amount": total * 100, // Amount in paise
        "currency": "INR",
        "name": "Mangesh Creations",
        "description": "T-Shirt Purchase",
        "image": "your-logo-url.png",
        "handler": function (response){
            alert("Payment successful! Payment ID: " + response.razorpay_payment_id);
            // Clear cart after successful payment
            cart = [];
            localStorage.setItem('cart', JSON.stringify(cart));
            updateCartCount();
            document.getElementById('cartModal').style.display = 'none';
        },
        "prefill": {
            "name": "",
            "email": "",
            "contact": ""
        },
        "theme": {
            "color": "#e74c3c"
        }
    };
    
    var rzp = new Razorpay(options);
    rzp.open();
});
```

## 📞 Contact Information

**Business Name:** Mangesh Creations

**Phone:** +91 93413 05632

**Email:** mageshkumar0205000@gmail.com

**Business Hours:**
- Monday - Saturday: 9:00 AM - 8:00 PM
- Sunday: 10:00 AM - 6:00 PM

## 🔒 Important Notes for Razorpay Approval

1. **Keep all policy pages accessible** - Don't delete or hide them
2. **Ensure contact details are working** - Razorpay may verify them
3. **Have professional email** - Business email looks more credible than personal
4. **Update content regularly** - Shows active business
5. **Test website thoroughly** - Ensure no broken links
6. **Valid GST (if applicable)** - Required for businesses over threshold

## 📝 Checklist Before Applying for Razorpay

- [ ] Website is live and accessible
- [ ] All pages load properly
- [ ] Contact information is correct and working
- [ ] All policy pages are complete and accessible
- [ ] Product prices are clearly displayed
- [ ] About Us section describes the business
- [ ] Website looks professional
- [ ] Mobile responsive design works
- [ ] No broken links or images
- [ ] Business documents ready (PAN, GST if applicable)

## 🛠️ Technical Stack

- **HTML5** - Structure and content
- **CSS3** - Styling and animations
- **JavaScript** - Interactivity and cart functionality
- **LocalStorage** - Cart data persistence
- **Font Awesome** - Icons

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🎯 Future Enhancements

- Backend integration for order management
- Email notifications
- Order tracking system
- Customer accounts
- Product reviews and ratings
- Wishlist functionality
- Multiple payment options
- Real-time inventory management

## 📄 License

This website is created for Mangesh Creations. All rights reserved.

## 🤝 Support

For any technical issues or questions:
- Email: mageshkumar0205000@gmail.com
- Phone: +91 93413 05632

---

**Made with ❤️ for Mangesh Creations**
