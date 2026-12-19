# Razorpay Setup Guide for Mangesh Creations

## 🎯 Complete Checklist for Razorpay Approval

This guide will help you get your Razorpay merchant account approved quickly.

---

## Step 1: Pre-Application Checklist ✅

Before applying, ensure:

### Website Requirements
- [x] Website is complete and professional
- [x] All pages are accessible
- [x] Contact information is clearly visible
- [x] Privacy Policy page exists and is detailed
- [x] Terms & Conditions page exists
- [x] Refund/Cancellation Policy page exists
- [x] Shipping/Delivery Policy page exists
- [x] About Us section with business details
- [x] Products are listed with clear prices
- [x] Business hours are mentioned

### Business Information Ready
- [ ] Business PAN Card
- [ ] Business Bank Account Details
- [ ] GST Certificate (if applicable - required if annual turnover > ₹20 lakhs)
- [ ] Business Address Proof
- [ ] Identity Proof (Aadhaar/Passport/Driving License)
- [ ] Cancelled Cheque or Bank Statement

### Contact Information
- [ ] Working phone number: +91 93413 05632
- [ ] Active email: mageshkumar0205000@gmail.com
- [ ] Email inbox monitored regularly
- [ ] Phone available to receive verification calls

---

## Step 2: Create Razorpay Account 🚀

