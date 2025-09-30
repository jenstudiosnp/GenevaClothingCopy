const host = window.location.hostname;

const fallbackHost = 'localhost';
const baseHost = host && host !== 'undefined' ? host : fallbackHost;


const CONFIG = {
	API: {
		VERIFY_URL: `http://${baseHost}:8080/api/v1/auth/sign_up/verify`,
		RESEND_URL: `http://${baseHost}:8080/api/v1/auth/sign_up/resend`,
		CHECK_URL: `http://${baseHost}:8080/api/v1/user/check`,
		TIMEOUT: 30000
	},
	ROUTES: {
		HOME: "index.html",
		SIGNUP: "signup.html",
		LOGIN: "login.html"
	},
	VERIFICATION: {
		CODE_LENGTH: 6,
		RESEND_COOLDOWN: 60,
		MAX_ATTEMPTS: 5
	}
};

class VerificationState {
	constructor() {
		this.email = null;
		this.isLoading = false;
		this.attempts = 0;
		this.resendCooldown = 0;
		this.cooldownTimer = null;
		this.isResending = false;
	}

	setEmail(email) {
		this.email = email;
	}

	setLoading(loading) {
		this.isLoading = loading;
	}

	setResending(resending) {
		this.isResending = resending;
	}

	incrementAttempts() {
		this.attempts++;
	}

	startResendCooldown() {
		this.resendCooldown = CONFIG.VERIFICATION.RESEND_COOLDOWN;
		this.updateResendButton();

		if (this.cooldownTimer) {
			clearInterval(this.cooldownTimer);
		}

		this.cooldownTimer = setInterval(() => {
			this.resendCooldown--;
			this.updateResendButton();

			if (this.resendCooldown <= 0) {
				clearInterval(this.cooldownTimer);
				this.cooldownTimer = null;
			}
		}, 1000);
	}

	updateResendButton() {
		const resendBtn = document.getElementById('resendBtn');
		const countdown = resendBtn.querySelector('.countdown');
		const btnText = resendBtn.querySelector('.btn-text');

		if (this.isResending) {
			resendBtn.disabled = true;
			btnText.textContent = 'Sending...';
			countdown.textContent = '';
		} else if (this.resendCooldown > 0) {
			resendBtn.disabled = true;
			btnText.textContent = 'Resend Code';
			countdown.textContent = ` (${this.resendCooldown}s)`;
		} else {
			resendBtn.disabled = false;
			btnText.textContent = 'Resend Code';
			countdown.textContent = '';
		}
	}

	isMaxAttemptsReached() {
		return this.attempts >= CONFIG.VERIFICATION.MAX_ATTEMPTS;
	}
}

