// Admin Panel JavaScript

let authToken = localStorage.getItem('adminToken');
let currentTab = 'reservations';

// Initialize admin panel
document.addEventListener('DOMContentLoaded', () => {
    if (authToken) {
        showDashboard();
        loadReservations();
    } else {
        showLogin();
    }
    
    setupEventListeners();
});

// Setup event listeners
function setupEventListeners() {
    // Login form
    const loginForm = document.getElementById('adminLoginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    // Logout button
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', handleLogout);
    }
    
    // Tab navigation
    document.querySelectorAll('.nav-tab').forEach(tab => {
        tab.addEventListener('click', () => switchTab(tab.dataset.tab));
    });
    
    // Refresh buttons
    const refreshReservations = document.getElementById('refreshReservations');
    if (refreshReservations) {
        refreshReservations.addEventListener('click', loadReservations);
    }
    
    const refreshMessages = document.getElementById('refreshMessages');
    if (refreshMessages) {
        refreshMessages.addEventListener('click', loadMessages);
    }
    
    // Modal events
    setupModalEvents();
}

// Show login form
function showLogin() {
    document.getElementById('loginForm').style.display = 'flex';
    document.getElementById('adminDashboard').style.display = 'none';
}

// Show dashboard
function showDashboard() {
    document.getElementById('loginForm').style.display = 'none';
    document.getElementById('adminDashboard').style.display = 'block';
}

// Handle login
async function handleLogin(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const credentials = {
        username: formData.get('username'),
        password: formData.get('password')
    };
    
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    
    try {
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Logging in...';
        submitBtn.disabled = true;
        
        const response = await fetch('/api/admin/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(credentials)
        });
        
        const result = await response.json();
        
        if (result.success) {
            authToken = result.token;
            localStorage.setItem('adminToken', authToken);
            document.getElementById('adminWelcome').textContent = `Welcome, ${result.admin.username}`;
            showDashboard();
            loadReservations();
            showNotification('Login successful!', 'success');
        } else {
            throw new Error(result.message || 'Login failed');
        }
    } catch (error) {
        showNotification(error.message || 'Login failed. Please try again.', 'error');
    } finally {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }
}

// Handle logout
function handleLogout() {
    authToken = null;
    localStorage.removeItem('adminToken');
    showLogin();
    showNotification('Logged out successfully', 'success');
}

// Switch tabs
function switchTab(tabName) {
    // Update active tab
    document.querySelectorAll('.nav-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
    
    // Update active content
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });
    document.getElementById(`${tabName}Tab`).classList.add('active');
    
    currentTab = tabName;
    
    // Load data based on tab
    switch (tabName) {
        case 'reservations':
            loadReservations();
            break;
        case 'messages':
            loadMessages();
            break;
        case 'analytics':
            loadAnalytics();
            break;
    }
}

// Load reservations
async function loadReservations() {
    showLoading();
    
    try {
        const response = await fetch('/api/admin/reservations', {
            headers: {
                'Authorization': `Bearer ${authToken}`
            }
        });
        
        const result = await response.json();
        
        if (result.success) {
            displayReservations(result.reservations);
            updateReservationStats(result.reservations);
        } else {
            throw new Error(result.message || 'Failed to load reservations');
        }
    } catch (error) {
        showNotification(error.message || 'Failed to load reservations', 'error');
    } finally {
        hideLoading();
    }
}

