// بيانات التطبيق
let transactions = [];
let customers = [];
let products = [];

// تحميل البيانات من التخزين المحلي
function loadData() {
    const savedTransactions = localStorage.getItem('jannat_transactions');
    const savedCustomers = localStorage.getItem('jannat_customers');
    const savedProducts = localStorage.getItem('jannat_products');
    
    if (savedTransactions) {
        transactions = JSON.parse(savedTransactions);
    }
    if (savedCustomers) {
        customers = JSON.parse(savedCustomers);
    }
    if (savedProducts) {
        products = JSON.parse(savedProducts);
    }
    
    updateStats();
    renderTransactions();
    renderCustomers();
    renderProducts();
    updateReports();
}

// حفظ البيانات في التخزين المحلي
function saveData() {
    localStorage.setItem('jannat_transactions', JSON.stringify(transactions));
    localStorage.setItem('jannat_customers', JSON.stringify(customers));
    localStorage.setItem('jannat_products', JSON.stringify(products));
}

// عرض الشاشة المحددة
function showScreen(screenName) {
    // إخفاء جميع الشاشات
    const screens = document.querySelectorAll('.screen');
    screens.forEach(screen => screen.classList.remove('active'));
    
    // عرض الشاشة المحددة
    const targetScreen = document.getElementById(screenName + '-screen');
    if (targetScreen) {
        targetScreen.classList.add('active');
    }
}

// عرض النافذة المنبثقة
function showModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
    }
}

// إخفاء النافذة المنبثقة
function hideModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
    }
}

// تحديث الإحصائيات في الشاشة الرئيسية
function updateStats() {
    document.getElementById('transactions-count').textContent = transactions.length;
    document.getElementById('customers-count').textContent = customers.length;
    document.getElementById('products-count').textContent = products.length;
}

// إضافة قيد محاسبي
function addTransaction(description, debit, credit) {
    const lastBalance = transactions.length > 0 ? transactions[transactions.length - 1].balance : 0;
    const newBalance = lastBalance + debit - credit;
    
    const transaction = {
        id: Date.now().toString(),
        date: new Date().toLocaleDateString('ar-SA'),
        description: description,
        debit: debit,
        credit: credit,
        balance: newBalance
    };
    
    transactions.push(transaction);
    saveData();
    updateStats();
    renderTransactions();
    updateReports();
}

// إضافة عميل
function addCustomer(name, phone, balance) {
    const customer = {
        id: Date.now().toString(),
        name: name,
        phone: phone,
        balance: balance
    };
    
    customers.push(customer);
    saveData();
    updateStats();
    renderCustomers();
    updateReports();
}

// إضافة منتج
function addProduct(name, price, quantity) {
    const product = {
        id: Date.now().toString(),
        name: name,
        price: price,
        quantity: quantity
    };
    
    products.push(product);
    saveData();
    updateStats();
    renderProducts();
    updateReports();
}

// عرض القيود المحاسبية
function renderTransactions() {
    const container = document.getElementById('transactions-list');
    
    if (transactions.length === 0) {
        container.innerHTML = '<p class="empty-message">لا توجد قيود محاسبية</p>';
        return;
    }
    
    container.innerHTML = transactions.map(transaction => `
        <div class="list-item transaction-item">
            <div class="item-title">${transaction.description}</div>
            <div class="item-subtitle">${transaction.date}</div>
            <div class="item-amounts">
                <span class="debit-amount">مدين: ${transaction.debit}</span>
                <span class="credit-amount">دائن: ${transaction.credit}</span>
                <span class="balance-amount">الرصيد: ${transaction.balance}</span>
            </div>
        </div>
    `).join('');
}

// عرض العملاء
function renderCustomers() {
    const container = document.getElementById('customers-list');
    
    if (customers.length === 0) {
        container.innerHTML = '<p class="empty-message">لا يوجد عملاء</p>';
        return;
    }
    
    container.innerHTML = customers.map(customer => `
        <div class="list-item customer-item">
            <div class="item-title">${customer.name}</div>
            <div class="item-subtitle">${customer.phone}</div>
            <div class="item-amounts">
                <span class="balance-amount">الرصيد: ${customer.balance}</span>
            </div>
        </div>
    `).join('');
}

// عرض المنتجات
function renderProducts() {
    const container = document.getElementById('products-list');
    
    if (products.length === 0) {
        container.innerHTML = '<p class="empty-message">لا توجد منتجات</p>';
        return;
    }
    
    container.innerHTML = products.map(product => `
        <div class="list-item product-item">
            <div class="item-title">${product.name}</div>
            <div class="item-subtitle">السعر: ${product.price}</div>
            <div class="item-amounts">
                <span class="balance-amount">الكمية: ${product.quantity}</span>
            </div>
        </div>
    `).join('');
}

