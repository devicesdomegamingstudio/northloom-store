/* ============================================================
   NORTHLOOM — Store data  (EDIT THIS FILE for your real products)
   - price        = single/retail price (USD base)
   - wholesale    = bulk price per piece (USD base)
   - minWholesale = minimum pieces for wholesale price
   - frames       = array of 360° image URLs (drag to rotate)
   - video        = short product video URL (model clip)
   - group        = top menu group (Apparel / Caps / Jewelry / Makeup)
   ============================================================ */

const STORE = {
  name: "NORTHLOOM",
  tagline: "Premium Apparel & Lifestyle, Shipped Worldwide",
  email: "hello@northloom.com",
  whatsapp: "923006114899",
  whatsappSecond: "971547580781",
  waLink: function(){ return "https://wa.me/" + this.whatsapp; },
  baseCurrency: "USD",
  rates: { USD:1, GBP:0.79, EUR:0.92, AED:3.67, PKR:278 },
  symbols: { USD:"$", GBP:"£", EUR:"€", AED:"AED ", PKR:"Rs " },
  groups: ["Apparel", "Caps", "Jewelry", "Makeup"],
  freeShipOver: 99,
  wholesaleMin: 10
};

// NOTE: prices are stored in USD. 1 USD = 3.67 AED (see STORE.rates).
// A product priced "15 AED retail / 8 AED bulk" is stored as ~4.09 / ~2.18 USD,
// so switching the store currency to AED displays exactly 15 / 8.

