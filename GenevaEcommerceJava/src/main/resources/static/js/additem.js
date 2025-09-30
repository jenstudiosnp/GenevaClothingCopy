const host = window.location.hostname;

const fallbackHost = 'localhost';
const baseHost = host && host !== 'undefined' ? host : fallbackHost;

function logout() {
	localStorage.removeItem("access_token");
	window.location.href = "/index.html";
}

const CONFIG = {
	API: {
		CHECK_ADMIN_URL: `http://${baseHost}:8080/api/v1/admin`,
		ADD_ITEM_URL: `http://${baseHost}:8080/api/v1/item/admin/upload`,
		TIMEOUT: 50000
	},
	ROUTES: {
		LOGIN: "../login.html",
		HOME: "../index.html",
		UNAUTHORIZED: "../index.html"
	},
	FILE: {
		MAX_SIZE: 25 * 1024 * 1024, // 25MB
		ALLOWED_TYPES: ['image/jpeg', 'image/png', 'image/gif', 'image/webp']
	}
};

class AdminPageState {
	constructor() {
		this.isLoading = false;
		this.isAuthenticated = false;
		this.isAdmin = false;
		this.currentAlert = null;
	}

	setLoading(loading) {
		this.isLoading = loading;
		this.updateLoadingOverlay();
	}

	setAuthenticated(authenticated) {
		this.isAuthenticated = authenticated;
	}

	setAdmin(isAdmin) {
		this.isAdmin = isAdmin;
	}

	setCurrentAlert(alert) {
		this.currentAlert = alert;
	}

	updateLoadingOverlay() {
		const overlay = document.getElementById('loadingOverlay');
		overlay.style.display = this.isLoading ? 'flex' : 'none';
	}
}

const Utils = {
	sanitizeInput(input) {
		return input ? input.trim() : '';
	},

	formatFileSize(bytes) {
		if (bytes === 0) return '0 Bytes';
		const k = 1024;
		const sizes = ['Bytes', 'KB', 'MB', 'GB'];
		const i = Math.floor(Math.log(bytes) / Math.log(k));
		return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
	},

	validateFile(file) {
		if (!file) return {
			valid: false,
			message: 'No file selected'
		};
		if (file.size > CONFIG.FILE.MAX_SIZE) {
			return {
				valid: false,
				message: `File size (${this.formatFileSize(file.size)}) exceeds maximum allowed size (25MB)`
			};
		}
		if (!CONFIG.FILE.ALLOWED_TYPES.includes(file.type)) {
			return {
				valid: false,
				message: 'Invalid file type. Please select a valid image file (JPEG, PNG, GIF, WebP)'
			};
		}
		return {
			valid: true
		};
	},

	showAlert(message, type = 'danger', duration = 5000) {
		this.clearAlert();
		const alertContainer = document.getElementById('alertContainer');
		const alertId = 'alert-' + Date.now();
		const alertHTML = `
                    <div id="${alertId}" class="alert alert-${type} alert-dismissible fade show" role="alert">
                        ${message}
                        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
                    </div>
                `;

		alertContainer.insertAdjacentHTML('beforeend', alertHTML);

		const alertElement = document.getElementById(alertId);
		adminPage.state.setCurrentAlert(alertElement);

		setTimeout(() => {
			if (alertElement && alertElement.parentNode) {
				const bsAlert = new bootstrap.Alert(alertElement);
				bsAlert.close();
				adminPage.state.setCurrentAlert(null);
			}
		}, duration);
	},
	clearAlert() {
		if (!adminPage) return;
		const currentAlert = adminPage.state.currentAlert;
		if (currentAlert && currentAlert.parentNode) {
			const bsAlert = new bootstrap.Alert(currentAlert);
			bsAlert.close();
			adminPage.state.setCurrentAlert(null);
		}
	},

	async fetchWithTimeout(url, options, timeout = CONFIG.API.TIMEOUT) {
		const controller = new AbortController();
		const timeoutId = setTimeout(() => controller.abort(), timeout);

		try {
			const response = await fetch(url, {
				...options,
				signal: controller.signal
			});
			clearTimeout(timeoutId);
			return response;
		} catch (error) {
			clearTimeout(timeoutId);
			if (error.name === 'AbortError') {
				throw new Error('Request timeout');
			}
			throw error;
		}
	}
};

class ApiService {
	constructor() {
		this.token = localStorage.getItem("access_token");
	}

	getHeaders() {
		return {
			"Authorization": `Bearer ${this.token}`,
			"Content-Type": "application/json"
		};
	}

