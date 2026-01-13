let cart = JSON.parse(localStorage.getItem('swan-cart-inr')) || [];

// Toggle Cart Modal
function toggleCart() {
    const modal = document.getElementById('cart-modal');
    modal.classList.toggle('show');
}

// Add to Cart Function
function addToCart(event) {
    event.preventDefault();
    event.stopPropagation(); // Prevent opening the product modal
    const button = event.target;
    const card = button.closest('.product-card');

    const image = card.querySelector('img').src;
    const name = card.querySelector('h3').innerText;
    const priceText = card.querySelector('p').innerText;
    // Remove ₹ and comma, then parse
    const price = parseFloat(priceText.replace('₹', '').replace(/,/g, ''));

    const existingItem = cart.find(item => item.name === name);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            image: image,
            quantity: 1
        });
    }

    updateCartUI();
    showToast();
}

// Update Cart UI
function updateCartUI() {
    // Save to Local Storage (New Key)
    localStorage.setItem('swan-cart-inr', JSON.stringify(cart));

    const cartItemsContainer = document.getElementById('cart-items');
    const cartCount = document.getElementById('cart-count');
    const cartTotalAmount = document.getElementById('cart-total-amount');

    cartItemsContainer.innerHTML = '';
    let total = 0;
    let count = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;
        count += item.quantity;

        const itemElement = document.createElement('div');
        itemElement.classList.add('cart-item');
        itemElement.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <div class="item-details">
                <h4>${item.name}</h4>
                <p>₹${item.price.toLocaleString('en-IN')}</p>
                <div class="quantity-controls">
                    <button onclick="updateQuantity('${item.name}', -1)">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="updateQuantity('${item.name}', 1)">+</button>
                </div>
            </div>
            <div class="item-total">
                ₹${(item.price * item.quantity).toLocaleString('en-IN')}
            </div>
        `;
        cartItemsContainer.appendChild(itemElement);
    });

    cartCount.innerText = count;
    cartTotalAmount.innerText = total.toLocaleString('en-IN');
}

// Update Quantity
function updateQuantity(name, change) {
    const itemIndex = cart.findIndex(item => item.name === name);
    if (itemIndex > -1) {
        cart[itemIndex].quantity += change;
        if (cart[itemIndex].quantity <= 0) {
            cart.splice(itemIndex, 1);
        }
        updateCartUI();
    }
}

// Show Toast
function showToast() {
    const toast = document.getElementById('toast');
    toast.className = "show";
    setTimeout(function () { toast.className = toast.className.replace("show", ""); }, 3000);
}


// Product Catalog Data
const productsData = {
    women: [
        { name: "Stylish Jacket", price: 1399, img: "https://images.pexels.com/photos/1682699/pexels-photo-1682699.jpeg?auto=compress&cs=tinysrgb&w=600" },
        { name: "Turtleneck", price: 4999, img: "https://images.pexels.com/photos/264726/pexels-photo-264726.jpeg?auto=compress&cs=tinysrgb&w=600" },
        { name: "Lyocell Denim Shirt", price: 3999, img: "https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=600" },
        { name: "Sleeveless Shirt", price: 1999, img: "https://media.istockphoto.com/id/1147528199/photo/portrait-of-beautiful-attractive-young-trendy-girl.jpg?s=612x612&w=0&k=20&c=ne5AprNuqxz3VeduImpumAYxbYW8Y-XZePmqh0n_bgU=" },
        { name: "Kimono Dress", price: 1999, img: "https://images.pexels.com/photos/27582026/pexels-photo-27582026/free-photo-of-beautiful-brunette-woman-in-red-dress.jpeg?auto=compress&cs=tinysrgb&w=600" },
        { name: "Babydoll Dress", price: 1499, img: "https://images.pexels.com/photos/27577112/pexels-photo-27577112.jpeg?auto=compress&cs=tinysrgb&w=600" },
        { name: "Shirtdress", price: 1999, img: "https://images.pexels.com/photos/27519296/pexels-photo-27519296/free-photo-of-woman-wearing-a-red-dress.jpeg?auto=compress&cs=tinysrgb&w=600" },
        { name: "Summer Floral Maxi", price: 2499, img: "https://images.pexels.com/photos/965990/pexels-photo-965990.jpeg?auto=compress&cs=tinysrgb&w=600" },
        { name: "Elegant Evening Gown", price: 5999, img: "https://images.pexels.com/photos/291759/pexels-photo-291759.jpeg?auto=compress&cs=tinysrgb&w=600" },
        { name: "Casual White Tee", price: 899, img: "https://images.pexels.com/photos/428338/pexels-photo-428338.jpeg?auto=compress&cs=tinysrgb&w=600" },
        { name: "Black Leather Jacket", price: 3499, img: "https://images.pexels.com/photos/3671083/pexels-photo-3671083.jpeg?auto=compress&cs=tinysrgb&w=600" },
        { name: "Polka Dot Midi", price: 1799, img: "https://images.pexels.com/photos/1055691/pexels-photo-1055691.jpeg?auto=compress&cs=tinysrgb&w=600" }
    ],
    men: [
        { name: "Solid Casual Blazer", price: 999, img: "https://images.pexels.com/photos/837140/pexels-photo-837140.jpeg?auto=compress&cs=tinysrgb&w=600" },
        { name: "Classic Men's Outfit", price: 1499, img: "https://images.pexels.com/photos/298863/pexels-photo-298863.jpeg?auto=compress&cs=tinysrgb&w=600" },
        { name: "Full Sleeves Formal Shirt", price: 1999, img: "https://images.pexels.com/photos/432059/pexels-photo-432059.jpeg?auto=compress&cs=tinysrgb&w=600" },
        { name: "Solid Formal Blazer", price: 1999, img: "https://images.pexels.com/photos/3755706/pexels-photo-3755706.jpeg?auto=compress&cs=tinysrgb&w=600" },
        { name: "Stylish Jacket", price: 999, img: "https://images.pexels.com/photos/1545348/pexels-photo-1545348.jpeg?auto=compress&cs=tinysrgb&w=600" },
        { name: "Muscle Cut Bodysuit", price: 1499, img: "https://images.pexels.com/photos/3755706/pexels-photo-3755706.jpeg?auto=compress&cs=tinysrgb&w=600" },
        { name: "Co-Ord Swim Shorts", price: 1999, img: "https://media.istockphoto.com/id/1444885438/photo/indian-mens-latest-fashion-dress-hung-on-hangers-in-a-retail-store-in-the-market-traditional.jpg?s=612x612&w=0&k=20&c=lm-NHaKnYtPpqD5jqQepzb_LwvRmUZNJ_JXRFwDR3iE=" },
        { name: "Single Breasted Blazer", price: 1999, img: "https://images.pexels.com/photos/5424909/pexels-photo-5424909.jpeg?auto=compress&cs=tinysrgb&w=600" },
        { name: "Denim Jacket", price: 2999, img: "https://images.pexels.com/photos/1124468/pexels-photo-1124468.jpeg?auto=compress&cs=tinysrgb&w=600" },
        { name: "Slim Fit Chinos", price: 1299, img: "https://images.pexels.com/photos/934070/pexels-photo-934070.jpeg?auto=compress&cs=tinysrgb&w=600" },
        { name: "Casual Hoodie", price: 1499, img: "https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=600" },
        { name: "V-Neck Sweater", price: 1599, img: "https://images.pexels.com/photos/697509/pexels-photo-697509.jpeg?auto=compress&cs=tinysrgb&w=600" }
    ],
    accessories: [
        { name: "Antic-gold Sandals", price: 999, img: "https://images.pexels.com/photos/949590/pexels-photo-949590.jpeg?auto=compress&cs=tinysrgb&w=600" },
        { name: "Ophelia Necklace", price: 1499, img: "https://media.istockphoto.com/id/160043079/photo/diamond-necklace.jpg?s=612x612&w=0&k=20&c=YJ26GMX3eTrt1PQyorWNrpPGb_uYyC4AdAyZE1DR5kE=" },
        { name: "Twilight Quartz Necklace", price: 1999, img: "https://media.istockphoto.com/id/1372149793/photo/close-up-shot-of-a-happy-beautiful-woman-putting-on-the-silver-necklace.jpg?s=612x612&w=0&k=20&c=TDy3mqkkARliY8xh8YAXqFLhqKLqaeLv2rE0PiX67fk=" },
        { name: "Golden Cascade Necklace", price: 1999, img: "https://media.istockphoto.com/id/843000588/photo/magnificent-lady-in-a-perfect-make-up-is-shows-jewelry-set.jpg?s=612x612&w=0&k=20&c=Z93HXyeSBgk40VH4siqptaOLxaiSX5kzho7tysVsxcw=" },
        { name: "Minimalist Layered Necklace", price: 999, img: "https://media.istockphoto.com/id/881852426/photo/fashion-model-red-stone-jewelry-woman-retro-makeup-and-red-gemstones-ring.jpg?s=612x612&w=0&k=20&c=w5k-K-gzDUyqxmZ-JqPokhM-msHzXzulbM4hy9Kb0jk=" },
        { name: "Disc Pendant Necklace", price: 1499, img: "https://media.istockphoto.com/id/532274088/photo/detal-of-woman-wearing-a-luxury-pendant.jpg?s=612x612&w=0&k=20&c=6ealUh-X-17xa2nCjFerTpIerdfvBJ63uJ7WF45kBIo=" },
        { name: "Multi-Strand Gold Necklace", price: 1999, img: "https://media.istockphoto.com/id/493695350/photo/portrait-of-beautiful-fashion-bride-girl-with-sensual-red-lips.jpg?s=612x612&w=0&k=20&c=sjgbFtu--uUZG5XTigxwTd_xiJC9CSEN26ciGWTAzok=" },
        { name: "Love in Layers Necklace", price: 1999, img: "https://media.istockphoto.com/id/1130140848/photo/beautiful-woman-showing-off-her-jewelery-in-fashion-concept-wearing-accessories-and-jewelry.jpg?s=612x612&w=0&k=20&c=d5HuTrOsiUXMPMPtzrK7jO2MCMcKGbSFwUxBenC4ekY=" },
        { name: "Leather Handbag", price: 4999, img: "https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=600" },
        { name: "Classic Sunglasses", price: 999, img: "https://images.pexels.com/photos/46710/pexels-photo-46710.jpeg?auto=compress&cs=tinysrgb&w=600" },
        { name: "Boho Chic Earrings", price: 599, img: "https://images.pexels.com/photos/1413420/pexels-photo-1413420.jpeg?auto=compress&cs=tinysrgb&w=600" },
        { name: "Silk Scarf", price: 899, img: "https://m.media-amazon.com/images/I/61I15ntVBSL._SX679_.jpg" }
    ],
    watches: [
        { name: "Titan Men's Analog", price: 999, img: "https://images.pexels.com/photos/3829441/pexels-photo-3829441.jpeg?auto=compress&cs=tinysrgb&w=600" },
        { name: "Men Fossil Outlet", price: 1499, img: "https://images.pexels.com/photos/1338587/pexels-photo-1338587.jpeg?auto=compress&cs=tinysrgb&w=600" },
        { name: "Titan Men's Automatic", price: 2999, img: "https://images.pexels.com/photos/16093250/pexels-photo-16093250/free-photo-of-close-up-of-watch.jpeg?auto=compress&cs=tinysrgb&w=600&lazy=load" },
        { name: "Invicta Pro Diver", price: 1999, img: "https://images.pexels.com/photos/5895645/pexels-photo-5895645.jpeg?auto=compress&cs=tinysrgb&w=600&lazy=load" },
        { name: "Fastrack Men's", price: 999, img: "https://images.pexels.com/photos/1467188/pexels-photo-1467188.jpeg?auto=compress&cs=tinysrgb&w=600" },
        { name: "Omega Master", price: 1499, img: "https://images.pexels.com/photos/2277611/pexels-photo-2277611.jpeg?auto=compress&cs=tinysrgb&w=600" },
        { name: "Rolex Submariner", price: 1129, img: "https://images.pexels.com/photos/13002023/pexels-photo-13002023.jpeg?auto=compress&cs=tinysrgb&w=600&lazy=load" },
        { name: "Patek Philippe", price: 1000, img: "https://images.pexels.com/photos/5895628/pexels-photo-5895628.jpeg?auto=compress&cs=tinysrgb&w=600&lazy=load" },
        { name: "Citizen Eco-Drive", price: 2500, img: "https://images.pexels.com/photos/280250/pexels-photo-280250.jpeg?auto=compress&cs=tinysrgb&w=600" },
        { name: "Seiko 5 Sport", price: 3200, img: "https://images.pexels.com/photos/2113994/pexels-photo-2113994.jpeg?auto=compress&cs=tinysrgb&w=600" },
        { name: "Casio G-Shock", price: 1800, img: "https://images.pexels.com/photos/277390/pexels-photo-277390.jpeg?auto=compress&cs=tinysrgb&w=600" },
        { name: "Timex Weekender", price: 1200, img: "https://images.pexels.com/photos/9979929/pexels-photo-9979929.jpeg?auto=compress&cs=tinysrgb&w=600" }
    ],
    girls: [
        { name: "Floral Print Skirt Top", price: 1599, img: "https://assets.ajio.com/medias/sys_master/root/20240715/h55r/6694edfd6f60443f313781b8/-473Wx593H-466707685-white-MODEL4.jpg" },
        { name: "Girls Velvet Dress", price: 3299, img: "https://assets.ajio.com/medias/sys_master/root/20240527/grZy/665394fc05ac7d77bb7b52dd/ashikta-enterprise-green-fit-and-flare-girls-floral-print-fit-%26-flare-dress-with-hat.jpg" },
        { name: "Girls Striped Dress (Blue)", price: 9000, img: "https://assets.ajio.com/medias/sys_master/root/20240724/siet/66a081dd6f60443f319e24ed/-473Wx593H-700223481-blue-MODEL3.jpg" },
        { name: "Girls Striped Dress (Red)", price: 4500, img: "https://assets.ajio.com/medias/sys_master/root/20240103/dHUk/659589bdafa4cf41f5ff9acc/ashikta-enterprise-red-fit-and-flare-girls-floral-print-fit-%26-flare-dress.jpg" },
        { name: "Girls Flocked Skirt", price: 9999, img: "https://assets.ajio.com/medias/sys_master/root/20240316/SQnk/65f5c8c616fd2c6e6a62254a/thoillling-pink-fit-and-flare-floral-printed-fit-%26-flare-dress-with-hair-band.jpg" },
        { name: "Girls Trendy Shorts", price: 5999, img: "https://assets.ajio.com/medias/sys_master/root/20230518/y72O/646582f2d55b7d0c63c1c98e/tior-white-fit-and-flare-floral-print-fit-%26-flare-dress.jpg" },
        { name: "Girls Embroidered Dress", price: 8099, img: "https://assets.ajio.com/medias/sys_master/root/20240620/dPz5/66744f0a1d763220fadf8c5c/tior-green-fit-and-flare-girl-floral-print-fit-%26-flare-dress.jpg" },
        { name: "Girls Elegant Dress", price: 4599, img: "https://assets.ajio.com/medias/sys_master/root/20240311/TWEF/65eee06216fd2c6e6a4c62d4/tior-pink-fit-and-flare-floral-print-fit-%26-flare-dress.jpg" },
        { name: "Girls Party Dress", price: 2999, img: "https://images.pexels.com/photos/3662939/pexels-photo-3662939.jpeg?auto=compress&cs=tinysrgb&w=600" },
        { name: "Cute Hoodie", price: 1899, img: "https://images.pexels.com/photos/36029/aroni-arsa-children-little.jpg?auto=compress&cs=tinysrgb&w=600" },
        { name: "Summer Shorts", price: 999, img: "https://images.pexels.com/photos/4715344/pexels-photo-4715344.jpeg?auto=compress&cs=tinysrgb&w=600" },
        { name: "Cotton Pajamas", price: 1299, img: "https://image.hm.com/assets/hm/a4/09/a40973d41e73b39b9c5410eeed870befd724ccbd.jpg?imwidth=2160" }
    ],
    boys: [
        { name: "Graphic T-Shirt", price: 799, img: "https://images.pexels.com/photos/4100665/pexels-photo-4100665.jpeg?auto=compress&cs=tinysrgb&w=600" },
        { name: "Denim Jeans", price: 1299, img: "https://images.pexels.com/photos/52518/jeans-pants-blue-shop-52518.jpeg?auto=compress&cs=tinysrgb&w=600" },
        { name: "Cargo Shorts", price: 999, img: "https://image.hm.com/assets/hm/75/c6/75c6c60d4683c7b85796a488ebd16ff11d4c3f10.jpg?imwidth=2160" },
        { name: "Classic Polo", price: 1199, img: "https://image.hm.com/assets/hm/43/63/4363c785374cbd62938b1a36c33981408e37ab23.jpg?imwidth=2160" },
        { name: "Blue Hoodie", price: 1499, img: "https://images.pexels.com/photos/6347888/pexels-photo-6347888.jpeg?auto=compress&cs=tinysrgb&w=600" },
        { name: "Sportswear Set", price: 1999, img: "https://images.pexels.com/photos/3480353/pexels-photo-3480353.jpeg?auto=compress&cs=tinysrgb&w=600" },
        { name: "Formal Black Suit", price: 3499, img: "https://image.hm.com/assets/hm/d3/8b/d38ba2cb84fce821678ffccec9875a4637ccb6dd.jpg?imwidth=2160" },
        { name: "Casual Sneakers", price: 1599, img: "https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=600" },
        { name: "Baseball Cap", price: 599, img: "https://images.pexels.com/photos/1078975/pexels-photo-1078975.jpeg?auto=compress&cs=tinysrgb&w=600" },
        { name: "Winter Puffer Jacket", price: 2499, img: "https://uspoloassn.in/cdn/shop/files/1_040f7e54-0e5a-4fe3-b09a-c5a973a92839.jpg?" },
        { name: "Cotton Night Suit", price: 1199, img: "https://fancyfluff.com/cdn/shop/files/9_a7be0322-6dda-42ab-86a2-73d68f2d2c86.jpg?v=1743507429&width=1000" },
        { name: "Striped Shirt", price: 899, img: "https://image.hm.com/assets/hm/d5/79/d5794be339ebfc993933fe51c2351454380fde10.jpg?imwidth=2160" }
    ]
};

// Render Products Function
function renderProducts() {
    const categories = {
        women: 'women-grid',
        men: 'men-grid',
        accessories: 'accessories-grid',
        watches: 'watches-grid',
        girls: 'girls-grid',
        boys: 'boys-grid'
    };

    for (const [key, containerId] of Object.entries(categories)) {
        const container = document.getElementById(containerId);
        if (container) {
            container.innerHTML = productsData[key].map(product => `
                <div class="product-card" onclick="openProductModal(this)">
                    <img src="${product.img}" alt="${product.name}">
                    <h3>${product.name}</h3>
                    <p>₹${product.price.toLocaleString('en-IN')}</p>
                    <a href="#" class="btn">Buy Now</a>
                </div>
            `).join('');
        }
    }

    // Re-attach buy button listeners
    const buyButtons = document.querySelectorAll('.product-card .btn');
    buyButtons.forEach(button => {
        button.addEventListener('click', addToCart);
    });
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    // Initialize Theme
    const savedTheme = localStorage.getItem('swan-theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        const icon = document.querySelector('.theme-toggle i');
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    }

    // Render Dynamic Products
    renderProducts();

    // Initial Render
    updateCartUI();
});

// Hamburger Menu Toggle
function toggleMenu() {
    const navLinks = document.getElementById('nav-links');
    navLinks.classList.toggle('active');
}

// Theme Toggle
function toggleTheme() {
    document.body.classList.toggle('dark-mode');
    const icon = document.querySelector('.theme-toggle i');

    if (document.body.classList.contains('dark-mode')) {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
        localStorage.setItem('swan-theme', 'dark');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
        localStorage.setItem('swan-theme', 'light');
    }
}

// Product Detail Modal Logic
let currentProduct = {};

function openProductModal(card) {
    const modal = document.getElementById('product-modal');
    const modalImg = document.getElementById('modal-img');
    const modalTitle = document.getElementById('modal-title');
    const modalPrice = document.getElementById('modal-price');
    const modalDesc = document.getElementById('modal-desc');

    // Extract data from card
    const image = card.querySelector('img').src;
    const title = card.querySelector('h3').innerText;
    const price = card.querySelector('p').innerText;
    // const desc = card.getAttribute('data-desc') || "This is a premium quality product from Aito. Crafted with care.";

    // Update Modal Content
    modalImg.src = image;
    modalTitle.innerText = title;
    modalPrice.innerText = price;
    // modalDesc.innerText = desc; 

    // Store for add to cart
    currentProduct = {
        name: title,
        price: parseFloat(price.replace('₹', '').replace(/,/g, '')),
        image: image,
        quantity: 1
    };

    modal.style.display = 'block';
}

function closeProductModal() {
    document.getElementById('product-modal').style.display = 'none';
}

function addToCartFromModal() {
    const existingItem = cart.find(item => item.name === currentProduct.name);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push(currentProduct);
    }

    updateCartUI();
    showToast();
    closeProductModal();
}

// Close modal when clicking outside
window.onclick = function (event) {
    const modal = document.getElementById('product-modal');
    if (event.target == modal) {
        modal.style.display = "none";
    }
}
