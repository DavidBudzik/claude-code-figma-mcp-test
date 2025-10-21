// Mock data for demo
const mockAgents = [
    {
        id: 1,
        name: "Sentinel-Alpha",
        type: "monitor",
        status: "active",
        location: "US-East-1",
        version: "v2.3.1",
        uptime: "45d 12h",
        threats: 1247,
        scans: 8943,
        lastSeen: "2 minutes ago",
        description: "Primary monitoring agent for network traffic analysis",
        cpu: "12%",
        memory: "2.4 GB",
        activities: [
            { type: "success", title: "Blocked malicious IP", time: "5 minutes ago" },
            { type: "info", title: "System scan completed", time: "1 hour ago" },
            { type: "warning", title: "High memory usage detected", time: "3 hours ago" }
        ]
    },
    {
        id: 2,
        name: "Guardian-Beta",
        type: "defender",
        status: "active",
        location: "EU-West-2",
        version: "v2.3.0",
        uptime: "32d 8h",
        threats: 892,
        scans: 6521,
        lastSeen: "5 minutes ago",
        description: "Active defense system for threat mitigation",
        cpu: "8%",
        memory: "1.8 GB",
        activities: [
            { type: "success", title: "Threat neutralized", time: "12 minutes ago" },
            { type: "success", title: "Firewall rules updated", time: "2 hours ago" },
            { type: "info", title: "Agent updated successfully", time: "5 hours ago" }
        ]
    },
    {
        id: 3,
        name: "Scanner-Gamma",
        type: "scanner",
        status: "warning",
        location: "AP-South-1",
        version: "v2.2.9",
        uptime: "12d 4h",
        threats: 2134,
        scans: 15672,
        lastSeen: "8 minutes ago",
        description: "Deep vulnerability scanner for infrastructure",
        cpu: "45%",
        memory: "3.8 GB",
        activities: [
            { type: "warning", title: "Critical vulnerability found", time: "10 minutes ago" },
            { type: "warning", title: "High CPU usage detected", time: "45 minutes ago" },
            { type: "info", title: "Scan cycle started", time: "2 hours ago" }
        ]
    },
    {
        id: 4,
        name: "Analyzer-Delta",
        type: "analyzer",
        status: "active",
        location: "US-West-1",
        version: "v2.3.1",
        uptime: "28d 16h",
        threats: 567,
        scans: 4321,
        lastSeen: "3 minutes ago",
        description: "Behavioral analysis and pattern recognition agent",
        cpu: "15%",
        memory: "2.1 GB",
        activities: [
            { type: "success", title: "Pattern analysis completed", time: "8 minutes ago" },
            { type: "info", title: "Data correlation in progress", time: "1 hour ago" },
            { type: "success", title: "Anomaly detected and logged", time: "4 hours ago" }
        ]
    },
    {
        id: 5,
        name: "Watcher-Epsilon",
        type: "monitor",
        status: "idle",
        location: "EU-Central-1",
        version: "v2.3.0",
        uptime: "8d 22h",
        threats: 234,
        scans: 1876,
        lastSeen: "1 hour ago",
        description: "Passive monitoring agent for low-priority zones",
        cpu: "3%",
        memory: "0.9 GB",
        activities: [
            { type: "info", title: "Entered idle mode", time: "1 hour ago" },
            { type: "info", title: "Routine check completed", time: "3 hours ago" },
            { type: "success", title: "System health verified", time: "6 hours ago" }
        ]
    },
    {
        id: 6,
        name: "Protector-Zeta",
        type: "defender",
        status: "active",
        location: "AP-Northeast-1",
        version: "v2.3.1",
        uptime: "56d 3h",
        threats: 3421,
        scans: 9876,
        lastSeen: "1 minute ago",
        description: "Primary defense layer for critical infrastructure",
        cpu: "18%",
        memory: "2.8 GB",
        activities: [
            { type: "success", title: "DDoS attack mitigated", time: "2 minutes ago" },
            { type: "success", title: "Traffic normalized", time: "30 minutes ago" },
            { type: "info", title: "Rules synchronized", time: "2 hours ago" }
        ]
    },
    {
        id: 7,
        name: "Probe-Theta",
        type: "scanner",
        status: "active",
        location: "US-East-2",
        version: "v2.2.8",
        uptime: "5d 11h",
        threats: 445,
        scans: 3210,
        lastSeen: "4 minutes ago",
        description: "Automated penetration testing agent",
        cpu: "22%",
        memory: "2.5 GB",
        activities: [
            { type: "info", title: "Penetration test initiated", time: "15 minutes ago" },
            { type: "success", title: "Security assessment completed", time: "2 hours ago" },
            { type: "info", title: "Report generated", time: "4 hours ago" }
        ]
    },
    {
        id: 8,
        name: "Observer-Iota",
        type: "monitor",
        status: "offline",
        location: "SA-East-1",
        version: "v2.2.7",
        uptime: "0d 0h",
        threats: 89,
        scans: 456,
        lastSeen: "2 days ago",
        description: "Regional monitoring agent for South America",
        cpu: "0%",
        memory: "0 GB",
        activities: [
            { type: "warning", title: "Connection lost", time: "2 days ago" },
            { type: "info", title: "Last successful check-in", time: "2 days ago" },
            { type: "success", title: "Routine scan completed", time: "3 days ago" }
        ]
    },
    {
        id: 9,
        name: "Insight-Kappa",
        type: "analyzer",
        status: "active",
        location: "EU-North-1",
        version: "v2.3.1",
        uptime: "19d 7h",
        threats: 1023,
        scans: 5432,
        lastSeen: "6 minutes ago",
        description: "Machine learning threat prediction agent",
        cpu: "28%",
        memory: "4.2 GB",
        activities: [
            { type: "success", title: "ML model updated", time: "20 minutes ago" },
            { type: "info", title: "Training data processed", time: "1 hour ago" },
            { type: "success", title: "Threat prediction accuracy: 98.5%", time: "3 hours ago" }
        ]
    },
    {
        id: 10,
        name: "Shield-Lambda",
        type: "defender",
        status: "idle",
        location: "AP-Southeast-1",
        version: "v2.3.0",
        uptime: "15d 18h",
        threats: 678,
        scans: 3456,
        lastSeen: "30 minutes ago",
        description: "Backup defense system on standby",
        cpu: "5%",
        memory: "1.2 GB",
        activities: [
            { type: "info", title: "Standby mode activated", time: "30 minutes ago" },
            { type: "success", title: "Backup sync completed", time: "2 hours ago" },
            { type: "info", title: "Health check passed", time: "4 hours ago" }
        ]
    },
    {
        id: 11,
        name: "Investigator-Mu",
        type: "analyzer",
        status: "warning",
        location: "US-West-2",
        version: "v2.2.9",
        uptime: "7d 9h",
        threats: 1567,
        scans: 7890,
        lastSeen: "15 minutes ago",
        description: "Forensic analysis and incident investigation agent",
        cpu: "67%",
        memory: "5.1 GB",
        activities: [
            { type: "warning", title: "Memory threshold exceeded", time: "20 minutes ago" },
            { type: "info", title: "Deep analysis in progress", time: "1 hour ago" },
            { type: "success", title: "Incident trace completed", time: "3 hours ago" }
        ]
    },
    {
        id: 12,
        name: "Radar-Nu",
        type: "scanner",
        status: "active",
        location: "EU-South-1",
        version: "v2.3.1",
        uptime: "23d 14h",
        threats: 891,
        scans: 5678,
        lastSeen: "7 minutes ago",
        description: "Continuous security posture scanner",
        cpu: "16%",
        memory: "2.3 GB",
        activities: [
            { type: "success", title: "Compliance check passed", time: "10 minutes ago" },
            { type: "info", title: "Scanning assets", time: "1 hour ago" },
            { type: "success", title: "Zero-day vulnerability check", time: "5 hours ago" }
        ]
    }
];