// Utility Functions
const Utils = {
	sanitizeInput(input) {
		return input ? input.trim() : '';
	},

	validateVerificationCode(code) {
		return /^\d{6}$/.test(code);
	},

	formatVerificationCode(code) {
		// Remove any non-digits and limit to 6 characters
		return code.replace(/\D/g, '').slice(0, 6);
	},

	showAlert(message, type = 'danger', duration = 5000) {
		const alertContainer = document.getElementById('alertContainer');
		const alertId = 'alert-' + Date.now();

		const alertHTML = `
          <div id="${alertId}" class="alert alert-${type} alert-dismissible fade show" role="alert">
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
          </div>
        `;

		alertContainer.insertAdjacentHTML('beforeend', alertHTML);

		// Auto dismiss after duration
		setTimeout(() => {
			const alert = document.getElementById(alertId);
			if (alert) {
				const bsAlert = new bootstrap.Alert(alert);
				bsAlert.close();
			}
		}, duration);
	},

	setButtonLoading(button, loading, loadingText = null) {
		const spinner = button.querySelector('.spinner-border');
		const text = button.querySelector('.btn-text');

		if (loading) {
			spinner.classList.remove('d-none');
			if (loadingText) {
				text.textContent = loadingText;
			}
			button.disabled = true;
		} else {
			spinner.classList.add('d-none');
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
	},

	getEmailFromURL() {
		const params = new URLSearchParams(window.location.search);
		return params.get("email");
	},

	getAccessToken() {
		return localStorage.getItem("access_token");
	},

	setAccessToken(token) {
		if (token) {
			localStorage.setItem("access_token", token);
			console.log('JWT token stored successfully');
		}
	},

	removeAccessToken() {
		localStorage.removeItem("access_token");
	},

	showLoadingOverlay(show = true) {
		const overlay = document.getElementById('loadingOverlay');
		const mainContent = document.getElementById('mainContent');

		if (show) {
			overlay.style.display = 'flex';
			mainContent.style.display = 'none';
		} else {
			overlay.style.display = 'none';
			mainContent.style.display = 'block';
		}
	}
};

// API Service
class ApiService {
	async checkUserAuth() {
		const token = Utils.getAccessToken();

		if (!token) {
			return {
				isAuthenticated: false
			};
		}

		try {
			const response = await Utils.fetchWithTimeout(CONFIG.API.CHECK_URL, {
				method: "GET",
				headers: {
					"Authorization": `Bearer ${token}`,
					"Content-Type": "application/json"
				}
			});

			if (response.status === 200) {
				return {
					isAuthenticated: true
				};
			} else if (response.status === 401) {
				// Token is invalid/expired, remove it
				Utils.removeAccessToken();
				return {
					isAuthenticated: false
				};
			} else {
				console.warn('Unexpected response status:', response.status);
				return {
					isAuthenticated: false
				};
			}
		} catch (error) {
			console.error('Auth check error:', error);
			// On auth check timeout or error, allow user to proceed with verification
			if (error.message === 'Request timeout') {
				console.warn('Auth check timed out, proceeding with verification form');
			}
			return {
				isAuthenticated: false
			};
		}
	}

	async verifyEmail(email, code) {
		try {
			const response = await Utils.fetchWithTimeout(CONFIG.API.VERIFY_URL, {
				method: "POST",
				headers: {
					"Content-Type": "application/json"
				},
				body: JSON.stringify({
					email: email,
					code: code
				})
			});

			const data = await response.json();

			// Handle different HTTP status codes for verification
			if (response.status === 403) {
				return {
					success: false,
					message: data.message || 'Invalid verification code. Please check and try again.',
					responseCode: response.status
				};
			} else if (response.status === 400) {
				return {
					success: false,
					message: data.message || 'Bad request. Please check your email and code.',
					responseCode: response.status
				};
			} else if (response.status === 404) {
				return {
					success: false,
					message: data.message || 'Email not found. Please sign up again.',
					responseCode: response.status
				};
			} else if (response.status === 410) {
				return {
					success: false,
					message: data.message || 'Verification code has expired. Please request a new one.',
					responseCode: response.status
				};
			} else if (response.status === 429) {
				return {
					success: false,
					message: data.message || 'Too many attempts. Please wait before trying again.',
					responseCode: response.status
				};
			} else if (response.status === 500) {
				return {
					success: false,
					message: data.message || 'Server error. Please try again later.',
					responseCode: response.status
				};
			}

			return {
				success: data.responseCode === 200 || response.ok,
				message: data.message,
				responseCode: data.responseCode || response.status,
				jwt: data.jwtToken // Fixed: backend returns jwtToken
			};
		} catch (error) {
			console.error('Verification error:', error);
			throw error;
		}
	}

	async resendVerificationCode(email) {
		try {
			const response = await Utils.fetchWithTimeout(CONFIG.API.RESEND_URL, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					"Accept": "application/json"
				},
				body: JSON.stringify({
					message: email
				})
			});

			const data = await response.json();

			// Handle different HTTP status codes
			if (response.status === 403) {
				return {
					success: false,
					message: data.message || 'Access denied. The verification code may have expired or maximum attempts reached.'
				};
			} else if (response.status === 400) {
				return {
					success: false,
					message: data.message || 'Bad request. Please check your email address.'
				};
			} else if (response.status === 404) {
				return {
					success: false,
					message: 'Email not found. Please sign up again.'
				};
			} else if (response.status === 429) {
				return {
					success: false,
					message: data.message || 'Too many requests. Please wait before trying again.'
				};
			} else if (response.status === 500) {
				return {
					success: false,
					message: data.message || 'Server error. Please try again later.'
				};
			}

			return {
				success: response.ok,
				message: data.message || (response.ok ? 'Verification code resent successfully' : 'Failed to resend verification code')
			};
		} catch (error) {
			console.error('Resend error:', error);
			throw error;
		}
	}
}

// Verification Form Handler
class VerificationForm {
	constructor() {
		this.state = new VerificationState();
		this.apiService = new ApiService();
		this.form = document.getElementById('verificationForm');
	}

	async initialize() {
		// First check if user is already authenticated
		const authCheck = await this.apiService.checkUserAuth();

		if (authCheck.isAuthenticated) {
			// User is already logged in, redirect to home
			Utils.showAlert('You are already logged in. Redirecting to home page...', 'info');
			setTimeout(() => {
				window.location.href = CONFIG.ROUTES.HOME;
			}, 1500);
			return;
		}

		// User is not authenticated, show the verification form
		Utils.showLoadingOverlay(false);
		this.setupEmail();
		this.initializeEventListeners();
		this.state.startResendCooldown(); // Start cooldown on page load
		this.preventZoom();
	}

