const host = window.location.hostname;

const fallbackHost = 'localhost';
const baseHost = host && host !== 'undefined' ? host : fallbackHost;


const CONFIG = {
	API: {
		CHECK_AUTH_URL: `http://${baseHost}:8080/api/v1/user/check`,
		SIGNUP_URL: `http://${baseHost}:8080/api/v1/auth/sign_up`,
		TIMEOUT: 30000 // 30 seconds
	},
	ROUTES: {
		LOGIN: "login.html",
		HOME: "/index.html",
		VERIFICATION: "verification.html"
	},
	VALIDATION: {
		EMAIL: {
			MAX_LENGTH: 100,
			PATTERN: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
		},
		USERNAME: {
			MIN_LENGTH: 3,
			MAX_LENGTH: 30,
			PATTERN: /^[a-zA-Z0-9_]+$/
		},
		PASSWORD: {
			MIN_LENGTH: 8,
			MAX_LENGTH: 20,
			REQUIRE_UPPERCASE: true,
			REQUIRE_NUMBER: true
		}
	}
};

// State Management
class SignupFormState {
	constructor() {
		this.isLoading = false;
		this.isCheckingAuth = true;
		this.currentAlert = null; // Track current alert
	}

	setLoading(loading) {
		this.isLoading = loading;
	}

	setAuthChecked() {
		this.isCheckingAuth = false;
	}

	setCurrentAlert(alert) {
		this.currentAlert = alert;
	}

	getCurrentAlert() {
		return this.currentAlert;
	}
}

let signupForm;

