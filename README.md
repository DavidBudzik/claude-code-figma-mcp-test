# AI Security - Agents Inventory

A modern, responsive web-based dashboard for managing AI security agents. This is a demo project focused on UI/UX design for security applications.

## Features

- **Real-time Agent Monitoring**: View and monitor all security agents with live status indicators
- **Advanced Filtering**: Filter agents by status (Active, Idle, Warning, Offline) and type (Monitor, Scanner, Analyzer, Defender)
- **Search Functionality**: Quickly find agents by name, type, or location
- **Detailed Agent Information**: Click on any agent to view comprehensive details including:
  - Agent metrics and performance data
  - Recent activity logs
  - System resource usage (CPU, Memory)
  - Uptime and version information
- **Statistics Dashboard**: Quick overview of agent health with status counts
- **Responsive Design**: Fully responsive layout that works on desktop, tablet, and mobile devices
- **Modern UI**: Dark theme with gradient accents and smooth animations

## Getting Started

### Installation

No installation required! This is a pure HTML/CSS/JavaScript application.

### Running the Application

1. Clone the repository:
   ```bash
   git clone https://github.com/DavidBudzik/claude-code-figma-mcp-test.git
   cd claude-code-figma-mcp-test
   ```

2. Open `index.html` in your web browser:
   - **Option 1**: Double-click the `index.html` file
   - **Option 2**: Use a local web server (recommended):
     ```bash
     # Using Python 3
     python -m http.server 8000
     
     # Using Node.js http-server
     npx http-server
     ```
   
3. Navigate to `http://localhost:8000` in your browser

## Demo Data

The application includes 12 mock agents with various statuses and types:

- **Monitors**: Sentinel-Alpha, Watcher-Epsilon, Observer-Iota
- **Defenders**: Guardian-Beta, Protector-Zeta, Shield-Lambda
- **Scanners**: Scanner-Gamma, Probe-Theta, Radar-Nu
- **Analyzers**: Analyzer-Delta, Insight-Kappa, Investigator-Mu

## File Structure

```
├── index.html      # Main HTML structure
├── styles.css      # All styling and responsive design
├── app.js          # JavaScript functionality and mock data
└── README.md       # This file
```

## Technology Stack

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with CSS Grid, Flexbox, and custom properties
- **Vanilla JavaScript**: No frameworks - pure JavaScript for maximum performance
- **Google Fonts**: Inter font family for modern typography

## Features Breakdown

### Agent Cards
Each agent card displays:
- Agent name and type
- Current status with visual indicator
- Location and version
- Uptime and last seen timestamp
- Threat detection and scan completion metrics

### Status Indicators
- 🟢 **Active**: Agent is operational and monitoring
- ⚪ **Idle**: Agent is on standby
- 🟡 **Warning**: Agent requires attention
- 🔴 **Offline**: Agent is not responding

### Agent Types
- **Monitor**: Network traffic and activity monitoring
- **Defender**: Active threat defense and mitigation
- **Scanner**: Vulnerability scanning and assessment
- **Analyzer**: Behavioral analysis and pattern recognition

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Future Enhancements

This is a UI/UX demo. In a production environment, you would add:
- Backend API integration
- Real-time WebSocket updates
- User authentication
- Agent configuration management
- Alert and notification system
- Historical data and analytics
- Export and reporting features

## License

This is a demo project for UI/UX purposes.

## Contributing

This is a demonstration project. Feel free to fork and customize for your own needs.