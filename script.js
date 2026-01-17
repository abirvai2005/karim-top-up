// ✅ ডাটাবেস সিমুলেশন (LocalStorage)
const db = {
    // ডিফল্ট ডাটা সেটআপ (যদি আগে না থাকে)
    init() {
        if (!localStorage.getItem('kt_users')) {
            localStorage.setItem('kt_users', JSON.stringify([]));
        }
        if (!localStorage.getItem('kt_games')) {
            const defaultGames = [
                { id: 1, name: "Free Fire UID", image: "https://via.placeholder.com/150/FF0000/FFFFFF?text=FF+UID", type: "uid" },
                { id: 2, name: "Free Fire Voucher", image: "https://via.placeholder.com/150/FFA500/FFFFFF?text=FF+Voucher", type: "voucher" },
                { id: 3, name: "PUBG Mobile", image: "https://via.placeholder.com/150/000000/FFFFFF?text=PUBG", type: "uid" }
            ];
            localStorage.setItem('kt_games', JSON.stringify(defaultGames));
        }
        if (!localStorage.getItem('kt_orders')) {
            localStorage.setItem('kt_orders', JSON.stringify([]));
        }
        if (!localStorage.getItem('kt_settings')) {
            localStorage.setItem('kt_settings', JSON.stringify({
                siteName: "Karim Top Up",
                marquee: "Karim Top Up এ স্বাগতম! সুলভ মূল্যে ডায়মন্ড কিনুন।",
                balance: 0
            }));
        }
        // ডিফল্ট অ্যাডমিন
        if (!localStorage.getItem('kt_admin')) {
            localStorage.setItem('kt_admin', JSON.stringify({ user: 'Karim2005', pass: 'Karim' }));
        }
    },

    getUsers: () => JSON.parse(localStorage.getItem('kt_users')),
    addUser: (user) => {
        const users = db.getUsers();
        users.push(user);
        localStorage.setItem('kt_users', JSON.stringify(users));
    },
    
    getGames: () => JSON.parse(localStorage.getItem('kt_games')),
    addGame: (game) => {
        const games = db.getGames();
        game.id = Date.now(); // ইউনিক আইডি
        games.push(game);
        localStorage.setItem('kt_games', JSON.stringify(games));
    },

    getOrders: () => JSON.parse(localStorage.getItem('kt_orders')),
    addOrder: (order) => {
        const orders = db.getOrders();
        orders.unshift(order); // নতুন অর্ডার সবার উপরে
        localStorage.setItem('kt_orders', JSON.stringify(orders));
    },

    getCurrentUser: () => JSON.parse(localStorage.getItem('kt_currentUser')),
    login: (user) => localStorage.setItem('kt_currentUser', JSON.stringify(user)),
    logout: () => localStorage.removeItem('kt_currentUser'),
    
    updateBalance: (amount) => {
        let user = db.getCurrentUser();
        if(user) {
            user.balance = (parseFloat(user.balance) + parseFloat(amount)).toFixed(2);
            db.login(user); // আপডেট সেশন
            // আপডেট মেইন ইউজার লিস্ট
            let users = db.getUsers();
            let idx = users.findIndex(u => u.email === user.email);
            if(idx !== -1) {
                users[idx].balance = user.balance;
                localStorage.setItem('kt_users', JSON.stringify(users));
            }
            return user.balance;
        }
    }
};

// অ্যাপ লোড হলে ডাটাবেস চেক করবে
db.init();

// ✅ কমন ফাংশন: হেডার লোড করা
function loadHeader() {
    const user = db.getCurrentUser();
    const settings = JSON.parse(localStorage.getItem('kt_settings'));
    
    const headerHTML = `
    <div class="bg-blue-600 text-white p-4 shadow-md sticky top-0 z-50 select-none">
        <div class="flex justify-between items-center">
            <a href="index.html" class="font-bold text-xl flex items-center gap-2">
                <i class="fa-solid fa-gamepad"></i> ${settings.siteName}
            </a>
            <div class="flex gap-4">
                ${user ? `
                <div class="bg-blue-800 px-3 py-1 rounded-full text-sm flex items-center gap-2">
                    <i class="fa-solid fa-wallet"></i> ৳ <span id="headerBalance">${user.balance}</span>
                </div>` : `
                <a href="login.html" class="bg-white text-blue-600 px-3 py-1 rounded-full text-sm font-bold">Login</a>
                `}
            </div>
        </div>
    </div>
    <div class="bg-yellow-400 text-black text-sm py-1 overflow-hidden whitespace-nowrap select-none">
        <marquee behavior="scroll" direction="left">${settings.marquee}</marquee>
    </div>`;
    
    document.getElementById('header-container').innerHTML = headerHTML;
}

// ✅ সিকিউরিটি স্ক্রিপ্ট (Right Click Disable)
document.addEventListener('contextmenu', event => event.preventDefault());
document.onkeydown = function(e) {
    if(e.keyCode == 123) return false;
    if(e.ctrlKey && e.shiftKey && e.keyCode == 'I'.charCodeAt(0)) return false;
    if(e.ctrlKey && e.shiftKey && e.keyCode == 'J'.charCodeAt(0)) return false;
    if(e.ctrlKey && e.keyCode == 'U'.charCodeAt(0)) return false;
}