	getFormDataHeaders() {
		return {
			"Authorization": `Bearer ${this.token}`
		};
	}

	async checkAdminRole() {
		if (!this.token) {
			return {
				isAdmin: false
			};
		}

		try {
			const response = await Utils.fetchWithTimeout(CONFIG.API.CHECK_ADMIN_URL, {
				method: "GET",
				headers: this.getHeaders()
			});

			if (response.status === 200) {
				return {
					isAdmin: true
				};
			}
			return {
				isAdmin: false
			};
		} catch (error) {
			console.error('Admin check error:', error);
			return {
				isAdmin: false,
				error: error.message
			};
		}
	}

	async addItem(itemData, file) {
		try {
			const formData = new FormData();
			formData.append('file', file);
			formData.append('itemData', JSON.stringify(itemData));

			const response = await Utils.fetchWithTimeout(CONFIG.API.ADD_ITEM_URL, {
				method: "POST",
				headers: this.getFormDataHeaders(),
				body: formData
			});

			if (response.ok) {
				const responseText = await response.text();
				return {
					success: true,
					message: responseText
				};
			} else {
				const errorMessage = await response.text();
				return {
					success: false,
					message: errorMessage
				};
			}
		} catch (error) {
			console.error('Add item error:', error);
			throw error;
		}
	}
}

class AdminPage {
	constructor() {
		this.state = new AdminPageState();
		this.apiService = new ApiService();
		this.form = document.getElementById('itemForm');
		this.selectedFile = null;

		this.initializeEventListeners();
		this.checkAccess();
	}

	async checkAccess() {
		try {
			const adminResult = await this.apiService.checkAdminRole();

			if (!adminResult.isAdmin) {
				this.showUnauthorizedAccess();
				return;
			}
			this.state.setAdmin(true);
			this.showMainContent();

		} catch (error) {
			console.error('Access check error:', error);
			Utils.showAlert('Error checking access permissions. Please try again.', 'danger');
			setTimeout(() => this.redirectToLogin(), 2000);
		}
	}

	redirectToLogin() {
		Utils.showAlert('Please log in to access this page.', 'warning');
		setTimeout(() => {
			window.location.href = CONFIG.ROUTES.LOGIN;
		}, 1500);
	}

	showUnauthorizedAccess() {
		document.getElementById('authCheckMessage').innerHTML = `
                    <div class="alert alert-danger">
                        <h4>Access Denied</h4>
                        <p>You don't have administrator privileges to access this page.</p>
                        <button class="btn btn-primary" onclick="window.location.href='${CONFIG.ROUTES.HOME}'">
                            Go to Home
                        </button>
                    </div>
                `;
		this.redirectToLogin();
	}

	showMainContent() {
		document.getElementById('authCheckMessage').style.display = 'none';
		document.getElementById('mainContent').style.display = 'block';
	}

	initializeEventListeners() {
		if (this.form) {
			this.form.addEventListener('submit', (e) => this.handleSubmit(e));
		}

		// File upload handling
		const fileInput = document.getElementById('imageFile');
		if (fileInput) {
			fileInput.addEventListener('change', (e) => this.handleFileSelect(e));
		}

		// Form validation
		document.querySelectorAll('input, textarea, select').forEach(field => {
			field.addEventListener('blur', () => this.validateField(field));
			field.addEventListener('input', () => this.clearFieldValidation(field));
		});

		// Drag and drop for file upload
		const fileLabel = document.querySelector('.file-upload-label');
		if (fileLabel) {
			fileLabel.addEventListener('dragover', (e) => {
				e.preventDefault();
				fileLabel.style.borderColor = '#667eea';
				fileLabel.style.backgroundColor = '#f0f2ff';
			});

			fileLabel.addEventListener('dragleave', (e) => {
				e.preventDefault();
				fileLabel.style.borderColor = '#dee2e6';
				fileLabel.style.backgroundColor = '#f8f9fa';
			});

			fileLabel.addEventListener('drop', (e) => {
				e.preventDefault();
				fileLabel.style.borderColor = '#dee2e6';
				fileLabel.style.backgroundColor = '#f8f9fa';

				const files = e.dataTransfer.files;
				if (files.length > 0) {
					fileInput.files = files;
					this.handleFileSelect({
						target: fileInput
					});
				}
			});
		}
	}

