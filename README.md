# Real-Time Incident Monitoring Dashboard

Real-Time Incident Monitoring Dashboard is a full-stack monitoring interface built for security and operations teams that need immediate visibility into live alerts. It combines a React frontend, Redux state management, WebSocket-based live updates, and Chart.js visualizations to present incident activity in a clear, actionable dashboard.

## Overview

This project simulates a live SOC / incident monitoring environment where alerts stream into the dashboard in real time. Teams can monitor incoming incidents, search and filter alerts, track severity distribution, and switch between admin and standard user views.

The goal is to provide a practical dashboard foundation for:
- Security operations teams
- DevOps / SRE teams
- Incident response workflows
- Real-time operational monitoring use cases

## Features

- Live alerts delivered over WebSocket
- Severity chart using Chart.js
- Search and filter functionality
- Role-based UI for `admin` and `user`
- Responsive dashboard layout
- Mock incident feed for local development and demos

## Tech Stack

- React
- Redux Toolkit
- WebSocket
- Chart.js
- Vite
- Node.js
- `ws` for the WebSocket server

## How It Works

The backend runs a lightweight WebSocket server that emits alert events at regular intervals. The frontend subscribes to that stream, stores incoming alerts in Redux, and updates the dashboard in real time.

Users can:
- View incoming alerts as they arrive
- Filter alerts by severity
- Search alerts by service, source, status, or message
- Monitor severity trends in chart form
- Switch between admin and user roles to see different UI states

## Real-Time Incident Sources

The current version uses simulated incident sources for realistic alert generation. These include:

- SIEM
- WAF
- CloudWatch
- Kubernetes
- EDR
- Uptime

These sources are mock providers used for demo purposes and can be replaced with real integrations in a production implementation.

## Example Incident Types

The dashboard simulates incident scenarios such as:

- Repeated failed login attempts
- Traffic spikes above threshold
- Elevated CPU saturation
- Database replica lag
- Suspicious outbound traffic
- Checkout latency degradation

## Use Cases

- Security alert monitoring
- Infrastructure incident tracking
- Incident response dashboards
- Operational awareness for platform teams
- Demo environment for real-time dashboard architecture

## Getting Started

### Install dependencies

npm install

Run the app
npm run dev

Build for production
npm run build

Project Structure
client/    # React frontend
server/    # WebSocket alert server

Future Improvements
Real authentication and authorization
Persistent alert storage
Alert acknowledgement and assignment
Integration with real monitoring systems
Historical reporting and analytics
Incident timeline and drill-down views

License
This project is for demo and educational use unless otherwise specified.