// تحديث التقارير
function updateReports() {
    const totalDebit = transactions.reduce((sum, t) => sum + t.debit, 0);
    const totalCredit = transactions.reduce((sum, t) => sum + t.credit, 0);
    const totalBalance = totalDebit - totalCredit;
    const totalCustomersBalance = customers.reduce((sum, c) => sum + c.balance, 0);
    const totalProductsValue = products.reduce((sum, p) => sum + (p.price * p.quantity), 0);
    
    document.getElementById('total-debit').textContent = totalDebit.toFixed(2);
    document.getElementById('total-credit').textContent = totalCredit.toFixed(2);
    document.getElementById('total-balance').textContent = totalBalance.toFixed(2);
    document.getElementById('customers-report-count').textContent = customers.length;
    document.getElementById('customers-total-balance').textContent = totalCustomersBalance.toFixed(2);
    document.getElementById('products-report-count').textContent = products.length;
    document.getElementById('products-total-value').textContent = totalProductsValue.toFixed(2);
}

// معالج إرسال نموذج القيد المحاسبي
document.getElementById('transaction-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const description = document.getElementById('transaction-description').value;
    const debit = parseFloat(document.getElementById('transaction-debit').value) || 0;
    const credit = parseFloat(document.getElementById('transaction-credit').value) || 0;
    
    if (!description || (debit === 0 && credit === 0)) {
        alert('يرجى ملء جميع الحقول المطلوبة');
        return;
    }
    
    addTransaction(description, debit, credit);
    
    // إعادة تعيين النموذج
    this.reset();
    hideModal('transaction-modal');
    
    alert('تم إضافة القيد بنجاح');
});

// معالج إرسال نموذج العميل
document.getElementById('customer-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('customer-name').value;
    const phone = document.getElementById('customer-phone').value;
    const balance = parseFloat(document.getElementById('customer-balance').value) || 0;
    
    if (!name || !phone) {
        alert('يرجى ملء جميع الحقول المطلوبة');
        return;
    }
    
    addCustomer(name, phone, balance);
    
    // إعادة تعيين النموذج
    this.reset();
    hideModal('customer-modal');
    
    alert('تم إضافة العميل بنجاح');
});

// معالج إرسال نموذج المنتج
document.getElementById('product-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('product-name').value;
    const price = parseFloat(document.getElementById('product-price').value);
    const quantity = parseInt(document.getElementById('product-quantity').value);
    
    if (!name || !price || !quantity) {
        alert('يرجى ملء جميع الحقول المطلوبة');
        return;
    }
    
    addProduct(name, price, quantity);
    
    // إعادة تعيين النموذج
    this.reset();
    hideModal('product-modal');
    
    alert('تم إضافة المنتج بنجاح');
});

// إغلاق النوافذ المنبثقة عند النقر خارجها
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('modal')) {
        e.target.classList.remove('active');
    }
});

// منع إغلاق النافذة عند النقر على المحتوى
document.querySelectorAll('.modal-content').forEach(content => {
    content.addEventListener('click', function(e) {
        e.stopPropagation();
    });
});

// تسجيل Service Worker للـ PWA
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('sw.js')
            .then(function(registration) {
                console.log('ServiceWorker registration successful');
            })
            .catch(function(err) {
                console.log('ServiceWorker registration failed: ', err);
            });
    });
}

// تحميل البيانات عند بدء التطبيق
document.addEventListener('DOMContentLoaded', function() {
    loadData();
});

// إضافة بيانات تجريبية (اختياري)
function addSampleData() {
    if (transactions.length === 0) {
        addTransaction('مبيعات اليوم', 1000, 0);
        addTransaction('شراء مواد خام', 0, 500);
        addTransaction('دفع إيجار', 0, 300);
    }
    
    if (customers.length === 0) {
        addCustomer('أحمد محمد', '0501234567', 1500);
        addCustomer('فاطمة علي', '0509876543', 2000);
        addCustomer('محمد سالم', '0551234567', 800);
    }
    
    if (products.length === 0) {
        addProduct('منتج أ', 50, 100);
        addProduct('منتج ب', 75, 50);
        addProduct('منتج ج', 120, 25);
    }
}

// إضافة البيانات التجريبية عند أول تشغيل
setTimeout(() => {
    if (transactions.length === 0 && customers.length === 0 && products.length === 0) {
        addSampleData();
    }
}, 1000);