const Utils = {
	sanitizeInput(input) {
		return input ? input.trim() : '';
	},

	validateEmail(email) {
		return CONFIG.VALIDATION.EMAIL.PATTERN.test(email) &&
			email.length <= CONFIG.VALIDATION.EMAIL.MAX_LENGTH;
	},

	validateUsername(username) {
		return username.length >= CONFIG.VALIDATION.USERNAME.MIN_LENGTH &&
			username.length <= CONFIG.VALIDATION.USERNAME.MAX_LENGTH &&
			CONFIG.VALIDATION.USERNAME.PATTERN.test(username);
	},

	validatePassword(password) {
		if (password.length < CONFIG.VALIDATION.PASSWORD.MIN_LENGTH ||
			password.length > CONFIG.VALIDATION.PASSWORD.MAX_LENGTH) {
			return false;
		}

		const hasUppercase = CONFIG.VALIDATION.PASSWORD.REQUIRE_UPPERCASE ?
			/[A-Z]/.test(password) : true;
		const hasNumber = CONFIG.VALIDATION.PASSWORD.REQUIRE_NUMBER ?
			/\d/.test(password) : true;

		return hasUppercase && hasNumber;
	},

	showAlert(message, type = 'danger', duration = 5000) {
		const alertContainer = document.getElementById('alertContainer');

		// Clear existing alert first
		this.clearAlert();

		const alertId = 'alert-' + Date.now();

		const alertHTML = `
          <div id="${alertId}" class="alert alert-${type} alert-dismissible fade show" role="alert">
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
          </div>
        `;

		alertContainer.insertAdjacentHTML('beforeend', alertHTML);

		// Store reference to current alert
		const alertElement = document.getElementById(alertId);
		if (signupForm) {
			signupForm.state.setCurrentAlert(alertElement);
		}

		// Auto dismiss after duration
		setTimeout(() => {
			if (alertElement && alertElement.parentNode) {
				const bsAlert = new bootstrap.Alert(alertElement);
				bsAlert.close();
				if (signupForm) {
					signupForm.state.setCurrentAlert(null);
				}
			}
		}, duration);
	},

	clearAlert() {
		if (!signupForm) return;

		const currentAlert = signupForm.state.getCurrentAlert();
		if (currentAlert && currentAlert.parentNode) {
			const bsAlert = new bootstrap.Alert(currentAlert);
			bsAlert.close();
			signupForm.state.setCurrentAlert(null);
		}
	},

	setButtonLoading(button, loading) {
		const spinner = button.querySelector('.spinner-border');
		const text = button.querySelector('.btn-text');

		if (loading) {
			spinner.classList.remove('d-none');
			text.textContent = 'Creating Account...';
			button.disabled = true;
		} else {
			spinner.classList.add('d-none');
			text.textContent = 'Sign Up';
			button.disabled = false;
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

// API Service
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

	async checkAuthentication() {
		if (!this.token) {
			return {
				authenticated: false
			};
		}

		try {
			const response = await Utils.fetchWithTimeout(CONFIG.API.CHECK_AUTH_URL, {
				method: "GET",
				headers: this.getHeaders()
			});

			return {
				authenticated: response.status === 200,
				status: response.status
			};
		} catch (error) {
			console.error('Auth check error:', error);
			return {
				authenticated: false,
				error: error.message
			};
		}
	}

	async signUp(userData) {
		try {
			const response = await Utils.fetchWithTimeout(CONFIG.API.SIGNUP_URL, {
				method: "POST",
				headers: {
					"Content-Type": "application/json"
				},
				body: JSON.stringify(userData)
			});

			if (response.ok) {
				return {
					success: true
				};
			} else {
				const errorMessage = await response.text();
				return {
					success: false,
					message: errorMessage
				};
			}
		} catch (error) {
			console.error('Signup error:', error);
			throw error;
		}
	}
}

// Signup Form Handler
class SignupForm {
	constructor() {
		this.state = new SignupFormState();
		this.apiService = new ApiService();
		this.form = document.getElementById('signupForm');
		this.passwordTimeout = null; // For debounced password validation
		this.initializeEventListeners();
		this.checkExistingAuth();
	}

	async checkExistingAuth() {
		try {
			const header = localStorage.getItem("access_token");
			console.log("JWT being sent:", header);

			if (!header) {
				this.state.setAuthChecked();
				return;
			}

			const response = await fetch(CONFIG.API.CHECK_AUTH_URL, {
				method: "GET",
				headers: {
					"Authorization": `Bearer ${header}`,
					"Content-Type": "application/json"
				},
			});

			if (response.status === 200) {
				// Already authenticated
				Utils.showAlert('You are already logged in. Redirecting...', 'info');
				setTimeout(() => window.location.href = CONFIG.ROUTES.HOME, 1500);
			} else if (response.status === 401) {
				console.log("Not logged in. Showing signup form.");
			} else {
				console.warn("Unexpected status:", response.status);
			}
		} catch (error) {
			console.error("Auth check error:", error);
		} finally {
			this.state.setAuthChecked();
		}
	}

	initializeEventListeners() {
		// Form submission
		this.form.addEventListener('submit', (e) => this.handleSubmit(e));

		// Password toggle buttons
		document.querySelectorAll('button[data-target]').forEach(btn => {
			btn.addEventListener('click', (e) => this.togglePasswordVisibility(e));
		});

		// Real-time validation for non-password fields
		document.getElementById('email').addEventListener('blur', (e) => this.validateField(e.target));
		document.getElementById('username').addEventListener('blur', (e) => this.validateField(e.target));

		// Password validation - only visual feedback, no alerts
		document.getElementById('password').addEventListener('input', () => this.handlePasswordInput());
		document.getElementById('password').addEventListener('blur', () => this.validatePasswordField());

		// Confirm password validation - visual feedback only
		document.getElementById('confirmPassword').addEventListener('input', () => this.handleConfirmPasswordInput());
		document.getElementById('confirmPassword').addEventListener('blur', () => this.validateConfirmPasswordField());

		// Handle Enter key for password fields
		document.getElementById('password').addEventListener('keydown', (e) => {
			if (e.key === 'Enter') {
				this.validatePasswordOnEnter();
			}
		});

		document.getElementById('confirmPassword').addEventListener('keydown', (e) => {
			if (e.key === 'Enter') {
				this.validateConfirmPasswordOnEnter();
			}
		});

		// Clear validation on input for all fields
		['email', 'username', 'password', 'confirmPassword'].forEach(id => {
			document.getElementById(id).addEventListener('input', (e) => this.clearFieldValidation(e.target));
		});
	}

	togglePasswordVisibility(e) {
		const button = e.target;
		const targetId = button.getAttribute('data-target');
		const input = document.getElementById(targetId);

		if (input.type === 'password') {
			input.type = 'text';
			button.textContent = 'Hide';
		} else {
			input.type = 'password';
			button.textContent = 'Show';
		}
	}

	handlePasswordInput() {
		// Clear any existing timeout
		if (this.passwordTimeout) {
			clearTimeout(this.passwordTimeout);
		}

		// Only show visual validation, no alerts
		this.validatePasswordFieldVisual();

		// Also check confirm password if it has content
		const confirmPassword = document.getElementById('confirmPassword').value;
		if (confirmPassword) {
			this.validateConfirmPasswordFieldVisual();
		}
	}

	handleConfirmPasswordInput() {
		// Only show visual validation, no alerts
		this.validateConfirmPasswordFieldVisual();
	}

	validatePasswordOnEnter() {
		const password = document.getElementById('password').value;
		if (password && !Utils.validatePassword(password)) {
			Utils.showAlert('Password must be 8-20 characters with at least 1 uppercase letter and 1 number.', 'warning');
		}
	}

	validateConfirmPasswordOnEnter() {
		const password = document.getElementById('password').value;
		const confirmPassword = document.getElementById('confirmPassword').value;

		if (confirmPassword && password !== confirmPassword) {
			Utils.showAlert('Passwords do not match.', 'warning');
		}
	}

	validatePasswordField() {
		const passwordInput = document.getElementById('password');
		const password = passwordInput.value;

		if (password && !Utils.validatePassword(password)) {
			passwordInput.classList.add('is-invalid');
			passwordInput.classList.remove('is-valid');
		} else if (password) {
			passwordInput.classList.add('is-valid');
			passwordInput.classList.remove('is-invalid');
		}
	}

	validatePasswordFieldVisual() {
		const passwordInput = document.getElementById('password');
		const password = passwordInput.value;

		if (password) {
			const isValid = Utils.validatePassword(password);
			passwordInput.classList.toggle('is-invalid', !isValid);
			passwordInput.classList.toggle('is-valid', isValid);
		}
	}

	validateConfirmPasswordField() {
		const passwordInput = document.getElementById('password');
		const confirmInput = document.getElementById('confirmPassword');
		const password = passwordInput.value;
		const confirmPassword = confirmInput.value;

		if (confirmPassword) {
			const isMatch = password === confirmPassword;
			confirmInput.classList.toggle('is-invalid', !isMatch);
			confirmInput.classList.toggle('is-valid', isMatch);
		}
	}

	validateConfirmPasswordFieldVisual() {
		const passwordInput = document.getElementById('password');
		const confirmInput = document.getElementById('confirmPassword');
		const password = passwordInput.value;
		const confirmPassword = confirmInput.value;

		if (confirmPassword) {
			const isMatch = password === confirmPassword;
			confirmInput.classList.toggle('is-invalid', !isMatch);
			confirmInput.classList.toggle('is-valid', isMatch);
		}
	}

	validateField(input) {
		const value = Utils.sanitizeInput(input.value);
		let isValid = true;

		switch (input.id) {
			case 'email':
				isValid = Utils.validateEmail(value);
				break;
			case 'username':
				isValid = Utils.validateUsername(value);
				break;
		}

		input.classList.toggle('is-invalid', !isValid);
		input.classList.toggle('is-valid', isValid);

		return isValid;
	}

	clearFieldValidation(input) {
		input.classList.remove('is-invalid', 'is-valid');
	}

	validateForm() {
		// Clear any existing alerts first
		Utils.clearAlert();

		const email = Utils.sanitizeInput(document.getElementById('email').value);
		const username = Utils.sanitizeInput(document.getElementById('username').value);
		const password = Utils.sanitizeInput(document.getElementById('password').value);
		const confirmPassword = Utils.sanitizeInput(document.getElementById('confirmPassword').value);

		// Check if all fields are filled
		if (!email || !username || !password || !confirmPassword) {
			Utils.showAlert('Please fill in all required fields.', 'warning');
			return false;
		}

		// Validate email
		if (!Utils.validateEmail(email)) {
			Utils.showAlert('Please enter a valid email address.', 'warning');
			return false;
		}

		// Validate username
		if (!Utils.validateUsername(username)) {
			Utils.showAlert('Username must be 3-30 characters and contain only letters, numbers, and underscores.', 'warning');
			return false;
		}

		// Validate password
		if (!Utils.validatePassword(password)) {
			Utils.showAlert('Password must be 8-20 characters with at least 1 uppercase letter and 1 number.', 'warning');
			return false;
		}

		// Check if passwords match
		if (password !== confirmPassword) {
			Utils.showAlert('Passwords do not match.', 'warning');
			return false;
		}

		// Validate each field individually
		const inputs = this.form.querySelectorAll('input[required]');
		let isValid = true;

		inputs.forEach(input => {
			if (input.id === 'password') {
				this.validatePasswordField();
			} else if (input.id === 'confirmPassword') {
				this.validateConfirmPasswordField();
			} else {
				if (!this.validateField(input)) {
					isValid = false;
				}
			}
		});

		return isValid;
	}

	async handleSubmit(e) {
		e.preventDefault();

		if (this.state.isLoading || this.state.isCheckingAuth) return;

		// Validate form
		if (!this.validateForm()) {
			return;
		}

		const userData = {
			email: Utils.sanitizeInput(document.getElementById('email').value),
			username: Utils.sanitizeInput(document.getElementById('username').value),
			password: Utils.sanitizeInput(document.getElementById('password').value)
		};

		try {
			this.state.setLoading(true);
			this.setFormLoading(true);

			const result = await this.apiService.signUp(userData);

			if (result.success) {
				Utils.showAlert('Account created successfully! Redirecting to verification...', 'success');

				// Redirect to verification page with email
				setTimeout(() => {
					window.location.href = `${CONFIG.ROUTES.VERIFICATION}?email=${encodeURIComponent(userData.email)}`;
				}, 1500);

			} else {
				Utils.showAlert(`Signup failed: ${result.message}`, 'danger');
			}

		} catch (error) {
			console.error('Submit error:', error);
			Utils.showAlert(`An error occurred during signup: ${error.message}`, 'danger');
		} finally {
			this.state.setLoading(false);
			this.setFormLoading(false);
		}
	}

	setFormLoading(loading) {
		const form = this.form;
		const submitBtn = document.getElementById('submitBtn');

		form.classList.toggle('is-loading', loading);
		Utils.setButtonLoading(submitBtn, loading);

		// Disable toggle buttons during loading
		document.querySelectorAll('button[data-target]').forEach(btn => {
			btn.disabled = loading;
		});

		// Disable OAuth links during loading
		document.querySelectorAll('.oauth-button').forEach(link => {
			if (loading) {
				link.style.pointerEvents = 'none';
				link.style.opacity = '0.6';
			} else {
				link.style.pointerEvents = '';
				link.style.opacity = '';
			}
		});
	}
}

// Initialize application
document.addEventListener('DOMContentLoaded', () => {
	signupForm = new SignupForm();
});

// Global error handler
window.addEventListener('error', (e) => {
	console.error('Global error:', e.error);
	Utils.showAlert('An unexpected error occurred. Please refresh the page and try again.', 'danger');
});

// Handle network connectivity
window.addEventListener('offline', () => {
	Utils.showAlert('You are currently offline. Please check your internet connection.', 'warning');
});

window.addEventListener('online', () => {
	Utils.showAlert('Internet connection restored.', 'success');
});