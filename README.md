# Diabetic Retinopathy Detection System

A comprehensive web application for diabetic retinopathy detection using CNN-based analysis.

## Features

- **Secure Authentication**: Login system with role-based access (Doctor/Technician)
- **Image Analysis**: Upload and analyze retinal fundus images
- **Real-time Detection**: CNN-powered diabetic retinopathy classification
- **Comprehensive Metrics**: Model performance visualization and statistics
- **Data Visualization**: Interactive charts and graphs for medical insights
- **Professional UI**: Medical-grade interface designed for clinical environments

## Tech Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Development**: Hot reload with fast refresh

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation & Setup

1. **Clone or download the project files**

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser and navigate to:**
   ```
   http://localhost:5173
   ```

### Demo Accounts

The application includes demo login functionality:

- **Doctor Account**: Click "Doctor" button on login page
- **Technician Account**: Click "Technician" button on login page
- **Manual Login**: Use any email/password combination

## Project Structure

```
src/
├── components/           # React components
│   ├── LoginPage.tsx    # Authentication interface
│   ├── Dashboard.tsx    # Main dashboard layout
│   ├── Header.tsx       # Navigation header
│   ├── Sidebar.tsx      # Navigation sidebar
│   ├── UploadSection.tsx # Image upload and analysis
│   ├── ResultsSection.tsx # Detection results display
│   ├── ModelMetricsSection.tsx # CNN performance metrics
│   └── VisualizationSection.tsx # Data visualization charts
├── types/               # TypeScript type definitions
└── App.tsx             # Main application component
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Features Overview

### 1. Authentication System
- Secure login interface
- Role-based access control
- Demo accounts for testing

### 2. Image Analysis
- Drag-and-drop image upload
- Real-time CNN processing simulation
- Confidence scoring and risk assessment
- Feature detection (microaneurysms, hemorrhages, etc.)

### 3. Results Management
- Comprehensive results table
- Patient data organization
- Export functionality
- Filtering and search capabilities

### 4. Performance Metrics
- Model accuracy, precision, recall
- Training progress visualization
- Confusion matrix display
- CNN architecture overview

### 5. Data Visualization
- DR severity distribution charts
- Age group analysis
- Feature activation maps
- Monthly screening trends

## Development

This project uses modern React development practices:

- **TypeScript** for type safety
- **Tailwind CSS** for responsive styling
- **Component-based architecture** for maintainability
- **Mock data** for demonstration purposes

## Production Deployment

To build for production:

```bash
npm run build
```

The built files will be in the `dist/` directory, ready for deployment to any static hosting service.