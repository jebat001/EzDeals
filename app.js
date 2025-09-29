// Modern EzDeal Platform Application
class EzDealApp {
    constructor() {
        this.currentRole = 'customer';
        this.currentSection = 'dashboard';
        this.selectedPaymentMethod = null;
        
        // Application Data from provided JSON
        this.userData = {
            customer: {
                user_id: "EZU-001234",
                full_name: "Ahmad Rahman",
                email: "ahmad@example.my",
                role: "customer",
                ezwallet_balance: 2450.00,
                total_transactions: 12,
                trust_score: 96.5,
                phone: "+60123456789",
                ic_number: "850123-10-5678",
                verified: true
            },
            staff: {
                user_id: "EZS-001001",
                full_name: "Sarah Admin",
                email: "admin@ezdeal.my",
                role: "staff",
                access_level: "full"
            }
        };

        this.transactionData = [
            {
                transaction_id: "EZT-2025-09-29-001234",
                title: "iPhone 15 Pro Max",
                amount: 5299.00,
                status: "active",
                role: "buyer",
                other_party: "Siti Aminah",
                created_date: "2025-09-29",
                escrow_status: "payment_held",
                wallet_impact: -5299.00,
                description: "256GB Space Black, brand new condition"
            },
            {
                transaction_id: "EZT-2025-09-27-001235",
                title: "Web Design Services",
                amount: 1800.00,
                status: "completed",
                role: "seller",
                other_party: "Raj Kumar",
                created_date: "2025-09-27",
                escrow_status: "payment_released",
                wallet_impact: +1800.00,
                description: "Complete e-commerce website development"
            },
            {
                transaction_id: "EZT-2025-09-25-001236",
                title: "MacBook Air M2",
                amount: 4999.00,
                status: "delivered",
                role: "buyer",
                other_party: "Chen Wei",
                created_date: "2025-09-25",
                escrow_status: "awaiting_confirmation",
                wallet_impact: -4999.00,
                description: "13-inch, 512GB SSD, excellent condition"
            }
        ];

        this.walletHistory = [
            {
                id: "EZW-001234",
                type: "escrow_release",
                amount: +1800.00,
                description: "Payment received from Web Design Services",
                date: "2025-09-28 15:30:00",
                status: "completed",
                transaction_id: "EZT-2025-09-27-001235"
            },
            {
                id: "EZW-001235",
                type: "escrow_hold",
                amount: -5299.00,
                description: "Payment held for iPhone 15 Pro Max purchase",
                date: "2025-09-29 10:15:00",
                status: "holding",
                transaction_id: "EZT-2025-09-29-001234"
            },
            {
                id: "EZW-001236",
                type: "top_up",
                amount: +2000.00,
                description: "Wallet top-up via FPX",
                date: "2025-09-28 09:00:00",
                status: "completed",
                gateway_ref: "FPX20250928090012"
            }
        ];

        this.paymentMethods = [
            {id: "fpx", name: "FPX Online Banking", description: "Direct bank transfer", fee: "1.0%", instant: true},
            {id: "tng", name: "Touch 'n Go eWallet", description: "Digital wallet payment", fee: "1.5%", instant: true},
            {id: "grabpay", name: "GrabPay", description: "Pay with Grab wallet", fee: "1.8%", instant: true},
            {id: "card", name: "Credit/Debit Card", description: "Visa, MasterCard accepted", fee: "2.5%", instant: true},
            {id: "bank", name: "Bank Transfer", description: "Manual bank transfer", fee: "0.5%", instant: false}
        ];

        this.staffData = {
            totalUsers: 15247,
            totalTransactions: 45892,
            totalWalletBalance: 2450000.00,
            systemRevenue: 125000.00,
            customerPnC: [
                {
                    user_id: "EZU-001234",
                    full_name: "Ahmad Rahman",
                    email: "ahmad@example.my",
                    phone: "+60123456789",
                    ic_number: "850123-10-5678",
                    wallet_balance: 2450.00,
                    total_profit: 1200.00,
                    total_spent: 15500.00,
                    risk_score: 15,
                    bank_account: "Maybank ***4567",
                    address: "Kuala Lumpur, Malaysia",
                    ip_history: ["203.106.84.123", "118.200.230.45"],
                    device_info: "Chrome 118, Windows 11"
                },
                {
                    user_id: "EZU-001235",
                    full_name: "Siti Aminah",
                    email: "siti@example.my",
                    phone: "+60198765432",
                    ic_number: "900456-05-1234",
                    wallet_balance: 3200.00,
                    total_profit: 2800.00,
                    total_spent: 8900.00,
                    risk_score: 8,
                    bank_account: "CIMB ***8901",
                    address: "Petaling Jaya, Selangor",
                    ip_history: ["118.200.230.46", "203.106.84.124"],
                    device_info: "Safari 16, iOS 16"
                }
            ]
        };

        this.init();
    }

