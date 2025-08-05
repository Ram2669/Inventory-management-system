# 🚀 HOW TO RUN - SRI LAKSHMI ENTERPRISES Inventory Management System

## 📋 Prerequisites

Before running the project, ensure you have the following installed:

- **Node.js** (v18.20.8 or higher)
- **npm** (v10.8.2 or higher) 
- **Python** (v3.8 or higher)
- **PostgreSQL** (v13 or higher)
- **Redis** (v6 or higher)
- **Git**

## 🔧 System Setup

### 1. **Database Setup**
```bash
# Install and start PostgreSQL
brew install postgresql
brew services start postgresql

# Install and start Redis
brew install redis
brew services start redis
```

### 2. **Node.js Version Management**
```bash
# Install nvm (Node Version Manager)
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash

# Install and use Node.js 18.20.8
nvm install 18.20.8
nvm use 18.20.8
```

## 📁 Project Installation

### 1. **Clone the Repository**
```bash
git clone <repository-url>
cd Inventry-managment-system
```

### 2. **Backend Setup**
```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env

# Configure your .env file with:
# DATABASE_URL="postgresql://username:password@localhost:5432/inventory_db"
# REDIS_URL="redis://localhost:6379"
# JWT_SECRET="your-secret-key"

# Run database migrations
npx prisma migrate dev
npx prisma generate

# Seed the database with sample data
npx prisma db seed
```

### 3. **Frontend Setup**
```bash
# Navigate to frontend directory
cd ../frontend

# Install dependencies
npm install

# Set up environment variables
cp .env.local.example .env.local

# Configure your .env.local file with:
# NEXT_PUBLIC_API_URL=http://localhost:3051
# NEXT_PUBLIC_ML_API_URL=http://localhost:3053
```

### 4. **ML Service Setup**
```bash
# Navigate to ML service directory
cd ../ml-service

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On macOS/Linux:
source venv/bin/activate
# On Windows:
# venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt
```

## 🚀 Running the Application

### **Method 1: Manual Start (Recommended for Development)**

Open **3 separate terminal windows** and run:

**Terminal 1 - Backend:**
```bash
cd backend
nvm use 18.20.8
npm run dev
```

**Terminal 2 - ML Service:**
```bash
cd ml-service
source venv/bin/activate  # On Windows: venv\Scripts\activate
python -m uvicorn app.main:app --host 0.0.0.0 --port 3053 --reload
```

**Terminal 3 - Frontend:**
```bash
cd frontend
nvm use 18.20.8
npm run dev
```

### **Method 2: Using the Diagnostic Script**

```bash
# Make the script executable
chmod +x network-diagnostic.sh

# Run system health check
./network-diagnostic.sh
```

## 🌐 Access the Application

Once all services are running:

- **Frontend Application**: http://localhost:3000
- **Backend API**: http://localhost:3051
- **API Documentation**: http://localhost:3051/api-docs
- **ML Service**: http://localhost:3053
- **Health Check**: http://localhost:3051/health

## 🔐 Login Credentials

### **Admin User** (Full Access)
- **Email**: `admin@inventory.com`
- **Password**: `admin123`

### **Sales User** (Sales & POS)
- **Email**: `sales@inventory.com`
- **Password**: `admin123`

### **Inventory User** (Stock Management)
- **Email**: `inventory@inventory.com`
- **Password**: `admin123`

## 📊 Service Status Verification

Check if all services are running:

```bash
# Check Frontend (should return HTML)
curl http://localhost:3000

# Check Backend Health
curl http://localhost:3051/health

# Check ML Service
curl http://localhost:3053/health

# Test Authentication
curl -X POST "http://localhost:3051/api/auth/login" \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@inventory.com","password":"admin123"}'
```

## 🛠️ Troubleshooting

### **Common Issues:**

1. **Port Already in Use**
   ```bash
   # Kill processes on specific ports
   lsof -ti:3000 | xargs kill -9
   lsof -ti:3051 | xargs kill -9
   lsof -ti:3053 | xargs kill -9
   ```

2. **Database Connection Issues**
   ```bash
   # Check PostgreSQL status
   brew services list | grep postgresql
   
   # Restart PostgreSQL
   brew services restart postgresql
   ```

3. **Redis Connection Issues**
   ```bash
   # Check Redis status
   brew services list | grep redis
   
   # Restart Redis
   brew services restart redis
   ```

4. **Node Version Issues**
   ```bash
   # Ensure correct Node version
   nvm use 18.20.8
   
   # Clear npm cache
   npm cache clean --force
   ```

5. **Python Dependencies Issues**
   ```bash
   # Recreate virtual environment
   rm -rf venv
   python -m venv venv
   source venv/bin/activate
   pip install -r requirements.txt
   ```

## 📁 Project Structure

```
Inventry-managment-system/
├── backend/                 # Node.js API server
│   ├── src/
│   ├── prisma/
│   └── package.json
├── frontend/               # Next.js React application
│   ├── pages/
│   ├── components/
│   └── package.json
├── ml-service/            # Python FastAPI ML service
│   ├── app/
│   └── requirements.txt
├── network-diagnostic.sh   # System health checker
├── README.md               # Project overview
└── HOW_TO_RUN.md          # This file
```

## 🎯 Key Features

- **Multi-role Authentication** (Admin, Sales, Inventory)
- **Real-time Inventory Management**
- **Point of Sale (POS) System**
- **Sales Analytics & Reporting**
- **ML-powered Demand Forecasting**
- **PDF Report Generation**
- **Customer & Supplier Management**
- **Stock Movement Tracking**

## 📞 Support

If you encounter any issues:

1. Check the **network-diagnostic.sh** output
2. Verify all services are running on correct ports
3. Check browser console for frontend errors
4. Review server logs in terminal windows
5. Ensure database and Redis are properly configured

---

**🌟 SRI LAKSHMI ENTERPRISES - Agricultural Supply Management System**

*Professional inventory management solution for agricultural businesses*
