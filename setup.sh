#!/bin/bash

# Color codes
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${GREEN}🌸 Rajeswari Silks E-Commerce Setup${NC}\n"

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo -e "${RED}❌ Node.js is not installed. Please install it first.${NC}"
    exit 1
fi

echo -e "${GREEN}✓ Node.js is installed${NC}"

# Install backend dependencies
echo -e "\n${YELLOW}Installing backend dependencies...${NC}"
cd backend
npm install

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✓ Backend dependencies installed${NC}"
else
    echo -e "${RED}❌ Failed to install backend dependencies${NC}"
    exit 1
fi

cd ..

echo -e "\n${GREEN}✓ Setup complete!${NC}\n"
echo -e "${YELLOW}To start the application:${NC}"
echo -e "  1. ${GREEN}Backend:${NC} cd backend && npm start"
echo -e "  2. ${GREEN}Frontend:${NC} Open frontend/index.html in your browser"
echo -e "\n${YELLOW}Or use:${NC} cd frontend && python -m http.server 8000"