	preventZoom() {
		// Prevent zoom on iOS double tap
		let lastTouchEnd = 0;
		document.addEventListener('touchend', (event) => {
			const now = (new Date()).getTime();
			if (now - lastTouchEnd <= 300) {
				event.preventDefault();
			}
			lastTouchEnd = now;
		}, {
			passive: false
		});
	}

	setupEmail() {
		const email = Utils.getEmailFromURL();
		const emailDisplay = document.getElementById('emailDisplay');

		if (email) {
			this.state.setEmail(email);
			emailDisplay.innerHTML = `
            <div class="d-flex align-items-center">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" class="me-2 text-primary">
                <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
              </svg>
              <div>
                <strong>Verification code sent to:</strong><br>
                <span class="text-primary text-break">${email}</span>
              </div>
            </div>
          `;
		} else {
			emailDisplay.innerHTML = `
            <div class="text-danger">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" class="me-2">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
              </svg>
              No email provided. Please return to the signup page.
            </div>
          `;
			setTimeout(() => {
				window.location.href = CONFIG.ROUTES.SIGNUP;
			}, 3000);
		}
	}

	initializeEventListeners() {
		// Form submission
		this.form.addEventListener('submit', (e) => this.handleSubmit(e));

		// Resend button
		document.getElementById('resendBtn').addEventListener('click', () => this.handleResend());

		// Input handling
		const codeInput = document.getElementById('verificationCode');
		codeInput.addEventListener('input', (e) => this.handleCodeInput(e));
		codeInput.addEventListener('paste', (e) => this.handleCodePaste(e));
		codeInput.addEventListener('blur', () => this.validateField(codeInput));

		// Auto-submit on complete code entry
		codeInput.addEventListener('input', (e) => {
			if (e.target.value.length === CONFIG.VERIFICATION.CODE_LENGTH) {
				setTimeout(() => this.handleSubmit(new Event('submit')), 500);
			}
		});

		// Clear validation on input
		codeInput.addEventListener('input', () => this.clearFieldValidation(codeInput));

		// Mobile keyboard handling
		codeInput.addEventListener('keydown', (e) => {
			// Allow: backspace, delete, tab, escape, enter
			if ([46, 8, 9, 27, 13].indexOf(e.keyCode) !== -1 ||
				// Allow: Ctrl+A, Ctrl+C, Ctrl+V, Ctrl+X
				(e.keyCode === 65 && e.ctrlKey === true) ||
				(e.keyCode === 67 && e.ctrlKey === true) ||
				(e.keyCode === 86 && e.ctrlKey === true) ||
				(e.keyCode === 88 && e.ctrlKey === true)) {
				return;
			}
			// Ensure that it is a number and stop the keypress
			if ((e.shiftKey || (e.keyCode < 48 || e.keyCode > 57)) && (e.keyCode < 96 || e.keyCode > 105)) {
				e.preventDefault();
			}
		});

		// Mobile scroll handling
		codeInput.addEventListener('focus', () => {
			setTimeout(() => {
				codeInput.scrollIntoView({
					behavior: 'smooth',
					block: 'center'
				});
			}, 300);
		});
	}

	handleCodeInput(e) {
		const input = e.target;
		const formatted = Utils.formatVerificationCode(input.value);

		if (input.value !== formatted) {
			input.value = formatted;
		}
	}

	handleCodePaste(e) {
		e.preventDefault();
		const paste = (e.clipboardData || window.clipboardData).getData('text');
		const formatted = Utils.formatVerificationCode(paste);
		e.target.value = formatted;
		e.target.dispatchEvent(new Event('input'));
	}

	validateField(input) {
		const value = Utils.sanitizeInput(input.value);
		const isValid = Utils.validateVerificationCode(value);

		input.classList.toggle('is-invalid', !isValid);
		input.classList.toggle('is-valid', isValid);

		return isValid;
	}

	clearFieldValidation(input) {
		input.classList.remove('is-invalid', 'is-valid');
	}