// State management
let agents = [...mockAgents];
let filteredAgents = [...agents];

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    renderAgents();
    updateStats();
    attachEventListeners();
});

// Event listeners
function attachEventListeners() {
    document.getElementById('searchInput').addEventListener('input', handleSearch);
    document.getElementById('statusFilter').addEventListener('change', handleFilter);
    document.getElementById('typeFilter').addEventListener('change', handleFilter);
    document.getElementById('addAgentBtn').addEventListener('click', handleAddAgent);
    document.getElementById('refreshBtn').addEventListener('click', handleRefresh);
    document.getElementById('modalClose').addEventListener('click', closeModal);
    
    // Close modal when clicking outside
    document.getElementById('agentModal').addEventListener('click', (e) => {
        if (e.target.id === 'agentModal') {
            closeModal();
        }
    });
}

// Render agents
function renderAgents() {
    const grid = document.getElementById('agentsGrid');
    
    if (filteredAgents.length === 0) {
        grid.innerHTML = `
            <div class="empty-state">
                <svg viewBox="0 0 20 20" fill="currentColor">
                    <path d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"/>
                </svg>
                <h3>No agents found</h3>
                <p>Try adjusting your filters or search terms</p>
            </div>
        `;
        return;
    }
    
    grid.innerHTML = filteredAgents.map(agent => `
        <div class="agent-card" onclick="showAgentDetails(${agent.id})">
            <div class="agent-header">
                <div class="agent-info">
                    <div class="agent-name">${agent.name}</div>
                    <div class="agent-type">${agent.type}</div>
                </div>
                <div class="agent-status ${agent.status}">
                    <span class="status-dot"></span>
                    ${agent.status}
                </div>
            </div>
            <div class="agent-details">
                <div class="agent-detail">
                    <span class="detail-label">Location</span>
                    <span class="detail-value">${agent.location}</span>
                </div>
                <div class="agent-detail">
                    <span class="detail-label">Version</span>
                    <span class="detail-value">${agent.version}</span>
                </div>
                <div class="agent-detail">
                    <span class="detail-label">Uptime</span>
                    <span class="detail-value">${agent.uptime}</span>
                </div>
                <div class="agent-detail">
                    <span class="detail-label">Last Seen</span>
                    <span class="detail-value">${agent.lastSeen}</span>
                </div>
            </div>
            <div class="agent-metrics">
                <div class="metric">
                    <div class="metric-value">${agent.threats.toLocaleString()}</div>
                    <div class="metric-label">Threats</div>
                </div>
                <div class="metric">
                    <div class="metric-value">${agent.scans.toLocaleString()}</div>
                    <div class="metric-label">Scans</div>
                </div>
            </div>
        </div>
    `).join('');
}