	handleFileSelect(e) {
		const file = e.target.files[0];
		const preview = document.getElementById('imagePreview');

		if (!file) {
			this.selectedFile = null;
			preview.style.display = 'none';
			return;
		}

		const validation = Utils.validateFile(file);
		if (!validation.valid) {
			Utils.showAlert(validation.message, 'warning');
			e.target.value = '';
			this.selectedFile = null;
			preview.style.display = 'none';
			return;
		}

		this.selectedFile = file;

		// Show preview
		const reader = new FileReader();
		reader.onload = (e) => {
			preview.src = e.target.result;
			preview.style.display = 'block';
		};
		reader.readAsDataURL(file);

		// Update file label
		const fileLabel = document.querySelector('.file-upload-text');
		fileLabel.innerHTML = `
                    <strong>${file.name}</strong><br>
                    ${Utils.formatFileSize(file.size)}
                `;
	}

	validateField(field) {
		const isValid = field.checkValidity();
		field.classList.toggle('is-invalid', !isValid);
		field.classList.toggle('is-valid', isValid);
		return isValid;
	}

	clearFieldValidation(field) {
		field.classList.remove('is-invalid', 'is-valid');
	}

	validateForm() {
		Utils.clearAlert();

		const inputs = this.form.querySelectorAll('input[required], textarea[required], select[required]');
		let isValid = true;

		inputs.forEach(input => {
			if (!this.validateField(input)) {
				isValid = false;
			}
		});

		if (!this.selectedFile) {
			Utils.showAlert('Please select an image file.', 'warning');
			isValid = false;
		}

		const price = parseFloat(document.getElementById('price').value);
		if (price < 0) {
			Utils.showAlert('Price cannot be negative.', 'warning');
			isValid = false;
		}

		const stock = parseInt(document.getElementById('stock').value);
		if (stock < 0) {
			Utils.showAlert('Stock quantity cannot be negative.', 'warning');
			isValid = false;
		}

		return isValid;
	}

	async handleSubmit(e) {
		e.preventDefault();

		if (this.state.isLoading) return;

		if (!this.validateForm()) {
			return;
		}

		try {
			this.state.setLoading(true);
			this.setFormLoading(true);

			// Create item data object to be sent as JSON string
			const itemData = {
				itemName: Utils.sanitizeInput(document.getElementById('itemName').value),
				description: Utils.sanitizeInput(document.getElementById('description').value),
				price: parseFloat(document.getElementById('price').value),
				collection: Utils.sanitizeInput(document.getElementById('collection').value),
				gender: document.getElementById('gender').value,
				stock: parseInt(document.getElementById('stock').value)
			};
			const result = await this.apiService.addItem(itemData, this.selectedFile);

			if (result.success) {
				Utils.showAlert(result.message || 'Item added successfully to inventory!', 'success');
				this.resetForm();
			} else {
				Utils.showAlert(result.message || 'Failed to add item', 'danger');
			}

		} catch (error) {
			console.error('Submit error:', error);
			Utils.showAlert(`An error occurred: ${error.message}`, 'danger');
		} finally {
			this.state.setLoading(false);
			this.setFormLoading(false);
		}
	}

	setFormLoading(loading) {
		const submitBtn = document.getElementById('submitBtn');
		const btnContent = submitBtn.querySelector('.btn-content');

		if (loading) {
			btnContent.innerHTML = '<div class="spinner"></div>Adding Item...';
			submitBtn.disabled = true;
		} else {
			btnContent.textContent = 'Add Item to Inventory';
			submitBtn.disabled = false;
		}
		const inputs = this.form.querySelectorAll('input, textarea, select');
		inputs.forEach(input => {
			input.disabled = loading;
		});
	}

	resetForm() {
		this.form.reset();
		this.selectedFile = null;

		const preview = document.getElementById('imagePreview');
		preview.style.display = 'none';

		const fileLabel = document.querySelector('.file-upload-text');
		fileLabel.innerHTML = `
                    <strong>Click to upload</strong> or drag and drop
                `;
		const inputs = this.form.querySelectorAll('input, textarea, select');
		inputs.forEach(input => {
			input.classList.remove('is-invalid', 'is-valid');
		});
	}
}

let adminPage;

document.addEventListener('DOMContentLoaded', () => {
	adminPage = new AdminPage();
});

window.addEventListener('error', (e) => {
	console.error('Global error:', e.error);
	Utils.showAlert('An unexpected error occurred. Please refresh the page and try again.', 'danger');
});

window.addEventListener('offline', () => {
	Utils.showAlert('You are currently offline. Please check your internet connection.', 'warning');
});

window.addEventListener('online', () => {
	Utils.showAlert('Internet connection restored.', 'success');
});