#!/bin/bash

echo "Starting Civic App Development Environment..."
echo

echo "Starting Backend Server..."
cd backend && npm run dev &
BACKEND_PID=$!

sleep 3

echo "Starting Admin Frontend..."
cd ../frontend-admin && npm run dev &
ADMIN_PID=$!

sleep 3

echo "Starting User Frontend..."
cd ../frontend-user && npm run dev &
USER_PID=$!

echo
echo "All services are starting..."
echo
echo "User App: http://localhost:5173"
echo "Admin Dashboard: http://localhost:5174"
echo "Backend API: http://localhost:5000"
echo
echo "Press Ctrl+C to stop all services"

# Function to cleanup processes on exit
cleanup() {
    echo "Stopping all services..."
    kill $BACKEND_PID $ADMIN_PID $USER_PID 2>/dev/null
    exit
}

# Trap Ctrl+C
trap cleanup INT

# Wait for user to stop
wait