    init() {
        this.setupEventListeners();
        this.switchRole('customer');
        this.loadDashboard();
        this.renderPaymentMethods();
        console.log('EzDeal Modern Platform initialized');
    }

    setupEventListeners() {
        // Navigation links
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const section = link.getAttribute('data-section');
                this.navigateTo(section);
            });
        });

        // Modal backdrop clicks
        document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
            backdrop.addEventListener('click', (e) => {
                const modal = e.target.closest('.modal');
                if (modal) {
                    this.hideModal(modal.id);
                }
            });
        });

        // Escape key to close modals
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                const openModal = document.querySelector('.modal:not(.hidden)');
                if (openModal) {
                    this.hideModal(openModal.id);
                }
            }
        });
    }

    // Role Management
    switchRole(role) {
        this.currentRole = role;
        
        // Update role buttons
        document.querySelectorAll('.role-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.getElementById(role + 'Role').classList.add('active');

        // Update user info
        const userData = this.userData[role];
        document.getElementById('userName').textContent = userData.full_name;
        document.getElementById('userId').textContent = userData.user_id;

        // Show/hide role-specific elements
        this.updateRoleVisibility();
        
        // Update dashboard based on role
        this.loadDashboard();
        
        this.showToast(`Switched to ${role} view`, 'info');
    }

    updateRoleVisibility() {
        const customerElements = document.querySelectorAll('.customer-only');
        const staffElements = document.querySelectorAll('.staff-only');

        if (this.currentRole === 'customer') {
            customerElements.forEach(el => el.classList.remove('hidden'));
            staffElements.forEach(el => el.classList.add('hidden'));
        } else {
            customerElements.forEach(el => el.classList.add('hidden'));
            staffElements.forEach(el => el.classList.remove('hidden'));
        }
    }

    // Navigation
    navigateTo(section) {
        // Update navigation
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });
        
        const targetLink = document.querySelector(`[data-section="${section}"]`);
        if (targetLink) {
            targetLink.classList.add('active');
        }

        // Update sections
        document.querySelectorAll('.section').forEach(sec => {
            sec.classList.remove('active');
        });
        
        const targetSection = document.getElementById(section);
        if (targetSection) {
            targetSection.classList.add('active');
        }

        this.currentSection = section;

        // Load section-specific content
        switch (section) {
            case 'dashboard':
                this.loadDashboard();
                break;
            case 'wallet':
                this.loadWallet();
                break;
            case 'transactions':
                this.loadTransactions();
                break;
            case 'deals':
                this.loadDeals();
                break;
            case 'customers':
                this.loadCustomers();
                break;
            case 'reports':
                this.loadReports();
                break;
        }
    }

    // Dashboard
    loadDashboard() {
        if (this.currentRole === 'customer') {
            this.updateCustomerStats();
        } else {
            this.updateStaffStats();
        }
        this.renderRecentActivity();
    }

    updateCustomerStats() {
        const userData = this.userData.customer;
        const balanceEl = document.getElementById('walletBalance');
        if (balanceEl) {
            balanceEl.textContent = `RM ${userData.ezwallet_balance.toLocaleString('en-MY', {minimumFractionDigits: 2})}`;
        }
        
        const activeDeals = this.transactionData.filter(t => t.status === 'active' || t.status === 'delivered').length;
        const completedDeals = this.transactionData.filter(t => t.status === 'completed').length;
        
        const activeEl = document.getElementById('activeDeals');
        const completedEl = document.getElementById('completedDeals');
        const trustEl = document.getElementById('trustScore');
        
        if (activeEl) activeEl.textContent = activeDeals;
        if (completedEl) completedEl.textContent = completedDeals;
        if (trustEl) trustEl.textContent = `${userData.trust_score}%`;
    }

    updateStaffStats() {
        const data = this.staffData;
        const balanceEl = document.getElementById('walletBalance');
        const activeEl = document.getElementById('activeDeals');
        const completedEl = document.getElementById('completedDeals');
        const trustEl = document.getElementById('trustScore');
        
        if (balanceEl) balanceEl.textContent = `RM ${(data.totalWalletBalance / 1000).toFixed(0)}K`;
        if (activeEl) activeEl.textContent = Math.floor(data.totalTransactions * 0.1);
        if (completedEl) completedEl.textContent = Math.floor(data.totalTransactions * 0.9);
        if (trustEl) trustEl.textContent = `${data.totalUsers}`;
        
        // Update labels for staff view
        const activeLabel = document.querySelector('#activeDeals')?.parentElement?.querySelector('h3');
        const completedLabel = document.querySelector('#completedDeals')?.parentElement?.querySelector('h3');
        const trustLabel = document.querySelector('#trustScore')?.parentElement?.querySelector('h3');
        
        if (activeLabel) activeLabel.textContent = 'Active Deals';
        if (completedLabel) completedLabel.textContent = 'Total Transactions';
        if (trustLabel) trustLabel.textContent = 'System Users';
    }

    renderRecentActivity() {
        const container = document.getElementById('recentActivity');
        if (!container) return;

        const activities = this.walletHistory.slice(0, 5).reverse().map(item => {
            const isPositive = item.amount > 0;
            const iconType = this.getActivityIcon(item.type);
            
            return `
                <div class="activity-item">
                    <div class="item-icon ${iconType}">
                        <i class="fas ${this.getActivityIconClass(item.type)}"></i>
                    </div>
                    <div class="item-content">
                        <div class="item-title">${item.description}</div>
                        <div class="item-subtitle">${this.formatDate(item.date)}</div>
                    </div>
                    <div class="item-amount ${isPositive ? 'positive' : 'negative'}">
                        ${isPositive ? '+' : ''}RM ${Math.abs(item.amount).toLocaleString('en-MY', {minimumFractionDigits: 2})}
                    </div>
                </div>
            `;
        }).join('');

        container.innerHTML = activities;
    }

    // Wallet Functions
    loadWallet() {
        const balanceEl = document.getElementById('mainWalletBalance');
        if (balanceEl) {
            balanceEl.textContent = `RM ${this.userData.customer.ezwallet_balance.toLocaleString('en-MY', {minimumFractionDigits: 2})}`;
        }
        this.renderWalletHistory();
    }

    renderWalletHistory() {
        const container = document.getElementById('walletHistory');
        if (!container) return;

        const history = this.walletHistory.map(item => {
            const isPositive = item.amount > 0;
            const iconType = this.getActivityIcon(item.type);
            
            return `
                <div class="history-item">
                    <div class="item-icon ${iconType}">
                        <i class="fas ${this.getActivityIconClass(item.type)}"></i>
                    </div>
                    <div class="item-content">
                        <div class="item-title">${item.description}</div>
                        <div class="item-subtitle">${this.formatDate(item.date)} • ${item.id}</div>
                    </div>
                    <div class="item-amount ${isPositive ? 'positive' : 'negative'}">
                        ${isPositive ? '+' : ''}RM ${Math.abs(item.amount).toLocaleString('en-MY', {minimumFractionDigits: 2})}
                    </div>
                </div>
            `;
        }).join('');

        container.innerHTML = history;
    }

    renderPaymentMethods() {
        const container = document.getElementById('paymentMethods');
        if (!container) return;

        const methods = this.paymentMethods.map(method => `
            <div class="payment-method">
                <div class="payment-icon">
                    <i class="fas ${this.getPaymentIcon(method.id)}"></i>
                </div>
                <div class="payment-info">
                    <div class="payment-name">${method.name}</div>
                    <div class="payment-details">${method.description}</div>
                </div>
                <div class="payment-fee">${method.fee}</div>
            </div>
        `).join('');

        container.innerHTML = methods;
    }

    // Transactions
    loadTransactions() {
        const container = document.getElementById('transactionList');
        if (!container) return;

        const transactions = this.transactionData.map(tx => {
            const isPositive = tx.wallet_impact > 0;
            const statusClass = tx.status.replace('_', '-');
            
            return `
                <div class="transaction-item" onclick="app.showTransactionDetails('${tx.transaction_id}')">
                    <div class="item-icon ${tx.role}">
                        <i class="fas ${tx.role === 'buyer' ? 'fa-shopping-cart' : 'fa-dollar-sign'}"></i>
                    </div>
                    <div class="item-content">
                        <div class="item-title">${tx.title}</div>
                        <div class="item-subtitle">${tx.other_party} • ${this.formatDate(tx.created_date)}</div>
                        <span class="status status-${statusClass}">${this.formatStatus(tx.status)}</span>
                    </div>
                    <div class="item-amount ${isPositive ? 'positive' : 'negative'}">
                        RM ${tx.amount.toLocaleString('en-MY', {minimumFractionDigits: 2})}
                    </div>
                </div>
            `;
        }).join('');

        container.innerHTML = transactions;
    }

    // Customer Deals
    loadDeals() {
        const container = document.getElementById('customerDeals');
        if (!container) return;

        const activeDeals = this.transactionData.filter(tx => tx.status !== 'completed');
        
        if (activeDeals.length === 0) {
            container.innerHTML = `
                <div class="empty-state" style="text-align: center; padding: 3rem;">
                    <i class="fas fa-handshake" style="font-size: 3rem; color: var(--text-muted); margin-bottom: 1rem;"></i>
                    <p style="color: var(--text-muted);">No active deals. Create your first secure transaction!</p>
                </div>
            `;
            return;
        }

        const deals = activeDeals.map(deal => `
            <div class="transaction-item">
                <div class="item-icon ${deal.role}">
                    <i class="fas ${deal.role === 'buyer' ? 'fa-shopping-cart' : 'fa-dollar-sign'}"></i>
                </div>
                <div class="item-content">
                    <div class="item-title">${deal.title}</div>
                    <div class="item-subtitle">
                        ${deal.role === 'buyer' ? 'Buying from' : 'Selling to'} ${deal.other_party}
                    </div>
                    <span class="status status-${deal.status}">${this.formatStatus(deal.status)}</span>
                </div>
                <div class="item-amount">
                    RM ${deal.amount.toLocaleString('en-MY', {minimumFractionDigits: 2})}
                </div>
            </div>
        `).join('');

        container.innerHTML = deals;
    }

    // Staff Functions
    loadCustomers() {
        if (this.currentRole !== 'staff') return;
        
        const container = document.getElementById('customerList');
        if (!container) return;

        const customers = this.staffData.customerPnC.map(customer => `
            <div class="customer-item" onclick="app.showCustomerDetails('${customer.user_id}')">
                <div class="customer-info">
                    <div class="customer-header">
                        <h4>${customer.full_name}</h4>
                        <span class="customer-id">${customer.user_id}</span>
                    </div>
                    <div class="customer-details">
                        <p><strong>Email:</strong> ${customer.email}</p>
                        <p><strong>Phone:</strong> ${customer.phone}</p>
                        <p><strong>IC:</strong> ${customer.ic_number}</p>
                        <p><strong>Address:</strong> ${customer.address}</p>
                    </div>
                    <div class="customer-financial">
                        <div class="financial-item">
                            <span>Wallet Balance:</span>
                            <strong>RM ${customer.wallet_balance.toLocaleString('en-MY', {minimumFractionDigits: 2})}</strong>
                        </div>
                        <div class="financial-item">
                            <span>Total Profit:</span>
                            <strong class="text-green">RM ${customer.total_profit.toLocaleString('en-MY', {minimumFractionDigits: 2})}</strong>
                        </div>
                        <div class="financial-item">
                            <span>Risk Score:</span>
                            <strong class="${customer.risk_score < 20 ? 'text-green' : customer.risk_score < 50 ? 'text-yellow' : 'text-red'}">${customer.risk_score}/100</strong>
                        </div>
                    </div>
                    <div class="customer-technical">
                        <p><strong>Bank:</strong> ${customer.bank_account}</p>
                        <p><strong>Device:</strong> ${customer.device_info}</p>
                        <p><strong>Last IP:</strong> ${customer.ip_history[0]}</p>
                    </div>
                </div>
            </div>
        `).join('');

        const customerListHTML = `
            <style>
                .customer-item {
                    background: rgba(255, 255, 255, 0.05);
                    border: 1px solid rgba(255, 255, 255, 0.1);
                    border-radius: var(--radius-lg);
                    padding: var(--space-6);
                    margin-bottom: var(--space-4);
                    cursor: pointer;
                    transition: var(--transition-fast);
                }
                .customer-item:hover {
                    background: rgba(255, 255, 255, 0.1);
                    transform: translateY(-2px);
                }
                .customer-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: var(--space-4);
                }
                .customer-id {
                    font-family: 'Courier New', monospace;
                    background: var(--primary-gradient);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    font-weight: 600;
                }
                .customer-details, .customer-financial, .customer-technical {
                    margin-bottom: var(--space-4);
                }
                .customer-details p, .customer-technical p {
                    margin: var(--space-1) 0;
                    font-size: 0.875rem;
                }
                .financial-item {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin: var(--space-2) 0;
                }
                .text-green { color: var(--accent-green); }
                .text-yellow { color: var(--accent-gold); }
                .text-red { color: var(--accent-red); }
            </style>
            ${customers}
        `;

        container.innerHTML = customerListHTML;
    }

    loadReports() {
        // Reports are displayed in the HTML template
        console.log('Staff reports loaded');
    }

    // Modal Functions
    showTopUpModal() {
        this.renderTopUpPaymentMethods();
        this.showModal('topUpModal');
    }

    showSendMoneyModal() {
        this.showModal('sendMoneyModal');
    }

    showCreateDealModal() {
        // Reset selected payment method
        this.selectedPaymentMethod = null;
        
        // Show the modal
        this.showModal('createDealModal');
        
        // Clear any previous form data
        const form = document.getElementById('createDealModal');
        if (form) {
            const inputs = form.querySelectorAll('input, textarea');
            inputs.forEach(input => input.value = '');
        }
    }

    showModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
        }
    }

    hideModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.add('hidden');
            document.body.style.overflow = '';
        }
    }

    renderTopUpPaymentMethods() {
        const container = document.getElementById('topupPaymentMethods');
        if (!container) return;

        const methods = this.paymentMethods.map(method => `
            <div class="payment-option" data-method="${method.id}" onclick="app.selectPaymentMethod('${method.id}')">
                <div class="payment-icon">
                    <i class="fas ${this.getPaymentIcon(method.id)}"></i>
                </div>
                <div class="payment-info">
                    <div class="payment-name">${method.name}</div>
                    <div class="payment-details">${method.description}</div>
                </div>
                <div class="payment-fee">${method.fee}</div>
            </div>
        `).join('');

        container.innerHTML = methods;
    }

    selectPaymentMethod(methodId) {
        document.querySelectorAll('.payment-option').forEach(option => {
            option.classList.remove('selected');
        });
        const selectedOption = document.querySelector(`[data-method="${methodId}"]`);
        if (selectedOption) {
            selectedOption.classList.add('selected');
        }
        this.selectedPaymentMethod = methodId;
    }

    // Transaction Processing
    processTopUp() {
        const amountInput = document.getElementById('topupAmount');
        const amount = amountInput ? parseFloat(amountInput.value) : 0;
        
        if (!amount || amount < 10) {
            this.showToast('Minimum top-up amount is RM 10', 'error');
            return;
        }

        if (!this.selectedPaymentMethod) {
            this.showToast('Please select a payment method', 'error');
            return;
        }

        this.showLoading('Processing top-up...');
        
        setTimeout(() => {
            // Simulate successful top-up
            this.userData.customer.ezwallet_balance += amount;
            
            // Add to history
            this.walletHistory.unshift({
                id: `EZW-${Date.now()}`,
                type: "top_up",
                amount: amount,
                description: `Wallet top-up via ${this.getPaymentMethodName(this.selectedPaymentMethod)}`,
                date: new Date().toISOString(),
                status: "completed"
            });

            this.hideLoading();
            this.hideModal('topUpModal');
            this.showToast(`Successfully topped up RM ${amount.toLocaleString('en-MY', {minimumFractionDigits: 2})}`, 'success');
            
            // Reset form
            if (amountInput) amountInput.value = '';
            this.selectedPaymentMethod = null;
            
            // Update displays
            this.loadWallet();
            this.loadDashboard();
        }, 2000);
    }

    processSendMoney() {
        const recipientInput = document.getElementById('recipientEmail');
        const amountInput = document.getElementById('sendAmount');
        const messageInput = document.getElementById('sendMessage');
        
        const recipient = recipientInput ? recipientInput.value : '';
        const amount = amountInput ? parseFloat(amountInput.value) : 0;
        const message = messageInput ? messageInput.value : '';

        if (!recipient) {
            this.showToast('Please enter recipient email or phone', 'error');
            return;
        }

        if (!amount || amount < 1) {
            this.showToast('Minimum transfer amount is RM 1', 'error');
            return;
        }

        if (amount > this.userData.customer.ezwallet_balance) {
            this.showToast('Insufficient wallet balance', 'error');
            return;
        }

        this.showLoading('Sending money...');
        
        setTimeout(() => {
            // Simulate successful transfer
            this.userData.customer.ezwallet_balance -= amount;
            
            // Add to history
            this.walletHistory.unshift({
                id: `EZW-${Date.now()}`,
                type: "transfer",
                amount: -amount,
                description: `Money sent to ${recipient}${message ? ` - ${message}` : ''}`,
                date: new Date().toISOString(),
                status: "completed"
            });

            this.hideLoading();
            this.hideModal('sendMoneyModal');
            this.showToast(`Successfully sent RM ${amount.toLocaleString('en-MY', {minimumFractionDigits: 2})} to ${recipient}`, 'success');
            
            // Reset form
            if (recipientInput) recipientInput.value = '';
            if (amountInput) amountInput.value = '';
            if (messageInput) messageInput.value = '';
            
            // Update displays
            this.loadWallet();
            this.loadDashboard();
        }, 2000);
    }

    processCreateDeal() {
        const titleInput = document.getElementById('dealTitle');
        const amountInput = document.getElementById('dealAmount');
        const buyerEmailInput = document.getElementById('buyerEmail');
        const descriptionInput = document.getElementById('dealDescription');
        
        const title = titleInput ? titleInput.value : '';
        const amount = amountInput ? parseFloat(amountInput.value) : 0;
        const buyerEmail = buyerEmailInput ? buyerEmailInput.value : '';
        const description = descriptionInput ? descriptionInput.value : '';

        if (!title || !amount || !buyerEmail || !description) {
            this.showToast('Please fill in all required fields', 'error');
            return;
        }

        if (amount < 1) {
            this.showToast('Minimum deal amount is RM 1', 'error');
            return;
        }

        this.showLoading('Creating secure deal...');
        
        setTimeout(() => {
            const transactionId = `EZT-${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}-${String(new Date().getDate()).padStart(2, '0')}-${Math.floor(Math.random() * 900000) + 100000}`;
            
            // Add new transaction
            this.transactionData.unshift({
                transaction_id: transactionId,
                title: title,
                amount: amount,
                status: "active",
                role: "seller",
                other_party: buyerEmail,
                created_date: new Date().toISOString().split('T')[0],
                escrow_status: "awaiting_payment",
                wallet_impact: 0,
                description: description
            });

            this.hideLoading();
            this.hideModal('createDealModal');
            this.showToast(`Deal created successfully! ID: ${transactionId}`, 'success');
            
            // Reset form
            if (titleInput) titleInput.value = '';
            if (amountInput) amountInput.value = '';
            if (buyerEmailInput) buyerEmailInput.value = '';
            if (descriptionInput) descriptionInput.value = '';
            
            // Navigate to deals if in customer mode, otherwise stay on current section
            if (this.currentRole === 'customer') {
                this.navigateTo('deals');
            } else {
                // For staff, refresh the current section
                this.loadDashboard();
            }
        }, 2000);
    }

    // Utility Functions
    getActivityIcon(type) {
        const icons = {
            'escrow_release': 'sell',
            'escrow_hold': 'buy',
            'top_up': 'topup',
            'transfer': 'transfer'
        };
        return icons[type] || 'transfer';
    }

    getActivityIconClass(type) {
        const icons = {
            'escrow_release': 'fa-arrow-down',
            'escrow_hold': 'fa-lock',
            'top_up': 'fa-plus',
            'transfer': 'fa-paper-plane'
        };
        return icons[type] || 'fa-exchange-alt';
    }

    getPaymentIcon(id) {
        const icons = {
            'fpx': 'fa-university',
            'tng': 'fa-mobile-alt',
            'grabpay': 'fa-car',
            'card': 'fa-credit-card',
            'bank': 'fa-building'
        };
        return icons[id] || 'fa-credit-card';
    }

    getPaymentMethodName(id) {
        const method = this.paymentMethods.find(m => m.id === id);
        return method ? method.name : 'Unknown';
    }

    formatStatus(status) {
        const statusMap = {
            'active': 'Active',
            'completed': 'Completed',
            'delivered': 'Delivered',
            'awaiting_confirmation': 'Awaiting Confirmation'
        };
        return statusMap[status] || status;
    }

    formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-MY', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    }

    // Additional Features
    sendMoney() {
        this.showSendMoneyModal();
    }

    showQRCode() {
        this.showToast('QR Pay feature coming soon!', 'info');
    }

    showWithdrawModal() {
        this.showToast('Withdraw feature coming soon!', 'info');
    }

    showTransactionDetails(transactionId) {
        const transaction = this.transactionData.find(t => t.transaction_id === transactionId);
        if (transaction) {
            this.showToast(`Transaction: ${transaction.title} - ${transaction.status}`, 'info');
        }
    }

    showCustomerDetails(userId) {
        const customer = this.staffData.customerPnC.find(c => c.user_id === userId);
        if (customer) {
            this.showToast(`Customer: ${customer.full_name} - Wallet: RM ${customer.wallet_balance}`, 'info');
        }
    }

    searchCustomers() {
        const searchInput = document.getElementById('customerSearch');
        const query = searchInput ? searchInput.value.toLowerCase() : '';
        if (query) {
            this.showToast(`Searching for: ${query}`, 'info');
        }
    }

    // Loading and Toast Functions
    showLoading(message = 'Processing...') {
        const spinner = document.getElementById('loadingSpinner');
        if (!spinner) return;
        
        const text = spinner.querySelector('p');
        if (text) text.textContent = message;
        spinner.classList.remove('hidden');
    }

    hideLoading() {
        const spinner = document.getElementById('loadingSpinner');
        if (spinner) {
            spinner.classList.add('hidden');
        }
    }

    showToast(message, type = 'info') {
        const container = document.getElementById('toastContainer');
        if (!container) return;

        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        
        const icon = this.getToastIcon(type);
        toast.innerHTML = `
            <i class="fas fa-${icon}"></i>
            <span>${message}</span>
        `;

        container.appendChild(toast);

        // Auto remove after 5 seconds
        setTimeout(() => {
            if (toast.parentNode) {
                toast.style.animation = 'slideInRight 0.3s ease-out reverse';
                setTimeout(() => {
                    if (toast.parentNode) {
                        toast.parentNode.removeChild(toast);
                    }
                }, 300);
            }
        }, 5000);
    }

    getToastIcon(type) {
        const icons = {
            success: 'check-circle',
            error: 'exclamation-circle',
            warning: 'exclamation-triangle',
            info: 'info-circle'
        };
        return icons[type] || 'info-circle';
    }

    logout() {
        if (confirm('Are you sure you want to logout?')) {
            this.showLoading('Logging out...');
            setTimeout(() => {
                this.hideLoading();
                this.showToast('Logged out successfully', 'success');
            }, 1000);
        }
    }
}

// Initialize the application
let app;
document.addEventListener('DOMContentLoaded', () => {
    app = new EzDealApp();
    window.app = app; // Make it globally accessible
    console.log('EzDeal Modern Platform ready!');
});