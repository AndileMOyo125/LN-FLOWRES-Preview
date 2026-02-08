
// Age Gate Logic
document.addEventListener('DOMContentLoaded', () => {
    const ageGate = document.getElementById('age-gate');
    const yesBtn = document.getElementById('yes-btn');
    const noBtn = document.getElementById('no-btn');

    // Check if user has already confirmed age
    if (localStorage.getItem('ageConfirmed') === 'true') {
        ageGate.style.display = 'none';
        return;
    }

    // Show age gate
    ageGate.style.display = 'flex';

    // Handle Yes button
    yesBtn.addEventListener('click', () => {
        localStorage.setItem('ageConfirmed', 'true');
        ageGate.style.display = 'none';
    });

    // Handle No button
    noBtn.addEventListener('click', () => {
        alert('You must be 18 or older to access this site.');
        // Optionally, redirect or close the window
        // window.location.href = 'https://www.google.com';
    });
});

const WHATSAPP_NUMBER = "27714442844";

const PRICE_LIST = [
  { id: 'std-40', name: 'Standard: 40 Stems', price: 900, category: 'standard', img: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?q=80&w=800' },
  { id: 'std-70', name: 'Standard: 70 Stems', price: 1500, category: 'standard', img: 'https://images.unsplash.com/photo-1591880911020-d3493664490b?q=80&w=800' },
  { id: 'std-100', name: 'Standard: 100 Stems', price: 2000, category: 'standard', img: 'https://images.unsplash.com/photo-1522673607200-164883524c0b?q=80&w=800' },
  { id: 'mix-40', name: 'Mixed: 40 Stems', price: 1100, category: 'mixed', img: 'https://images.unsplash.com/photo-1561181286-d3fee7d55364?q=80&w=800' },
  { id: 'mix-100', name: 'Mixed: 100 Stems', price: 2200, category: 'mixed', img: 'https://images.unsplash.com/photo-1533907650686-70576141c030?q=80&w=800' },
  { id: 'gold-50', name: '50 Stems Gold Roses', price: 2000, category: 'rare', img: 'https://images.unsplash.com/photo-1523694553227-ec993a057573?q=80&w=800' },
  { id: 'balloon-std', name: 'Personalised Helium Balloon', price: 900, category: 'balloon', img: 'https://images.unsplash.com/photo-1533282960533-51328aa49826?q=80&w=800' },
  { id: 'alphabet', name: 'Alphabet on Bouquet', price: 300, category: 'special', isAddon: true },
  { id: 'wrap', name: 'Wrapping Paper Upgrade', price: 400, category: 'special', isAddon: true },
];

const GALLERY_IMAGES = [
  "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?q=80&w=800",
  "https://images.unsplash.com/photo-1591880911020-d3493664490b?q=80&w=800",
  "https://images.unsplash.com/photo-1522673607200-164883524c0b?q=80&w=800",
  "https://images.unsplash.com/photo-1561181286-d3fee7d55364?q=80&w=800",
  "https://images.unsplash.com/photo-1533907650686-70576141c030?q=80&w=800",
  "https://images.unsplash.com/photo-1464306311518-8773994467ec?q=80&w=800"
];

// --- App State ---
let cart = [];
let isCartOpen = false;

// --- Helper Functions ---
const formatPrice = (p) => `R ${p.toLocaleString()}`;
const generateOrderId = () => `LN-${Math.floor(Math.random() * 90000) + 10000}`;

function addToCart(productId, autoRedirect = false) {
    const product = PRICE_LIST.find(p => p.id === productId);
    if (!product) return;

    const existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    if (autoRedirect) {
        window.location.hash = '#/order';
    } else {
        isCartOpen = true;
    }
    render();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    render();
}

function toggleCart() {
    isCartOpen = !isCartOpen;
    render();
}

// --- Order Submission (WhatsApp) ---
function handleCheckout(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData.entries());
    const orderId = generateOrderId();

    if (cart.length === 0) {
        alert("Please add at least one item to your order list first!");
        window.location.hash = '#/';
        return;
    }

    const itemsText = cart.map(i => `- ${i.name} (x${i.quantity})`).join('\n');
    const total = cart.reduce((acc, curr) => acc + (curr.price * curr.quantity), 0);
    
    const disclaimer = "make your payment directly into our account , please use your order ID as the payment reference(which you will get on whatsapp after clicking your order). your order will not be shipped until the funds have cleared in our account";

    const message = `🌸 *New Order Inquiry - LN Flowers CPT* 🌸\n\n` +
        `*Order ID:* ${orderId}\n\n` +
        `*Order Details:*\n${itemsText}\n\n` +
        `*Total Total:* ${formatPrice(total)}\n\n` +
        `*Name:* ${data.senderName}\n` +
        `*Recipient:* ${data.receiverName}\n` +
        `*Delivery Date:* ${data.deliveryDate}\n` +
        `*Address:* ${data.address}\n` +
        `*Card Message:* ${data.cardMessage}\n\n` +
        `*Note:* ${disclaimer}`;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
}