	async handleSubmit(e) {
		e.preventDefault();

		if (this.state.isLoading) return;

		const codeInput = document.getElementById('verificationCode');
		const code = Utils.sanitizeInput(codeInput.value);

		// Validate input
		if (!code) {
			Utils.showAlert('Please enter the verification code.', 'warning');
			codeInput.focus();
			return;
		}

		if (!Utils.validateVerificationCode(code)) {
			Utils.showAlert('Please enter a valid 6-digit verification code.', 'warning');
			this.validateField(codeInput);
			codeInput.focus();
			return;
		}

		// Check max attempts
		if (this.state.isMaxAttemptsReached()) {
			Utils.showAlert('Maximum verification attempts reached. Please request a new code.', 'danger');
			return;
		}

		try {
			this.state.setLoading(true);
			this.setFormLoading(true);

			const result = await this.apiService.verifyEmail(this.state.email, code);

			if (result.success) {
				// Store JWT token properly
				if (result.jwt) {
					Utils.setAccessToken(result.jwt);
				}
				Utils.showAlert('Email verified successfully! Redirecting to home page...', 'success');
				codeInput.classList.add('success-feedback');
				setTimeout(() => {
					window.location.href = CONFIG.ROUTES.HOME;
				}, 1000);

			} else {
				this.state.incrementAttempts();
				Utils.showAlert(result.message || 'Verification failed. Please try again.', 'danger');
				codeInput.value = '';
				codeInput.focus();
				const remaining = CONFIG.VERIFICATION.MAX_ATTEMPTS - this.state.attempts;
				if (remaining > 0) {
					Utils.showAlert(`${remaining} attempts remaining.`, 'warning', 3000);
				}
			}

		} catch (error) {
			console.error('Submit error:', error);
			let errorMessage = 'Verification failed: ';

			if (error.message === 'Request timeout') {
				errorMessage = 'Request timed out after 30 seconds. Please try again.';
			} else if (error.message.includes('Network')) {
				errorMessage = 'Network error. Please check your connection and try again.';
			} else {
				errorMessage += error.message;
			}

			Utils.showAlert(errorMessage, 'danger');
		} finally {
			this.state.setLoading(false);
			this.setFormLoading(false);
		}
	}

	async handleResend() {
		if (!this.state.email) {
			Utils.showAlert('No email address available for resending.', 'danger');
			return;
		}

		if (this.state.isResending) {
			return; // Prevent multiple simultaneous requests
		}

		try {
			this.state.setResending(true);
			this.state.updateResendButton();

			const resendBtn = document.getElementById('resendBtn');
			Utils.setButtonLoading(resendBtn, true);

			const result = await this.apiService.resendVerificationCode(this.state.email);

			if (result.success) {
				Utils.showAlert('Verification code resent successfully!', 'success');
				this.state.attempts = 0;
				const codeInput = document.getElementById('verificationCode');
				codeInput.value = '';
				codeInput.focus();
				this.clearFieldValidation(codeInput);
			} else {
				Utils.showAlert(result.message || 'Failed to resend verification code.', 'danger');
			}

		} catch (error) {
			console.error('Resend error:', error);
			let errorMessage = 'Failed to resend code. ';

			if (error.message === 'Request timeout') {
				errorMessage = 'Request timed out after 30 seconds. Please try again.';
			} else if (error.message.includes('Network')) {
				errorMessage = 'Network error. Please check your connection and try again.';
			} else {
				errorMessage += error.message;
			}

			Utils.showAlert(errorMessage, 'danger');
		} finally {
			this.state.setResending(false);
			const resendBtn = document.getElementById('resendBtn');
			Utils.setButtonLoading(resendBtn, false);
			this.state.startResendCooldown();
		}
	}

	setFormLoading(loading) {
		const form = this.form;
		const verifyBtn = document.getElementById('verifyBtn');
		const codeInput = document.getElementById('verificationCode');

		form.classList.toggle('is-loading', loading);
		codeInput.disabled = loading;
		Utils.setButtonLoading(verifyBtn, loading, 'Verifying...');
	}
}

// Initialize application
document.addEventListener('DOMContentLoaded', async () => {
	const verificationForm = new VerificationForm();
	await verificationForm.initialize();

	// Handle viewport changes
	const handleViewportChange = () => {
		let vh = window.innerHeight * 0.01;
		document.documentElement.style.setProperty('--vh', `${vh}px`);
	};

	handleViewportChange();
	window.addEventListener('resize', handleViewportChange);
	window.addEventListener('orientationchange', () => {
		setTimeout(handleViewportChange, 500);
	});
});

// Global error handling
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

// iOS specific handling
if (/iPad|iPhone|iPod/.test(navigator.userAgent)) {
	window.addEventListener('resize', () => {
		if (document.activeElement.tagName === 'INPUT') {
			setTimeout(() => {
				document.activeElement.scrollIntoView({
					behavior: 'smooth',
					block: 'center'
				});
			}, 500);
		}
	});

	document.addEventListener('focusin', (e) => {
		if (e.target.matches('input')) {
			document.body.style.position = 'fixed';
			document.body.style.width = '100%';
		}
	});

	document.addEventListener('focusout', (e) => {
		if (e.target.matches('input')) {
			document.body.style.position = '';
			document.body.style.width = '';
		}
	});
}