// Update statistics
function updateStats() {
    const stats = {
        active: agents.filter(a => a.status === 'active').length,
        idle: agents.filter(a => a.status === 'idle').length,
        warning: agents.filter(a => a.status === 'warning').length,
        offline: agents.filter(a => a.status === 'offline').length
    };
    
    document.getElementById('activeCount').textContent = stats.active;
    document.getElementById('idleCount').textContent = stats.idle;
    document.getElementById('warningCount').textContent = stats.warning;
    document.getElementById('offlineCount').textContent = stats.offline;
}

// Search handler
function handleSearch(e) {
    const searchTerm = e.target.value.toLowerCase();
    applyFilters();
    
    if (searchTerm) {
        filteredAgents = filteredAgents.filter(agent => 
            agent.name.toLowerCase().includes(searchTerm) ||
            agent.type.toLowerCase().includes(searchTerm) ||
            agent.location.toLowerCase().includes(searchTerm)
        );
    }
    
    renderAgents();
}

// Filter handler
function handleFilter() {
    applyFilters();
    renderAgents();
}

function applyFilters() {
    const statusFilter = document.getElementById('statusFilter').value;
    const typeFilter = document.getElementById('typeFilter').value;
    
    filteredAgents = [...agents];
    
    if (statusFilter !== 'all') {
        filteredAgents = filteredAgents.filter(agent => agent.status === statusFilter);
    }
    
    if (typeFilter !== 'all') {
        filteredAgents = filteredAgents.filter(agent => agent.type === typeFilter);
    }
}