// Display reservations in table
function displayReservations(reservations) {
    const tbody = document.getElementById('reservationsTableBody');
    
    if (reservations.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="10" class="text-center">
                    <div class="empty-state">
                        <i class="fas fa-calendar-times"></i>
                        <h3>No reservations found</h3>
                        <p>No reservations have been made yet.</p>
                    </div>
                </td>
            </tr>
        `;
        return;
    }
    
    tbody.innerHTML = reservations.map(reservation => `
        <tr>
            <td>#${reservation.id}</td>
            <td>${reservation.first_name} ${reservation.last_name}</td>
            <td>${reservation.email}</td>
            <td>${reservation.phone}</td>
            <td>${formatDate(reservation.check_in)}</td>
            <td>${formatDate(reservation.check_out)}</td>
            <td>${reservation.guests}${reservation.rooms ? ` / ${reservation.rooms} rooms` : ''}</td>
            <td>${formatRoomType(reservation.room_type)}</td>
            <td><span class="status-badge ${reservation.status}">${reservation.status}</span></td>
            <td>
                <div class="action-buttons">
                    <button class="btn btn-small btn-warning" onclick="openStatusModal(${reservation.id}, '${reservation.status}')">
                        <i class="fas fa-edit"></i> Update
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

// Update reservation statistics
function updateReservationStats(reservations) {
    const stats = {
        pending: reservations.filter(r => r.status === 'pending').length,
        confirmed: reservations.filter(r => r.status === 'confirmed').length,
        cancelled: reservations.filter(r => r.status === 'cancelled').length,
        total: reservations.length
    };
    
    document.getElementById('pendingCount').textContent = stats.pending;
    document.getElementById('confirmedCount').textContent = stats.confirmed;
    document.getElementById('cancelledCount').textContent = stats.cancelled;
    document.getElementById('totalCount').textContent = stats.total;
}

// Load contact messages
async function loadMessages() {
    showLoading();
    
    try {
        const response = await fetch('/api/admin/contact-messages', {
            headers: {
                'Authorization': `Bearer ${authToken}`
            }
        });
        
        const result = await response.json();
        
        if (result.success) {
            displayMessages(result.messages);
        } else {
            throw new Error(result.message || 'Failed to load messages');
        }
    } catch (error) {
        showNotification(error.message || 'Failed to load messages', 'error');
    } finally {
        hideLoading();
    }
}

// Display messages in table
function displayMessages(messages) {
    const tbody = document.getElementById('messagesTableBody');
    
    if (messages.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="5" class="text-center">
                    <div class="empty-state">
                        <i class="fas fa-envelope-open"></i>
                        <h3>No messages found</h3>
                        <p>No contact messages have been received yet.</p>
                    </div>
                </td>
            </tr>
        `;
        return;
    }
    
    tbody.innerHTML = messages.map(message => `
        <tr>
            <td>#${message.id}</td>
            <td>${message.name}</td>
            <td>${message.email}</td>
            <td>${truncateText(message.message, 100)}</td>
            <td>${formatDateTime(message.created_at)}</td>
        </tr>
    `).join('');
}

// Load analytics (placeholder)
function loadAnalytics() {
    // This would typically load real analytics data
    showNotification('Analytics data loaded', 'success');
}

// Setup modal events
function setupModalEvents() {
    const modal = document.getElementById('statusModal');
    const closeBtn = modal.querySelector('.close');
    const cancelBtn = document.getElementById('cancelStatusUpdate');
    
    closeBtn.addEventListener('click', closeStatusModal);
    cancelBtn.addEventListener('click', closeStatusModal);
    
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeStatusModal();
        }
    });
    
    const statusForm = document.getElementById('statusUpdateForm');
    statusForm.addEventListener('submit', handleStatusUpdate);
}

// Open status update modal
function openStatusModal(reservationId, currentStatus) {
    const modal = document.getElementById('statusModal');
    const reservationIdInput = document.getElementById('reservationId');
    const statusSelect = document.getElementById('newStatus');
    
    reservationIdInput.value = reservationId;
    statusSelect.value = currentStatus;
    
    modal.style.display = 'block';
    statusSelect.focus();
}

// Close status update modal
function closeStatusModal() {
    const modal = document.getElementById('statusModal');
    modal.style.display = 'none';
}

// Handle status update
async function handleStatusUpdate(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const reservationId = formData.get('reservationId');
    const status = formData.get('status');
    
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    
    try {
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Updating...';
        submitBtn.disabled = true;
        
        const response = await fetch(`/api/admin/reservations/${reservationId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${authToken}`
            },
            body: JSON.stringify({ status })
        });
        
        let result;
        try {
            result = await response.json();
        } catch (_) {
            result = { success: response.ok };
        }
        
        if (response.ok && result.success !== false) {
            showNotification('Reservation status updated successfully!', 'success');
            closeStatusModal();
            loadReservations(); // Refresh the table
        } else {
            const message = (result && result.message) || `Failed to update status (${response.status})`;
            throw new Error(message);
        }
    } catch (error) {
        showNotification(error.message || 'Failed to update status', 'error');
    } finally {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }
}

// Utility functions
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

function formatDateTime(dateString) {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

function formatRoomType(roomType) {
    const types = {
        'standard': 'Standard Room',
        'deluxe': 'Deluxe Room',
        'suite': 'Presidential Suite'
    };
    return types[roomType] || roomType;
}

function truncateText(text, maxLength) {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
}

function showLoading() {
    document.getElementById('loadingOverlay').style.display = 'flex';
}

function hideLoading() {
    document.getElementById('loadingOverlay').style.display = 'none';
}

function showNotification(message, type = 'success') {
    const notification = document.getElementById('notification');
    const messageElement = document.getElementById('notificationMessage');
    
    messageElement.textContent = message;
    notification.className = `notification ${type}`;
    notification.style.display = 'block';
    
    // Auto-hide after 3 seconds
    setTimeout(() => {
        notification.style.display = 'none';
    }, 3000);
}

// Auto-refresh data every 30 seconds
setInterval(() => {
    if (authToken && currentTab === 'reservations') {
        loadReservations();
    } else if (authToken && currentTab === 'messages') {
        loadMessages();
    }
}, 30000);

// Handle token expiration
function checkTokenExpiration() {
    if (authToken) {
        try {
            const payload = JSON.parse(atob(authToken.split('.')[1]));
            const currentTime = Date.now() / 1000;
            
            if (payload.exp < currentTime) {
                handleLogout();
                showNotification('Session expired. Please login again.', 'error');
            }
        } catch (error) {
            handleLogout();
        }
    }
}

// Check token expiration every minute
setInterval(checkTokenExpiration, 60000);

// Add keyboard shortcuts
document.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey) {
        switch (e.key) {
            case '1':
                e.preventDefault();
                switchTab('reservations');
                break;
            case '2':
                e.preventDefault();
                switchTab('messages');
                break;
            case '3':
                e.preventDefault();
                switchTab('analytics');
                break;
        }
    }
    
    if (e.key === 'Escape') {
        const modal = document.getElementById('statusModal');
        if (modal.style.display === 'block') {
            closeStatusModal();
        }
    }
});

// Add search functionality (placeholder)
function addSearchFunctionality() {
    // This would add search/filter functionality to the tables
    console.log('Search functionality would be implemented here');
}

// Add export functionality (placeholder)
function exportData(type) {
    showNotification(`${type} export functionality would be implemented here`, 'success');
}

// Add print functionality
function printData() {
    window.print();
}

// Initialize additional features
document.addEventListener('DOMContentLoaded', () => {
    // Add tooltips
    addTooltips();
    
    // Add keyboard navigation
    addKeyboardNavigation();
});

function addTooltips() {
    // Add tooltip functionality for better UX
    const tooltipElements = document.querySelectorAll('[data-tooltip]');
    tooltipElements.forEach(element => {
        element.addEventListener('mouseenter', showTooltip);
        element.addEventListener('mouseleave', hideTooltip);
    });
}

function showTooltip(e) {
    const tooltip = document.createElement('div');
    tooltip.className = 'tooltip';
    tooltip.textContent = e.target.dataset.tooltip;
    tooltip.style.cssText = `
        position: absolute;
        background: #333;
        color: white;
        padding: 5px 10px;
        border-radius: 4px;
        font-size: 12px;
        z-index: 1000;
        pointer-events: none;
    `;
    
    document.body.appendChild(tooltip);
    
    const rect = e.target.getBoundingClientRect();
    tooltip.style.left = rect.left + (rect.width / 2) - (tooltip.offsetWidth / 2) + 'px';
    tooltip.style.top = rect.top - tooltip.offsetHeight - 5 + 'px';
}

function hideTooltip() {
    const tooltip = document.querySelector('.tooltip');
    if (tooltip) {
        tooltip.remove();
    }
}

function addKeyboardNavigation() {
    // Add keyboard navigation for tables
    const tables = document.querySelectorAll('.data-table');
    tables.forEach(table => {
        table.addEventListener('keydown', handleTableNavigation);
    });
}

function handleTableNavigation(e) {
    const table = e.target.closest('table');
    const rows = Array.from(table.querySelectorAll('tbody tr'));
    const currentRow = e.target.closest('tr');
    const currentIndex = rows.indexOf(currentRow);
    
    switch (e.key) {
        case 'ArrowDown':
            e.preventDefault();
            if (currentIndex < rows.length - 1) {
                rows[currentIndex + 1].focus();
            }
            break;
        case 'ArrowUp':
            e.preventDefault();
            if (currentIndex > 0) {
                rows[currentIndex - 1].focus();
            }
            break;
    }
}