### 2.1 Sign Up
1. Go to [https://razorpay.com](https://razorpay.com)
2. Click on "Sign Up" button
3. Choose "I want to accept payments for my business"
4. Enter your email: mageshkumar0205000@gmail.com
5. Create a strong password
6. Verify email through the link sent

### 2.2 Business Details
Fill in the following information:

**Business Information:**
- Business Name: `Mangesh Creations`
- Business Type: `E-commerce`
- Category: `Clothing & Accessories`
- Sub-category: `T-Shirts & Apparel`
- Website URL: `[Your deployed website URL]`

**Contact Details:**
- Mobile: `+91 93413 05632`
- Email: `mageshkumar0205000@gmail.com`
- Business Address: `[Your complete business address]`

**Products/Services:**
- Primary Product: `Printed T-Shirts`
- Description: `We sell premium quality printed t-shirts with various designs including graphic art, quotes, and custom prints`
- Average Transaction Value: `₹500 - ₹2000`
- Expected Monthly Volume: `[Enter your estimate]`

---

## Step 3: Document Upload 📄

### Required Documents

#### For Individual/Proprietor:
1. **PAN Card** (Mandatory)
   - Clear photo/scan
   - All details visible
   - Owner's PAN

2. **Bank Account Details** (Mandatory)
   - Account Number
   - IFSC Code
   - Account Holder Name (must match PAN)
   - Cancelled Cheque OR Bank Statement

3. **Business Proof** (Any one)
   - Shop & Establishment Certificate
   - GST Certificate (if applicable)
   - MSME/Udyog Aadhaar Certificate
   - Business PAN Card
   - Trade License

4. **Identity Proof** (Any one)
   - Aadhaar Card
   - Passport
   - Driving License
   - Voter ID

5. **Address Proof** (Any one)
   - Aadhaar Card
   - Passport
   - Utility Bill (Electricity/Water)
   - Rent Agreement
   - Bank Statement

#### For Registered Entity (Pvt Ltd/LLP/Partnership):
1. Certificate of Incorporation
2. PAN Card of Business
3. GST Certificate
4. Bank Account Proof
5. Authorized Signatory KYC
6. Board Resolution/Authorization Letter

### Document Tips:
- ✅ Upload clear, legible copies
- ✅ Ensure all corners are visible
- ✅ No watermarks or stamps covering important info
- ✅ Documents should be in color
- ✅ File format: JPG, JPEG, PNG, or PDF
- ✅ File size: Under 5MB per document

---

## Step 4: Website Integration 💻

### 4.1 Get API Keys
1. Log in to Razorpay Dashboard
2. Navigate to: `Settings` → `API Keys`
3. Click on `Generate Test Keys` (for testing)
4. Copy `Key ID` and `Key Secret`
5. Store them securely

### 4.2 Integration Code

Add this script tag in your `index.html` (before closing `</body>` tag):

```html
<script src="https://checkout.razorpay.com/v1/checkout.js"></script>
```

Replace the checkout function in `script.js` with:

```javascript
// Razorpay Checkout Configuration
const checkoutBtn = document.getElementById('checkoutBtn');
checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    var options = {
        "key": "rzp_test_XXXXXXXXXXXXXXX", // Replace with your Key ID
        "amount": total * 100, // Amount in paise (multiply by 100)
        "currency": "INR",
        "name": "Mangesh Creations",
        "description": "Purchase of Printed T-Shirts",
        "image": "https://your-logo-url.com/logo.png", // Optional logo
        "handler": function (response){
            // This function is called after successful payment
            console.log("Payment ID: " + response.razorpay_payment_id);
            console.log("Order ID: " + response.razorpay_order_id);
            console.log("Signature: " + response.razorpay_signature);
            
            // Show success message
            alert("Payment successful! Payment ID: " + response.razorpay_payment_id);
            
            // Clear the cart
            cart = [];
            localStorage.setItem('cart', JSON.stringify(cart));
            updateCartCount();
            
            // Close the modal
            document.getElementById('cartModal').style.display = 'none';
            
            // Here you would typically send this data to your backend
            // to verify the payment and create the order
        },
        "prefill": {
            "name": "",
            "email": "mageshkumar0205000@gmail.com",
            "contact": "+919341305632"
        },
        "notes": {
            "merchant_order_id": "ORDER_" + Date.now()
        },
        "theme": {
            "color": "#e74c3c"
        },
        "modal": {
            "ondismiss": function(){
                console.log("Payment cancelled by user");
            }
        }
    };
    
    var rzp = new Razorpay(options);
    
    rzp.on('payment.failed', function (response){
        alert("Payment failed! " + response.error.description);
        console.log(response.error);
    });
    
    rzp.open();
});
```

### 4.3 Test the Integration
1. Use Razorpay Test Cards for testing
2. Test Card: `4111 1111 1111 1111`
3. CVV: Any 3 digits
4. Expiry: Any future date
5. OTP: `1234`

---

## Step 5: Activation Request ⚡

### 5.1 Submit for Activation
1. Complete all KYC details in dashboard
2. Upload all required documents
3. Click on "Submit for Activation"
4. Wait for review (typically 24-72 hours)

### 5.2 What Razorpay Checks

**Website Verification:**
- ✅ All policy pages accessible
- ✅ Contact information matches application
- ✅ Professional website design
- ✅ Clear product information
- ✅ Pricing transparency
- ✅ Business legitimacy

**Document Verification:**
- ✅ All documents are valid and clear
- ✅ Names match across documents
- ✅ Bank account is active
- ✅ Business is legitimate

**Compliance Check:**
- ✅ Not selling restricted items
- ✅ Website follows legal requirements
- ✅ Privacy and refund policies are adequate
- ✅ Business category matches website

---

## Step 6: Common Rejection Reasons & Solutions 🚫

### Rejection Reason 1: Incomplete Website
**Solution:**
- Ensure all pages load correctly
- Add more product details and images
- Make sure all policy pages are detailed
- Add business description in About Us

### Rejection Reason 2: Policy Pages Not Clear
**Solution:**
- Our templates are already comprehensive
- Ensure they're accessible from footer
- Don't remove any policy content

### Rejection Reason 3: Contact Information Not Working
**Solution:**
- Keep phone active and answer calls
- Check email regularly
- Ensure contact details match across all documents

### Rejection Reason 4: Document Issues
**Solution:**
- Re-upload clear, unedited documents
- Ensure names match exactly
- Use valid, non-expired documents

### Rejection Reason 5: Suspicious Activity
**Solution:**
- Provide genuine business information
- Don't use fake addresses or phones
- Ensure business is legitimate and legal

---

## Step 7: After Approval 🎉

### 7.1 Switch to Live Mode
1. Generate Live API Keys from dashboard
2. Replace Test Keys with Live Keys in code
3. Test with real small transaction
4. Monitor transactions in dashboard

### 7.2 Go Live Checklist
- [ ] Replace test keys with live keys
- [ ] Test small transaction
- [ ] Set up webhook for payment notifications
- [ ] Implement server-side payment verification
- [ ] Set up settlement account
- [ ] Enable necessary payment methods
- [ ] Configure automatic settlements

### 7.3 Payment Methods to Enable
- Credit Cards (Visa, Mastercard, Amex, RuPay)
- Debit Cards
- Net Banking (all major banks)
- UPI (Google Pay, PhonePe, Paytm, etc.)
- Wallets (Paytm, Mobikwik, etc.)
- EMI options (if applicable)

---

## Step 8: Important Settings ⚙️

### 8.1 Settlement Configuration
- Choose settlement frequency (Daily/Weekly)
- Verify settlement bank account
- Set up auto-settlements
- Monitor settlement reports

### 8.2 Payment Capture Settings
- Enable auto-capture or manual capture
- Set payment capture time limit
- Configure refund policies in dashboard

### 8.3 Security Settings
- Enable IP whitelisting (optional)
- Set up webhook secret
- Enable 2FA for dashboard access
- Regularly update API keys

---

## Step 9: Testing Checklist 🧪

Before going live, test:

- [ ] Payment flow from cart to completion
- [ ] Different payment methods (card, UPI, net banking)
- [ ] Failed payment handling
- [ ] Payment cancellation by user
- [ ] Mobile responsiveness
- [ ] Different browsers
- [ ] Network failure scenarios
- [ ] Cart updates after payment

---

## Step 10: Compliance & Best Practices 📋

### Legal Requirements
✅ Display clear pricing (all-inclusive)
✅ Mention refund policy before payment
✅ Show estimated delivery time
✅ Collect necessary customer information
✅ Maintain privacy of customer data
✅ Provide order confirmation
✅ Send invoices for all transactions

### Best Practices
✅ Clear product descriptions
✅ High-quality product images (add real images later)
✅ Customer reviews and testimonials (add gradually)
✅ Clear return/exchange process
✅ Customer support contact visible
✅ Order tracking facility
✅ Regular website updates
✅ Secure payment logos/badges

---

## Troubleshooting 🔧

### Issue: Razorpay Checkout Not Opening
**Solution:**
- Check if script is loaded: `<script src="https://checkout.razorpay.com/v1/checkout.js"></script>`
- Verify API key is correct
- Check browser console for errors
- Ensure amount is in paise (multiply by 100)

### Issue: Payment Success But Not Capturing
**Solution:**
- Implement webhook for payment notifications
- Add server-side verification
- Check Razorpay dashboard for payment status

### Issue: Account Activation Delayed
**Solution:**
- Contact Razorpay support
- Email: support@razorpay.com
- Call: 1800-120-020-020
- Provide application reference number

---

## Important Links 🔗

- **Razorpay Dashboard:** https://dashboard.razorpay.com
- **Documentation:** https://razorpay.com/docs/
- **API Reference:** https://razorpay.com/docs/api/
- **Support:** https://razorpay.com/support/
- **Test Cards:** https://razorpay.com/docs/payments/payments/test-card-details/

---

## Support Contact 📞

### Razorpay Support
- **Email:** support@razorpay.com
- **Phone:** 1800-120-020-020 (Toll-free)
- **Hours:** 24/7 Support

### Your Business Contact
- **Email:** mageshkumar0205000@gmail.com
- **Phone:** +91 93413 05632

---

## Final Tips for Success 💡

1. **Be Patient:** Approval can take 24-72 hours
2. **Be Honest:** Provide genuine business information
3. **Be Responsive:** Answer verification calls/emails promptly
4. **Be Professional:** Keep website updated and professional
5. **Be Compliant:** Follow all Razorpay guidelines
6. **Be Prepared:** Keep all documents ready before applying
7. **Be Active:** Maintain active email and phone
8. **Be Detailed:** Provide complete information in all fields

---

## Success Indicators ✨

You're ready to apply when:
- ✅ Website looks professional
- ✅ All policy pages are complete
- ✅ Products are clearly listed
- ✅ Contact information is accurate
- ✅ All documents are ready
- ✅ Bank account is active
- ✅ Email and phone are monitored
- ✅ You've tested the website thoroughly

---

**Good luck with your Razorpay application! 🚀**

**Mangesh Creations is ready to accept payments and grow your business!**

---

*Last Updated: December 2024*