const PRODUCTS = [
  {
    id:"tshirt-classic", group:"Apparel", category:"T-Shirts",
    name:"Classic Cotton T-Shirt", price:18, wholesale:9, minWholesale:10,
    oldPrice:24, rating:4.8, reviews:212, badge:"Bestseller",
    colors:["Black","White","Navy","Olive"], sizes:["S","M","L","XL","XXL"],
    desc:"180gsm 100% combed cotton. Pre-shrunk, side-seamed, soft hand-feel. Built for everyday wear and easy custom printing.",
    image:"👕", imageBg:"#eef2f7", frames:[], video:""
  },
  {
    id:"tshirt-oversized", group:"Apparel", category:"T-Shirts",
    name:"Oversized Drop-Shoulder Tee", price:22, wholesale:11, minWholesale:10,
    oldPrice:null, rating:4.7, reviews:98, badge:"New",
    colors:["Sand","Black","Sky"], sizes:["S","M","L","XL"],
    desc:"Relaxed boxy fit with dropped shoulders. Heavy 220gsm fabric that holds its shape wash after wash.",
    image:"👕", imageBg:"#f3ede4", frames:[], video:""
  },
  {
    id:"trouser-chino", group:"Apparel", category:"Trousers",
    name:"Slim-Fit Stretch Chino", price:34, wholesale:17, minWholesale:10,
    oldPrice:45, rating:4.9, reviews:156, badge:"Bestseller",
    colors:["Beige","Black","Navy"], sizes:["28","30","32","34","36","38"],
    desc:"Cotton-elastane twill with a clean slim line. Wrinkle-resistant and breathable.",
    image:"👖", imageBg:"#eaf0ec", frames:[], video:""
  },
  {
    id:"trouser-jogger", group:"Apparel", category:"Trousers",
    name:"Tapered Tech Jogger", price:30, wholesale:15, minWholesale:10,
    oldPrice:null, rating:4.6, reviews:71, badge:null,
    colors:["Charcoal","Olive","Stone"], sizes:["S","M","L","XL","XXL"],
    desc:"Lightweight woven tech fabric with zip pockets and a tapered ankle. Sweat-wicking and quick-dry.",
    image:"🩳", imageBg:"#eceff3", frames:[], video:""
  },
  {
    id:"hoodie-fleece", group:"Apparel", category:"Hoodies",
    name:"Heavyweight Pullover Hoodie", price:38, wholesale:19, minWholesale:10,
    oldPrice:48, rating:4.9, reviews:188, badge:"Bestseller",
    colors:["Black","Grey","Cream"], sizes:["S","M","L","XL","XXL"],
    desc:"380gsm brushed-back fleece with a double-lined hood and ribbed cuffs.",
    image:"🧥", imageBg:"#f1eee9", frames:[], video:""
  },
  {
    id:"polo-pique", group:"Apparel", category:"Polo Shirts",
    name:"Piqué Polo Shirt", price:24, wholesale:12, minWholesale:10,
    oldPrice:null, rating:4.5, reviews:64, badge:null,
    colors:["White","Navy","Burgundy"], sizes:["S","M","L","XL","XXL"],
    desc:"Classic piqué knit polo with a ribbed collar and mother-of-pearl buttons.",
    image:"👔", imageBg:"#eef0f4", frames:[], video:""
  },
  {
    id:"shorts-tailored", group:"Apparel", category:"Trousers",
    name:"Tailored Linen Shorts", price:26, wholesale:13, minWholesale:10,
    oldPrice:32, rating:4.4, reviews:42, badge:"Summer",
    colors:["Sand","White","Navy"], sizes:["28","30","32","34","36"],
    desc:"Breathable linen blend with a tailored 9-inch inseam. Warm-weather essential.",
    image:"🩳", imageBg:"#f4f0e8", frames:[], video:""
  },
  {
    id:"jacket-bomber", group:"Apparel", category:"Jackets",
    name:"Lightweight Bomber Jacket", price:52, wholesale:26, minWholesale:10,
    oldPrice:65, rating:4.7, reviews:53, badge:"New",
    colors:["Black","Olive"], sizes:["S","M","L","XL","XXL"],
    desc:"Water-repellent shell with a ribbed hem and zip pockets. Packs small for travel.",
    image:"🧥", imageBg:"#e9edf1", frames:[], video:""
  },
  /* ---- REAL PRODUCT ADDED (bulk stock from owner) ---- */
  {
    id:"polo-lacoste-bulk", group:"Apparel", category:"Polo Shirts",
    name:"Men's Striped Polo T-Shirt", price:19/3.67, wholesale:9/3.67, minWholesale:10,
    oldPrice:null, rating:null, reviews:0, badge:"Bulk Available",
    colors:["Striped — confirm color on WhatsApp"], sizes:["S","M","L","XL","XXL"],
    desc:"Men's polo shirt. Stock: 1,272 pieces. Five colours available; contact us to confirm shades. Brand as supplied: Lacoste.",
    image:"assets/img/striped-polo-clean.jpg", imageEdited:true, aiModel:"assets/img/striped-polo-model.jpg", aiViews:[{label:"Front · original photo",src:"assets/img/striped-polo-original.jpg"},{label:"Side · AI illustration",src:"assets/img/polo-ai-side.jpg"},{label:"Back · AI illustration",src:"assets/img/polo-ai-back.jpg"}], imageBg:"#f3eee8",
    frames:[], video:"", stock:1272, brandNote:"Lacoste"

  },
  /* ---- REAL PRODUCT ADDED (bulk stock from owner) ---- */
  {
    id:"polo-uspolo-bulk", group:"Apparel", category:"Polo Shirts",
    name:"Men's Polo T-Shirt", price:4.09, wholesale:2.18, minWholesale:10,
    oldPrice:null, rating:4.7, reviews:3010, badge:"Bulk Deal",
    colors:["Color 1","Color 2"], sizes:["S","M","L","XL","XXL"],
    desc:"Classic fitted men's polo t-shirt, premium cotton blend. Bulk stock 3010 pcs. 2 colours, sizes S–XXL. Single piece also available.",
    image:"assets/img/uspolo-model-f1.png", imageBg:"#eef0f4",
    frames:["assets/img/uspolo-model-f1.png","assets/img/uspolo-model-f2.png","assets/img/uspolo-model-f3.png"],
    video:"", stock:3010, brandNote:"US Polo", colorsImage:"assets/img/uspolo-colors.jpg"
  }
];
