#!/bin/bash

echo "🔍 SRI LAKSHMI ENTERPRISES - Network Diagnostic Tool"
echo "=================================================="
echo ""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to check service status
check_service() {
    local service_name=$1
    local port=$2
    local endpoint=$3
    
    echo -n "🔍 Checking $service_name (Port $port): "
    
    if curl -s -o /dev/null -w "%{http_code}" "http://localhost:$port$endpoint" | grep -q "200"; then
        echo -e "${GREEN}✅ RUNNING${NC}"
        return 0
    else
        echo -e "${RED}❌ DOWN${NC}"
        return 1
    fi
}

# Function to check port availability
check_port() {
    local port=$1
    local service_name=$2
    
    if lsof -i :$port > /dev/null 2>&1; then
        echo -e "Port $port ($service_name): ${GREEN}✅ IN USE${NC}"
        lsof -i :$port | head -2
    else
        echo -e "Port $port ($service_name): ${RED}❌ FREE${NC}"
    fi
    echo ""
}

# Function to test authentication
test_auth() {
    echo "🔐 Testing Authentication..."
    
    local response=$(curl -s -X POST "http://localhost:3051/api/auth/login" \
        -H "Content-Type: application/json" \
        -d '{"email":"admin@inventory.com","password":"admin123"}')
    
    if echo "$response" | grep -q "success.*true"; then
        echo -e "${GREEN}✅ Authentication working${NC}"
        local token=$(echo "$response" | jq -r '.data.token' 2>/dev/null)
        if [ "$token" != "null" ] && [ "$token" != "" ]; then
            echo -e "${GREEN}✅ JWT Token generated${NC}"
            return 0
        else
            echo -e "${YELLOW}⚠️  Token extraction failed${NC}"
            return 1
        fi
    else
        echo -e "${RED}❌ Authentication failed${NC}"
        echo "Response: $response"
        return 1
    fi
}

# Function to test PDF generation
test_pdf() {
    echo "📄 Testing PDF Generation..."
    
    # Get auth token
    local token=$(curl -s -X POST "http://localhost:3051/api/auth/login" \
        -H "Content-Type: application/json" \
        -d '{"email":"admin@inventory.com","password":"admin123"}' | \
        jq -r '.data.token' 2>/dev/null)
    
    if [ "$token" == "null" ] || [ "$token" == "" ]; then
        echo -e "${RED}❌ Cannot get auth token${NC}"
        return 1
    fi
    
    # Test PDF endpoint
    local pdf_response=$(curl -s -w "%{http_code}" -X GET \
        "http://localhost:3051/api/reports/weekly-sales-pdf" \
        -H "Authorization: Bearer $token" \
        -o /dev/null)
    
    if [ "$pdf_response" == "200" ]; then
        echo -e "${GREEN}✅ PDF generation working${NC}"
        return 0
    else
        echo -e "${RED}❌ PDF generation failed (HTTP $pdf_response)${NC}"
        return 1
    fi
}

# Main diagnostic routine
echo "🚀 Starting Network Diagnostics..."
echo ""

# Check Node.js version
echo "📋 System Information:"
echo "Node.js version: $(node --version 2>/dev/null || echo 'Not found')"
echo "npm version: $(npm --version 2>/dev/null || echo 'Not found')"
echo "Current directory: $(pwd)"
echo ""

# Check port usage
echo "🔌 Port Status:"
check_port 3000 "Frontend"
check_port 3051 "Backend"
check_port 3053 "ML Service"

# Check service status
echo "🌐 Service Status:"
frontend_status=0
backend_status=0
ml_status=0

check_service "Frontend" 3000 "" || frontend_status=1
check_service "Backend" 3051 "/health" || backend_status=1
check_service "ML Service" 3053 "/health" || ml_status=1

echo ""

# Test authentication if backend is running
if [ $backend_status -eq 0 ]; then
    test_auth
    auth_status=$?
    echo ""
    
    # Test PDF generation if auth works
    if [ $auth_status -eq 0 ]; then
        test_pdf
        echo ""
    fi
else
    echo -e "${YELLOW}⚠️  Skipping authentication test (backend down)${NC}"
    echo ""
fi

# Summary
echo "📊 DIAGNOSTIC SUMMARY:"
echo "====================="

if [ $frontend_status -eq 0 ]; then
    echo -e "Frontend: ${GREEN}✅ HEALTHY${NC}"
else
    echo -e "Frontend: ${RED}❌ ISSUES${NC}"
fi

if [ $backend_status -eq 0 ]; then
    echo -e "Backend: ${GREEN}✅ HEALTHY${NC}"
else
    echo -e "Backend: ${RED}❌ ISSUES${NC}"
fi

if [ $ml_status -eq 0 ]; then
    echo -e "ML Service: ${GREEN}✅ HEALTHY${NC}"
else
    echo -e "ML Service: ${RED}❌ ISSUES${NC}"
fi

echo ""

# Recommendations
if [ $frontend_status -ne 0 ] || [ $backend_status -ne 0 ] || [ $ml_status -ne 0 ]; then
    echo "🔧 TROUBLESHOOTING RECOMMENDATIONS:"
    echo "=================================="
    
    if [ $frontend_status -ne 0 ]; then
        echo "Frontend Issues:"
        echo "  • Run: cd frontend && nvm use 18.20.8 && npm run dev"
        echo "  • Check: http://localhost:3000"
        echo ""
    fi
    
    if [ $backend_status -ne 0 ]; then
        echo "Backend Issues:"
        echo "  • Run: cd backend && nvm use 18.20.8 && npm run dev"
        echo "  • Check: http://localhost:3051/health"
        echo "  • Ensure PostgreSQL and Redis are running"
        echo ""
    fi
    
    if [ $ml_status -ne 0 ]; then
        echo "ML Service Issues:"
        echo "  • Run: cd ml-service && python -m uvicorn app.main:app --host 0.0.0.0 --port 3053 --reload"
        echo "  • Check: http://localhost:3053/health"
        echo "  • Ensure Python dependencies are installed"
        echo ""
    fi
else
    echo -e "${GREEN}🎉 ALL SERVICES HEALTHY - SRI LAKSHMI ENTERPRISES READY!${NC}"
fi

echo ""
echo "🌐 Access URLs:"
echo "  • Frontend: http://localhost:3000"
echo "  • Backend API: http://localhost:3051"
echo "  • API Docs: http://localhost:3051/api-docs"
echo "  • ML Service: http://localhost:3053"
echo ""
echo "👤 Demo Login:"
echo "  • Admin: admin@inventory.com / admin123"
echo "  • Sales: sales@inventory.com / admin123"
echo "  • Inventory: inventory@inventory.com / admin123"