// --- Dynamic View Rendering ---
function render() {
    const root = document.getElementById('root');
    if (!root) return;

    const hash = window.location.hash || '#/';
    const cartCount = cart.reduce((acc, curr) => acc + curr.quantity, 0);
    const total = cart.reduce((acc, curr) => acc + (curr.price * curr.quantity), 0);

    root.innerHTML = `
        <div class="min-h-screen flex flex-col overflow-x-hidden">
            <!-- Navigation -->
            <nav class="fixed top-0 w-full z-50 glass-nav border-b border-pink-100 h-20 flex items-center">
                <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex justify-between items-center">
                    <a href="#/" class="flex items-center gap-2 group">
                        <div class="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white transition-transform group-hover:rotate-12 shadow-lg">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 7.5a4.5 4.5 0 1 1 4.5 4.5M12 7.5A4.5 4.5 0 1 0 7.5 12M12 7.5V21m0-13.5A4.5 4.5 0 1 1 7.5 3M12 7.5A4.5 4.5 0 1 0 16.5 3"/><path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z"/></svg>
                        </div>
                        <span class="font-heading font-semibold text-lg tracking-[0.2em] uppercase">LN Flowers CPT</span>
                    </a>
                    <div class="flex items-center space-x-6 md:space-x-10">
                        <a href="#/" class="hidden md:block text-xs font-bold hover:text-primary transition-colors uppercase tracking-widest">Home</a>
                        <button id="cartBtn" class="relative p-2 text-slate-600 hover:text-primary transition-colors">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>
                            ${cartCount > 0 ? `<span class="absolute -top-1 -right-1 w-5 h-5 bg-primary text-white text-[10px] flex items-center justify-center rounded-full animate-pulse font-bold">${cartCount}</span>` : ''}
                        </button>
                        <a href="#/order" class="text-xs font-bold bg-primary text-white px-8 py-3 rounded-full hover:bg-primary-dark transition-all uppercase tracking-wider shadow-lg shadow-pink-100">Book Now</a>
                    </div>
                </div>
            </nav>

            <!-- Page Content -->
            <main class="flex-grow pt-20">
                ${hash === '#/' ? renderHome() : renderOrder(total)}
            </main>

            <!-- Footer -->
            <footer class="bg-zinc-950 text-white py-16 px-4">
                <div class="max-w-7xl mx-auto text-center">
                    <p class="font-heading tracking-[0.3em] uppercase mb-4">LN Flowers CPT</p>
                    <p class="text-zinc-500 text-[10px] uppercase tracking-widest leading-loose">Handcrafted Floral Artistry in Cape Town<br/>&copy; 2024 All Rights Reserved</p>
                </div>
            </footer>
        </div>

        <!-- Sidebar (Cart/Wishlist) -->
        <div id="cartOverlay" class="fixed inset-0 z-[60] transition-opacity duration-300 ${isCartOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}">
            <div class="absolute inset-0 bg-black/40 backdrop-blur-sm" id="closeOverlay"></div>
            <div class="absolute right-0 top-0 h-full w-full max-w-sm bg-white shadow-2xl flex flex-col cart-sidebar ${isCartOpen ? '' : 'cart-hidden'}">
                <div class="p-6 border-b flex justify-between items-center bg-pink-50/30">
                    <h2 class="font-heading font-semibold uppercase tracking-widest text-xs">Your Wishlist</h2>
                    <button id="closeCart" class="text-2xl hover:text-primary transition-colors">&times;</button>
                </div>
                <div class="flex-grow overflow-y-auto p-6 space-y-4">
                    ${cart.length === 0 ? '<p class="text-slate-400 text-center py-20 text-sm italic">Nothing selected yet.</p>' : cart.map(item => `
                        <div class="flex justify-between items-center bg-zinc-50 p-4 rounded-2xl border border-zinc-100">
                            <div>
                                <h4 class="font-semibold text-xs">${item.name}</h4>
                                <p class="text-[10px] text-slate-500 uppercase">${formatPrice(item.price)} x ${item.quantity}</p>
                            </div>
                            <button class="remove-item text-[10px] font-bold text-red-400 hover:text-red-600 uppercase" data-id="${item.id}">Remove</button>
                        </div>
                    `).join('')}
                </div>
                ${cart.length > 0 ? `
                    <div class="p-6 border-t bg-pink-50/20">
                        <div class="flex justify-between mb-4 font-bold uppercase tracking-widest text-xs">
                            <span>Subtotal:</span>
                            <span class="text-primary">${formatPrice(total)}</span>
                        </div>
                        <a href="#/order" class="w-full block bg-primary text-white py-4 rounded-xl text-center font-bold uppercase text-[10px] tracking-[0.2em] shadow-lg hover:bg-primary-dark transition-all">Proceed to Booking</a>
                    </div>
                ` : ''}
            </div>
        </div>
    `;

    // Re-attach all functional event listeners
    document.getElementById('cartBtn')?.addEventListener('click', toggleCart);
    document.getElementById('closeCart')?.addEventListener('click', toggleCart);
    document.getElementById('closeOverlay')?.addEventListener('click', toggleCart);
    
    document.querySelectorAll('.remove-item').forEach(btn => {
        btn.addEventListener('click', (e) => removeFromCart(e.target.dataset.id));
    });

    if (hash === '#/order') {
        const form = document.getElementById('orderForm');
        if (form) form.addEventListener('submit', handleCheckout);
    }
}

