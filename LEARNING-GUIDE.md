# Amazings Grace provision shop: learning the code

This guide walks through the parts you can explain and change yourself.

## 1. How the browser loads the project

Open index.html. Inside its head, these lines connect the three files:

- The link tag with rel="stylesheet" and href="style.css" loads the design.
- The script tag for products.js loads the sample catalogue.
- The script tag for script.js loads the page behaviour.

The browser uses HTML for page structure, CSS for appearance, and JavaScript for actions.

Both scripts use defer, which lets the browser read the page before running JavaScript. The catalogue file is listed first because script.js reads the products it defines.

## 2. Where the products and prices live

Open products.js. STORE_PRODUCTS is an array, which is a list of product objects. Each object holds one product's details:

- id is a unique short name used by the basket.
- name is the product name visitors see.
- size is the pack size.
- category controls which filter displays it.
- brand is searchable.
- price is a number in Ghana cedis.
- art picks an illustration in script.js.
- tone sets the background colour for that illustration.

Try changing price: 94.90 to price: 96.00 for Precious Rice, save the file and refresh the page.

These are reference prices from Ghanaian online shops. They are examples for the project. Use the actual shop's price and check availability before using the website for business.

## 3. How the website finds and displays products

In script.js, visibleProducts() checks two things: the selected category and the search text. renderProducts() uses the matching products to create product cards in the productGrid element in index.html.

productIllustration() creates a small inline SVG drawing using each product's art value. This keeps the prototype self-contained and avoids external image downloads.

formatPrice() prepares a price for display. The same function is used on product cards and in the basket, so prices look consistent.

## 4. How the basket works

When someone presses Add to basket, addToBasket() increases the quantity for that product. updateBasket() redraws the basket count, line totals and estimated total.

The browser's localStorage remembers the basket on this device. This is a convenient project feature. It is not a shared online database, and the store owner cannot see another visitor's basket.

The checkout is clearly marked as a demo. It does not send an order or take a payment.

## 5. How to change the design

Open style.css. The colour names near the top are CSS variables, such as --forest and --paper. A CSS variable is a named value which can be reused in many rules.

For example, change --forest:#23412f to another colour and save. The page sections that use that variable will update together.

The @media rules near the end change the layout for smaller screens. They make the website fit a phone.

## 6. Add your own product

In products.js, copy one object and edit its id, name, size, category, brand and price. Give the new item an unused id. Choose one of the existing art values, such as rice, milo or tomato. Save and refresh.

## 7. Owner price editing and passkeys

The Owner access panel explains the security step. The current project does not authenticate an owner or save online price changes. In this first version, editing products.js changes the displayed sample catalogue.

A secure online price editor needs a server and database. The server checks the owner's passkey before it accepts a price change. The fingerprint, face scan or device PIN is handled by the visitor's device to unlock the passkey. The website should never receive or store a fingerprint.

This requires more than a passkey button in HTML. The browser requests a fresh challenge from the server. The server verifies the signed reply and grants an owner session only when the reply is valid. Price update requests are then checked again by the server.

Putting an owner password, PIN or passkey inside script.js would expose it to every visitor. Keep the current site as a front-end lesson until a back end is added.

## 8. Be ready to explain your work

Be prepared to explain:

1. How index.html links the CSS and JavaScript files.
2. Why each product is an object in products.js.
3. How visibleProducts() filters the list.
4. How the basket count and total are calculated.
5. Which work you wrote or changed yourself, and where you received assistance.

Make changes you understand. GitHub commits are useful for recording those steps, but the history does not independently verify who wrote the starting code.

## 9. Price source notes

Prices were viewed on 16 December 2026. Shops may change prices or stock.

- Precious Rice, 5 kg, GH₵94.90: [MaxMart Online product listing](https://www.maxmartonline.com/precious-rice-5kg-2).
- Gino Tomato Paste, 210 g, GH₵18.00: [BLOOM Ghana product listing](https://bloomghana.shop/products/tomato-paste).
- Frytol Sunflower Oil, 1 litre, GH₵42.90: [FarmersHausGh product listing](https://farmershausgh.com/product/frytol-sunflower-oil-1lt-2). The listing showed out of stock when checked.
- Nestlé Milo, 400 g tin, GH₵65.00: [Manjaro product listing](https://www.manjaro.store/product/milo-tin-400g).
- Indomie Onion Chicken noodles, 70 g, GH₵4.87: [GSG Convenience Goods & More product listing](https://goods.gsgbrands.com.gh/product/indomie-noodle-super-pack-onion-chicken-70g).
- OMO Hand Washing Multi Powder, 1 kg, GH₵68.00: [MaxMart Online laundry listing](https://www.maxmartonline.com/laundry-detergents?pagenumber=6).
- Maggi seasoning cubes, 24 pack, GH₵26.00: [BLOOM Ghana catalogue listing](https://bloomghana.shop/products/maggi-cubes).
- Gino Tomato Mix sachet, 1.1 kg, GH₵36.00: [MaxMart Online related product listing](https://www.maxmartonline.com/precious-rice-5kg-2).