// Show agent details modal
function showAgentDetails(agentId) {
    const agent = agents.find(a => a.id === agentId);
    if (!agent) return;
    
    const modal = document.getElementById('agentModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    
    modalTitle.textContent = agent.name;
    
    modalBody.innerHTML = `
        <div class="modal-section">
            <h3>Agent Information</h3>
            <div class="modal-info-grid">
                <div class="modal-info-item">
                    <span class="info-label">Status</span>
                    <span class="info-value">
                        <span class="agent-status ${agent.status}">
                            <span class="status-dot"></span>
                            ${agent.status}
                        </span>
                    </span>
                </div>
                <div class="modal-info-item">
                    <span class="info-label">Type</span>
                    <span class="info-value">${agent.type}</span>
                </div>
                <div class="modal-info-item">
                    <span class="info-label">Location</span>
                    <span class="info-value">${agent.location}</span>
                </div>
                <div class="modal-info-item">
                    <span class="info-label">Version</span>
                    <span class="info-value">${agent.version}</span>
                </div>
                <div class="modal-info-item">
                    <span class="info-label">Uptime</span>
                    <span class="info-value">${agent.uptime}</span>
                </div>
                <div class="modal-info-item">
                    <span class="info-label">Last Seen</span>
                    <span class="info-value">${agent.lastSeen}</span>
                </div>
                <div class="modal-info-item">
                    <span class="info-label">CPU Usage</span>
                    <span class="info-value">${agent.cpu}</span>
                </div>
                <div class="modal-info-item">
                    <span class="info-label">Memory</span>
                    <span class="info-value">${agent.memory}</span>
                </div>
            </div>
        </div>
        
        <div class="modal-section">
            <h3>Description</h3>
            <p style="color: var(--text-secondary); margin-top: 8px;">${agent.description}</p>
        </div>
        
        <div class="modal-section">
            <h3>Performance Metrics</h3>
            <div class="modal-info-grid">
                <div class="modal-info-item">
                    <span class="info-label">Threats Detected</span>
                    <span class="info-value">${agent.threats.toLocaleString()}</span>
                </div>
                <div class="modal-info-item">
                    <span class="info-label">Scans Completed</span>
                    <span class="info-value">${agent.scans.toLocaleString()}</span>
                </div>
            </div>
        </div>
        
        <div class="modal-section">
            <h3>Recent Activity</h3>
            <div class="activity-list">
                ${agent.activities.map(activity => `
                    <div class="activity-item">
                        <div class="activity-icon ${activity.type}">
                            ${getActivityIcon(activity.type)}
                        </div>
                        <div class="activity-content">
                            <div class="activity-title">${activity.title}</div>
                            <div class="activity-time">${activity.time}</div>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
    
    modal.classList.add('active');
}

// Close modal
function closeModal() {
    document.getElementById('agentModal').classList.remove('active');
}

// Get activity icon SVG
function getActivityIcon(type) {
    const icons = {
        success: '<svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"/></svg>',
        warning: '<svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"/></svg>',
        info: '<svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"/></svg>'
    };
    return icons[type] || icons.info;
}

// Handle add agent (demo)
function handleAddAgent() {
    alert('Add Agent functionality - This is a demo UI. In production, this would open a form to add a new agent.');
}

// Handle refresh
function handleRefresh() {
    const btn = document.getElementById('refreshBtn');
    btn.classList.add('loading');
    
    // Simulate refresh
    setTimeout(() => {
        // Randomly update some agent statuses for demo
        agents.forEach(agent => {
            if (Math.random() > 0.8) {
                agent.lastSeen = 'Just now';
            }
        });
        
        applyFilters();
        const searchTerm = document.getElementById('searchInput').value.toLowerCase();
        if (searchTerm) {
            filteredAgents = filteredAgents.filter(agent => 
                agent.name.toLowerCase().includes(searchTerm) ||
                agent.type.toLowerCase().includes(searchTerm) ||
                agent.location.toLowerCase().includes(searchTerm)
            );
        }
        
        renderAgents();
        updateStats();
        btn.classList.remove('loading');
    }, 1000);
}

// Make showAgentDetails available globally
window.showAgentDetails = showAgentDetails;
