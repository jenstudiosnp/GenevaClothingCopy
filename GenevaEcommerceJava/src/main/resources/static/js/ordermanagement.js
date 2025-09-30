      const host = window.location.hostname;

      const fallbackHost = 'localhost';
      const baseHost = host && host !== 'undefined' ? host : fallbackHost;

      class AdminOrderManager {
      	constructor() {
      		this.currentPage = 0;
      		this.totalPages = 0;
      		this.isActive = false;
      		this.isAscending = false;
      		this.isLoading = false;

      		this.init();
      	}

      	async init() {
      		// Check admin authority first
      		if (!(await this.checkAdminAuth())) {
      			window.location.href = '../index.html';
      			return;
      		}

      		this.setupEventListeners();
      		await this.loadOrders();
      	}

      	async checkAdminAuth() {
      		try {
      			const token = localStorage.getItem('access_token');
      			if (!token) {
      				return false;
      			}

      			const response = await fetch(`http://${baseHost}:8080/api/v1/admin`, {
      				method: 'GET',
      				headers: {
      					'Authorization': `Bearer ${token}`,
      					'Content-Type': 'application/json'
      				}
      			});

      			return response.status === 200;
      		} catch (error) {
      			console.error('Auth check failed:', error);
      			return false;
      		}
      	}

      	setupEventListeners() {
      		// Filter change listeners
      		document.querySelectorAll('input[name="orderFilter"]').forEach(radio => {
      			radio.addEventListener('change', () => {
      				this.isActive = radio.value === 'active';
      				this.currentPage = 0;
      				this.loadOrders();
      			});
      		});

      		// Sort checkbox listener
      		document.getElementById('sortAsc').addEventListener('change', (e) => {
      			this.isAscending = e.target.checked;
      			this.currentPage = 0;
      			this.loadOrders();
      		});

      		// Refresh button
      		document.getElementById('refreshOrders').addEventListener('click', () => {
      			this.loadOrders();
      		});
      	}

      	async loadOrders() {
      		if (this.isLoading) return;

      		this.isLoading = true;
      		this.showLoading();
      		this.hideError();

      		try {
      			const token = localStorage.getItem('access_token');
      			const url = new URL(`http://${baseHost}:8080/api/v1/admin/orders/history`);
      			url.searchParams.append('page', this.currentPage);
      			url.searchParams.append('asc', this.isAscending);
      			if (this.isActive) {
      				url.searchParams.append('active', 'true');
      			}

      			const response = await fetch(url, {
      				method: 'GET',
      				headers: {
      					'Authorization': `Bearer ${token}`,
      					'Content-Type': 'application/json'
      				}
      			});

      			if (response.status === 404) {
      				this.showError('No orders found');
      				this.renderEmptyState();
      				return;
      			}

      			if (!response.ok) {
      				throw new Error(`HTTP error! status: ${response.status}`);
      			}

      			const data = await response.json();
      			this.renderOrders(data);
      			this.updateStats(data);

      		} catch (error) {
      			console.error('Error loading orders:', error);
      			this.showError('Failed to load orders. Please try again.');
      		} finally {
      			this.hideLoading();
      			this.isLoading = false;
      		}
      	}

      	renderOrders(data) {
      		const container = document.getElementById('ordersContent');

      		if (!data.content || data.content.length === 0) {
      			this.renderEmptyState();
      			return;
      		}

      		this.totalPages = data.totalPages;

      		const ordersHtml = data.content.map(order => this.createOrderCard(order)).join('');
      		container.innerHTML = ordersHtml;

      		this.renderPagination(data);
      		this.setupOrderClickHandlers();
      		this.animateOrderCards();
      	}

      	createOrderCard(order) {
      		const statusClass = this.getStatusClass(order);
      		const statusText = this.getStatusText(order);

      		return `
                    <div class="order-card" data-order-id="${order.orderId}">
                        <div class="row align-items-center">
                            <div class="col-md-2">
                                <h6 class="mb-1">Order #${order.orderId}</h6>
                                <small class="order-date">${order.orderDate}</small>
                            </div>
                            <div class="col-md-3">
                                <div class="order-amount">
                                    ${order.remainingPrice.toFixed(2)}
                                </div>
                                <small class="text-muted">Remaining Amount</small>
                            </div>
                            <div class="col-md-3">
                                <span class="order-status ${statusClass}">
                                    <i class="fas ${order.isActive ? 'fa-clock' : 'fa-check-circle'} me-2"></i>
                                    ${statusText}
                                </span>
                            </div>
                            <div class="col-md-2">
                                <span class="order-status ${order.processed ? 'status-processed' : 'status-pending'}">
                                    <i class="fas ${order.processed ? 'fa-box' : 'fa-hourglass-half'} me-2"></i>
                                    ${order.processed ? 'Packed' : 'Pending'}
                                </span>
                            </div>
                            <div class="col-md-2 text-end">
                                <div class="order-arrow">
                                    <i class="fas fa-chevron-right"></i>
                                </div>
                            </div>
                        </div>
                        <div class="order-card-overlay"></div>
                    </div>
                `;
      	}

      	getStatusClass(order) {
      		return order.active ? 'status-active' : 'status-delivered';
      	}

      	getStatusText(order) {
      		return order.active ? 'In Progress' : 'Delivered';
      	}

      	renderEmptyState() {
      		const container = document.getElementById('ordersContent');
      		container.innerHTML = `
                    <div class="empty-state">
                        <i class="fas fa-inbox"></i>
                        <h4>No Orders Found</h4>
                        <p>No orders match your current filter criteria.</p>
                        <button type="button" class="btn btn-primary" onclick="orderManager.loadOrders()">
                            <i class="fas fa-refresh me-2"></i>Refresh
                        </button>
                    </div>
                `;
      		document.getElementById('paginationContainer').style.display = 'none';
      	}

      	renderPagination(data) {
      		if (data.totalPages <= 1) {
      			document.getElementById('paginationContainer').style.display = 'none';
      			return;
      		}

      		document.getElementById('paginationContainer').style.display = 'block';
      		const paginationList = document.getElementById('paginationList');

      		let paginationHtml = '';

      		// Previous button
      		paginationHtml += `
                    <li class="page-item ${data.first ? 'disabled' : ''}">
                        <a class="page-link" href="#" data-page="${data.number - 1}">
                            <i class="fas fa-chevron-left"></i>
                        </a>
                    </li>
                `;

      		// Page numbers
      		const startPage = Math.max(0, data.number - 2);
      		const endPage = Math.min(data.totalPages - 1, data.number + 2);

      		for (let i = startPage; i <= endPage; i++) {
      			paginationHtml += `
                        <li class="page-item ${i === data.number ? 'active' : ''}">
                            <a class="page-link" href="#" data-page="${i}">${i + 1}</a>
                        </li>
                    `;
      		}

      		// Next button
      		paginationHtml += `
                    <li class="page-item ${data.last ? 'disabled' : ''}">
                        <a class="page-link" href="#" data-page="${data.number + 1}">
                            <i class="fas fa-chevron-right"></i>
                        </a>
                    </li>
                `;

      		paginationList.innerHTML = paginationHtml;

      		// Add click handlers
      		paginationList.querySelectorAll('.page-link').forEach(link => {
      			link.addEventListener('click', (e) => {
      				e.preventDefault();
      				if (link.parentElement.classList.contains('disabled')) return;

      				const page = parseInt(link.dataset.page);
      				if (page !== this.currentPage && page >= 0 && page < data.totalPages) {
      					this.currentPage = page;
      					this.loadOrders();
      				}
      			});
      		});
      	}

      	animateOrderCards() {
      		const cards = document.querySelectorAll('.order-card');
      		cards.forEach((card, index) => {
      			card.style.opacity = '0';
      			card.style.transform = 'translateY(20px)';
      			card.style.animation = `fadeInUp 0.6s ease forwards ${index * 0.1}s`;
      		});
      	}

      	setupOrderClickHandlers() {
      		document.querySelectorAll('.order-card').forEach(card => {
      			card.addEventListener('click', () => {
      				const orderId = card.dataset.orderId;
      				window.location.href = `adminorderview.html?id=${orderId}`;
      			});
      		});
      	}

      	updateStats(data) {
      		document.getElementById('totalOrders').textContent = data.totalElements || 0;

      		// Calculate active orders from all orders in current data
      		const activeCount = data.content.filter(order => order.active).length;

      		// If we're viewing active orders only, show total elements, otherwise show calculated active count
      		if (this.isActive) {
      			document.getElementById('activeOrders').textContent = data.totalElements;
      		} else {
      			// For accurate count, we need to make a separate API call or show current page active count
      			document.getElementById('activeOrders').textContent = activeCount;
      		}
      	}

      	showLoading() {
      		document.getElementById('loadingSpinner').style.display = 'block';
      		document.getElementById('ordersContent').style.display = 'none';
      		document.getElementById('paginationContainer').style.display = 'none';
      	}

      	hideLoading() {
      		document.getElementById('loadingSpinner').style.display = 'none';
      		document.getElementById('ordersContent').style.display = 'block';
      	}

      	showError(message) {
      		document.getElementById('errorText').textContent = message;
      		document.getElementById('errorMessage').style.display = 'block';
      	}

      	hideError() {
      		document.getElementById('errorMessage').style.display = 'none';
      	}
      }

      function logout() {
      	localStorage.removeItem("access_token");
      	window.location.href = "/index.html";
      }
      // Initialize when DOM is loaded
      document.addEventListener('DOMContentLoaded', () => {
      	window.orderManager = new AdminOrderManager();
      });