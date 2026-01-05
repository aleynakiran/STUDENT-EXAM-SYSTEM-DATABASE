#!/bin/bash

echo "🚀 Student Information and Exam System - Otomatik Kurulum"
echo "=========================================================="
echo ""

# Renkler
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# 1. Backend bağımlılıklarını yükle
echo -e "${YELLOW}📦 Backend bağımlılıkları yükleniyor...${NC}"
cd server
if npm install; then
    echo -e "${GREEN}✅ Backend bağımlılıkları yüklendi${NC}"
else
    echo -e "${RED}❌ Backend bağımlılıkları yüklenirken hata oluştu${NC}"
    exit 1
fi
cd ..

# 2. Frontend bağımlılıklarını yükle
echo -e "${YELLOW}📦 Frontend bağımlılıkları yükleniyor...${NC}"
cd client
if npm install; then
    echo -e "${GREEN}✅ Frontend bağımlılıkları yüklendi${NC}"
else
    echo -e "${RED}❌ Frontend bağımlılıkları yüklenirken hata oluştu${NC}"
    exit 1
fi
cd ..

# 3. SQLite Veritabanı kurulumu
echo ""
echo -e "${YELLOW}🗄️  SQLite veritabanı kurulumu${NC}"
cd server
if npm run init-db; then
    echo -e "${GREEN}✅ SQLite veritabanı başarıyla oluşturuldu${NC}"
else
    echo -e "${RED}❌ Veritabanı oluşturulurken hata oluştu${NC}"
    exit 1
fi
cd ..

echo ""
echo -e "${GREEN}=========================================================="
echo "✅ Kurulum tamamlandı!"
echo "=========================================================="
echo ""
echo "Projeyi başlatmak için:"
echo "  1. Backend:   cd server && npm start"
echo "  2. Frontend: cd client && npm run dev"
echo ""

