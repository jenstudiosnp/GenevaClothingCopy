        const host = window.location.hostname;

        const fallbackHost = 'localhost';
        const baseHost = host && host !== 'undefined' ? host : fallbackHost;

        let weeklyChart;
        let accessToken = null;

        // Get JWT token from localStorage
        function getToken() {
        	return localStorage.getItem('access_token');
        }

        function logout() {
        	localStorage.removeItem("access_token");
        	window.location.href = "/index.html";
        }

        // Get headers with authorization
        function getHeaders() {
        	const headers = {
        		'Content-Type': 'application/json'
        	};

        	if (accessToken) {
        		headers['Authorization'] = `Bearer ${accessToken}`;
        	}

        	return headers;
        }

        // Check admin role
        async function checkAdminRole() {
        	if (!accessToken) {
        		return {
        			isAdmin: false
        		};
        	}

        	try {
        		// You'll need to replace this URL with your actual admin check endpoint
        		const response = await fetch(`http://${baseHost}:8080/api/v1/admin`, {
        			method: "GET",
        			headers: getHeaders()
        		});

        		if (response.status === 200) {

        			return {
        				isAdmin: true
        			};
        		}

        		return {
        			isAdmin: false,
        			status: response.status
        		};
        	} catch (error) {
        		console.error('Admin check error:', error);
        		return {
        			isAdmin: false,
        			error: error.message
        		};
        	}
        }

        function formatCurrency(amount) {
        	return new Intl.NumberFormat('en-US', {
        		style: 'currency',
        		currency: 'USD',
        		minimumFractionDigits: 2
        	}).format(amount);
        }

        function showLoading() {
        	document.getElementById('loadingSpinner').style.display = 'block';
        	document.getElementById('errorMessage').style.display = 'none';
        	document.getElementById('dashboardContent').style.display = 'none';
        }

        function showError(message) {
        	document.getElementById('loadingSpinner').style.display = 'none';
        	document.getElementById('errorMessage').style.display = 'block';
        	document.getElementById('dashboardContent').style.display = 'none';
        	document.getElementById('errorText').textContent = message;
        }

        function showDashboard() {
        	document.getElementById('loadingSpinner').style.display = 'none';
        	document.getElementById('errorMessage').style.display = 'none';
        	document.getElementById('dashboardContent').style.display = 'block';
        }

        function createWeeklyChart(weekData) {
        	const ctx = document.getElementById('ordersChart').getContext('2d');

        	if (weeklyChart) {
        		weeklyChart.destroy();
        	}

        	const labels = weekData.map(item => item.day);
        	const dataPoints = weekData.map(item => item.totalOrders);

        	const gradient = ctx.createLinearGradient(0, 0, 0, 400);
        	gradient.addColorStop(0, 'rgba(140, 144, 126, 0.5)');
        	gradient.addColorStop(1, 'rgba(140, 144, 126, 0)');

        	weeklyChart = new Chart(ctx, {
        		type: 'line',
        		data: {
        			labels: labels,
        			datasets: [{
        				label: 'Orders',
        				data: dataPoints,
        				borderColor: '#8C907E',
        				backgroundColor: gradient,
        				tension: 0.4,
        				fill: true,
        				pointBackgroundColor: '#8C907E',
        				pointBorderColor: '#fff',
        				pointBorderWidth: 3,
        				pointRadius: function(ctx) {
        					// Find the day with highest orders for emphasis
        					const maxValue = Math.max(...dataPoints);
        					return ctx.parsed.y === maxValue ? 8 : 4;
        				}
        			}]
        		},
        		options: {
        			responsive: true,
        			maintainAspectRatio: false,
        			plugins: {
        				tooltip: {
        					backgroundColor: 'rgba(17, 17, 17, 0.9)',
        					titleColor: '#fff',
        					bodyColor: '#fff',
        					borderColor: '#8C907E',
        					borderWidth: 1,
        					cornerRadius: 8,
        					callbacks: {
        						label: function(context) {
        							return `${context.formattedValue} Orders`;
        						},
        						title: function(context) {
        							return context[0].label;
        						}
        					}
        				},
        				legend: {
        					display: false
        				}
        			},
        			scales: {
        				y: {
        					display: false
        				},
        				x: {
        					grid: {
        						display: false
        					},
        					ticks: {
        						color: '#8f8f8f',
        						font: {
        							family: 'Jost',
        							weight: '500'
        						}
        					}
        				}
        			},
        			animation: {
        				duration: 1000,
        				easing: 'easeOutQuart'
        			}
        		}
        	});
        }

        // Update dashboard with fetched data
        function updateDashboard(data) {
        	// Update highlighted stats
        	document.getElementById('totalOrdersToday').textContent = data.totalOrdersToday || 0;
        	document.getElementById('totalSalesToday').textContent = formatCurrency(data.totalSalesToday || 0);

        	// Update all stats
        	document.getElementById('totalOrders').textContent = data.totalOrders || 0;
        	document.getElementById('deliveredOrders').textContent = data.deliveredOrders || 0;
        	document.getElementById('notDeliveredOrders').textContent = data.notDeliveredOrders || 0;
        	document.getElementById('totalSales').textContent = formatCurrency(data.totalSales || 0);
        	document.getElementById('packedOrders').textContent = data.packedOrders || 0;
        	document.getElementById('notPackedOrders').textContent = data.notPackedOrders || 0;
        	document.getElementById('packedItems').textContent = data.packedItems || 0;
        	document.getElementById('totalItems').textContent = data.totalItems || 0;
        	document.getElementById('totalItemsOrdered').textContent = data.totalItemsOrdered || 0;
        	document.getElementById('itemsToBePacked').textContent = data.itemsToBePacked || 0;

        	// Create chart
        	if (data.weekData && data.weekData.length > 0) {
        		createWeeklyChart(data.weekData);
        	}

        	showDashboard();
        }

        // Fetch dashboard data
        async function fetchDashboardData() {
        	showLoading();

        	try {
        		const response = await fetch(`http://${baseHost}:8080/api/v1/stats/data`, {
        			method: 'GET',
        			headers: getHeaders()
        		});

        		if (!response.ok) {
        			if (response.status === 401) {
        				window.location.href = 'index.html';
        				return;
        			}
        			throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        		}

        		const data = await response.json();
        		updateDashboard(data);

        	} catch (error) {
        		console.error('Error fetching dashboard data:', error);
        		showError(`Failed to load dashboard data: ${error.message}`);
        	}
        }

        // Refresh data
        function refreshData() {
        	fetchDashboardData();
        }

        // Initialize dashboard on page load
        document.addEventListener('DOMContentLoaded', async function() {
        	// Get token from localStorage
        	accessToken = getToken();

        	// Check if user has token
        	if (!accessToken) {
        		console.log('No access token found, redirecting to index.html');
        		window.location.href = '../index.html';
        		return;
        	}

        	// Check if user is admin
        	const adminCheck = await checkAdminRole();
        	if (!adminCheck.isAdmin) {
        		console.log('User is not admin, redirecting to index.html');
        		window.location.href = '../index.html';
        		return;
        	}

        	// If admin check passed, load dashboard data
        	fetchDashboardData();

        	// Auto-refresh every 5 minutes
        	setInterval(fetchDashboardData, 300000);
        });

        // Handle responsive chart resize
        window.addEventListener('resize', function() {
        	if (weeklyChart) {
        		weeklyChart.resize();
        	}
        });