function renderHome() {
    return `
        <!-- Hero Section -->
        <section class="h-[75vh] relative flex items-center overflow-hidden bg-pink-50/50">
            <div class="absolute inset-0 z-0">
                <img src="https://images.unsplash.com/photo-1518895949257-7621c3c786d7?q=80&w=2000" class="w-full h-full object-cover opacity-50" alt="Bouquet of Red and White Roses" />
                <div class="absolute inset-0 bg-gradient-to-r from-background-light via-transparent to-transparent"></div>
            </div>
            <div class="relative z-10 max-w-7xl mx-auto px-4 w-full">
                <div class="max-w-2xl fade-in">
                    <span class="text-primary font-heading font-semibold uppercase tracking-[0.5em] mb-4 block">Bespoke Cape Town Florist</span>
                    <h1 class="font-display text-6xl md:text-8xl mb-8 leading-tight">Artistry in Every <span class="text-primary italic">Bloom</span></h1>
                    <p class="text-lg text-slate-600 mb-10 max-w-md">Bespoke flower bouquets and helium balloons delivered across Cape Town with love.</p>
                    <a href="#selection" class="bg-primary text-white px-10 py-5 rounded-full font-bold uppercase text-xs tracking-widest shadow-2xl hover:bg-primary-dark transition-all inline-block">Explore Menu</a>
                </div>
            </div>
        </section>

        <!-- Product Menu -->
        <section id="selection" class="py-24 px-4 bg-white slide-in-left">
            <div class="max-w-7xl mx-auto">
                <div class="text-center mb-16">
                    <h2 class="font-display text-4xl mb-4 uppercase tracking-widest">Our Selection</h2>
                    <div class="w-16 h-1 bg-primary mx-auto rounded-full mb-4"></div>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    ${PRICE_LIST.filter(p => !p.isAddon).map(p => `
                        <div class="group bg-zinc-50 rounded-[2.5rem] overflow-hidden border border-zinc-100 transition-all hover:shadow-2xl hover:-translate-y-2">
                            <div class="aspect-square overflow-hidden">
                                <img src="${p.img}" onerror="this.src='https://dummyimage.com/400x400/e5e7eb/6b7280&text=No+Image'" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="${p.name}"/>
                            </div>
                            <div class="p-8">
                                <span class="text-[9px] font-bold uppercase text-primary tracking-[0.3em] block mb-2">${p.category}</span>
                                <h3 class="font-heading font-semibold text-sm mb-2">${p.name}</h3>
                                <p class="text-primary font-bold text-lg mb-6">${formatPrice(p.price)}</p>
                                <button onclick="window.addToCart('${p.id}', false)" class="w-full bg-white border-2 border-primary text-primary py-3 rounded-full font-bold uppercase text-[10px] tracking-widest transition-all hover:bg-primary hover:text-white">Add to Order</button>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        </section>

        <!-- Gallery Section -->
        <section class="py-20 px-4 bg-background-light slide-in-right">
            <div class="max-w-7xl mx-auto text-center">
                <h2 class="font-heading text-xs font-bold uppercase tracking-[0.4em] mb-12 text-slate-400 text-center">Client Moments</h2>
                <div class="grid grid-cols-2 md:grid-cols-6 gap-3">
                    ${GALLERY_IMAGES.map(img => `
                        <div class="aspect-square rounded-2xl overflow-hidden shadow-md grayscale hover:grayscale-0 transition-all duration-700">
                            <img src="${img}" onerror="this.src='https://dummyimage.com/400x400/e5e7eb/6b7280&text=No+Image'" class="w-full h-full object-cover" />
                        </div>
                    `).join('')}
                </div>
            </div>
        </section>
    `;
}

function renderOrder(total) {
    return `
        <div class="max-w-6xl mx-auto px-4 py-16">
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-12">
                
                <!-- Summary Panel -->
                <div class="lg:col-span-5">
                    <div class="bg-white p-10 rounded-[2.5rem] shadow-xl border border-pink-50 sticky top-32">
                        <h2 class="font-heading font-semibold uppercase tracking-widest text-xs mb-8 text-primary">Order Summary</h2>
                        <div class="space-y-6 mb-8">
                            ${cart.length === 0 ? '<p class="text-slate-400 text-sm italic text-center py-10">Your selection is empty.</p>' : cart.map(item => `
                                <div class="flex justify-between items-center pb-4 border-b border-pink-50">
                                    <span class="text-xs font-medium">${item.name} x${item.quantity}</span>
                                    <span class="font-bold text-slate-700 text-xs">${formatPrice(item.price * item.quantity)}</span>
                                </div>
                            `).join('')}
                        </div>
                        <div class="flex justify-between text-xl font-display pt-4 border-t-2 border-pink-100 mb-10">
                            <span>Total Due:</span>
                            <span class="text-primary font-bold">${formatPrice(total)}</span>
                        </div>

                        <div class="bg-pink-50/50 p-6 rounded-2xl border border-pink-100">
                            <h4 class="text-primary font-bold uppercase text-[10px] tracking-widest mb-3">Payment Info</h4>
                            <p class="text-[11px] leading-relaxed text-slate-600 italic">
                                make your payment directly into our account , please use your order ID as the payment reference(which you will get on whatsapp after clicking your order). your order will not be shipped until the funds have cleared in our account
                            </p>
                        </div>
                    </div>
                </div>

                <!-- Form Panel -->
                <div class="lg:col-span-7 bg-white p-10 md:p-14 rounded-[2.5rem] shadow-2xl border border-zinc-50">
                    <h2 class="font-display text-4xl mb-12 tracking-tight">Booking Details</h2>
                    <form id="orderForm" class="space-y-8">
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div class="col-span-full">
                                <label class="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">My Full Name</label>
                                <input required name="senderName" class="w-full p-4 rounded-xl border border-zinc-100 bg-zinc-50 outline-none text-sm" placeholder="Your name" />
                            </div>
                            <div class="col-span-full">
                                <label class="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">Recipient Name</label>
                                <input required name="receiverName" class="w-full p-4 rounded-xl border border-zinc-100 bg-zinc-50 outline-none text-sm" placeholder="Who are we surprising?" />
                            </div>
                            <div>
                                <label class="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">Delivery Date</label>
                                <input required name="deliveryDate" type="date" class="w-full p-4 rounded-xl border border-zinc-100 bg-zinc-50 outline-none text-sm" />
                            </div>
                             <div class="col-span-full">
                                <label class="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">Delivery Address</label>
                                <textarea required name="address" rows="3" class="w-full p-4 rounded-xl border border-zinc-100 bg-zinc-50 outline-none text-sm" placeholder="Full address in Cape Town"></textarea>
                            </div>
                            <div class="col-span-full">
                                <label class="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">Card Message</label>
                                <textarea required name="cardMessage" rows="4" class="w-full p-4 rounded-xl border border-zinc-100 bg-zinc-50 outline-none text-sm" placeholder="Your sweet message for the recipient..."></textarea>
                            </div>
                        </div>
                        <button type="submit" class="w-full bg-primary text-white py-6 rounded-2xl font-heading font-semibold uppercase tracking-[0.2em] shadow-xl hover:bg-primary-dark transition-all transform hover:-translate-y-1">Place Order via WhatsApp</button>
                    </form>
                </div>
            </div>
        </div>
    `;
}

// Global scope attachment for onclick events in strings
window.addToCart = addToCart;
window.addEventListener('hashchange', render);

// Initial App Load
render();

// Scroll Animations
document.addEventListener('DOMContentLoaded', () => {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe elements with animation classes
    const animateElements = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right');
    animateElements.forEach(el => observer.observe(el));
});
