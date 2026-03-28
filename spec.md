# Threatix - AI-Powered Malware Detection Platform

## Overview
A comprehensive cyberpunk-themed web application for Threatix, an AI-powered malware detection platform. The application includes a landing page, file scanning capabilities, analytics dashboard, educational content, and admin panel with authentication.

## Design Requirements
- Cyberpunk aesthetic with dark background
- Neon glow effects using blue, purple, and cyan accents
- Futuristic typography
- Subtle animations and smooth transitions throughout the interface
- Glowing hover effects for interactive elements
- Professional appearance conveying advanced cybersecurity technology
- Responsive design for different screen sizes

## Authentication System
- Admin authentication using username and password
- Session management for admin panel access
- Backend stores user credentials and manages authentication state

## Page Structure

### Landing Page (Home)
- Project name: "Threatix"
- Tagline: "Intelligent Detection. Smarter Defense."
- Navigation menu with functional links: Home | About | Scanner | Dashboard | Models | Contact
- Hero section with main description and two call-to-action buttons linking to Scanner and Analytics pages
- Highlights section with four key features
- Footer with copyright text

### About Threatix Page
- Academic explanation of malware problems
- Sections: "What is Malware?", "Types of Malware" (Virus, Trojan, Worm, Ransomware, Spyware), "Why AI & ML?", "Project Objectives", and "Scope"
- Cyberpunk-themed design with glowing section headers
- Responsive text layout

### Malware Scanner Page
- Drag-and-drop file upload interface
- Support for file types: .exe, .dll, .apk, .pdf, .zip
- File type and size validation
- "Scan Now" button
- Animated scanning progress bar
- Info panel describing scan steps: feature extraction → ML analysis → prediction generation
- Status messages like "File uploaded safely!"
- Navigation to Scan Results page after completion

### Scan Results Page
- File details display: name, size, SHA-256 hash
- Color-coded status badge: 🟢 SAFE / 🔴 MALWARE DETECTED
- Prediction confidence percentage
- Malware classification and risk level
- Recommended action
- "Download Scan Report (PDF)" button
- "Scan Another File" button linking back to Scanner

### Security Analytics Page (Dashboard)
- Cyber dashboard with neon holographic cards
- Statistics: total scanned files, malware detected, safe files, accuracy rate
- Charts for malware vs safe files and detection trends (pie, bar, or line charts)
- Scan history table
- Insights section: "Most common malware type", "Detection success rate"

### Models & Technology Page
- ML and DL technical details
- Dataset description and features
- Feature extraction process explanation
- Algorithms overview: Random Forest, XGBoost, Decision Tree, CNN
- Evaluation metrics
- Neon-accented infographic style blocks
- Academic-level readability

### Admin Panel Page
- Authentication required (login form)
- Admin dashboard with:
  - Total users count
  - Total scans performed
  - Malware detection statistics
  - Dataset management (upload functionality and size display)
  - Model control (retrain model button)
  - Logs section (scan logs and error logs)
- Secure navigation within admin area

## Backend Data Storage
- User authentication credentials
- Scan history and results
- File metadata and analysis results
- Analytics data and statistics
- Admin logs and system metrics
- Dataset files for model training

## Backend Operations
- File upload and validation
- Malware scanning and analysis
- SHA-256 hash generation
- Scan report generation (PDF)
- User authentication and session management
- Analytics data aggregation
- Model retraining functionality
- Log management

## Functionality
- Multi-page application with functional navigation
- File upload and scanning capabilities
- Real-time scan progress tracking
- Analytics dashboard with data visualization
- Admin authentication and management
- PDF report generation
- Responsive design across all pages
- Consistent cyberpunk theming throughout
