#!/bin/bash

# Books Management Application - Frontend Quick Start

echo "======================================"
echo "Books Management System - Frontend"
echo "======================================"
echo ""
echo "Prerequisites:"
echo "✓ Node.js v18+ installed"
echo "✓ npm v9+ installed"
echo "✓ Backend API running on https://localhost:5001"
echo ""

# Check if node is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed."
    echo "   Visit: https://nodejs.org/en/download"
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed."
    exit 1
fi

nodeVersion=$(node --version)
npmVersion=$(npm --version)

echo "✓ Found Node.js: $nodeVersion"
echo "✓ Found npm: $npmVersion"
echo ""

# Install dependencies
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
    
    if [ $? -ne 0 ]; then
        echo "❌ Failed to install dependencies."
        exit 1
    fi
    echo "✓ Dependencies installed successfully!"
else
    echo "✓ Dependencies already installed."
fi

echo ""
echo "🚀 Starting Angular development server..."
echo ""
echo "The application will be available at:"
echo "  🌐 http://localhost:4200"
echo ""
echo "Make sure the backend API is running at:"
echo "  🔗 https://localhost:5001/api/books"
echo ""
echo "Press Ctrl+C to stop the server"
echo ""

npm start
