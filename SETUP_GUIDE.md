# 🥗 NUTRITION TRACEABILITY DAPP - SETUP GUIDE

DAPP Blockchain untuk Traceability Informasi Nutrisi dan Certificate of Analysis (CoA) Produk Pangan.

## 📋 Prasyarat Teknis

- Node.js v16+ (cek dengan `node --version`)
- npm v8+ (cek dengan `npm --version`)
- MetaMask browser extension (dari https://metamask.io)
- Hardhat sudah terinstall
- React sudah terinstall (jika belum, ikuti step 7)

---

## 🚀 STEP-BY-STEP SETUP & RUN

### **STEP 1: Compile Smart Contract**

```bash
cd D:\Blockchain
npx hardhat compile
```

**Output yang diharapkan:**
```
Compiled 1 Solidity file successfully
```

---

### **STEP 2: Jalankan Hardhat Local Node**

Buka **terminal baru** dan jalankan:

```bash
cd D:\Blockchain
npx hardhat node
```

**Output yang diharapkan:**
```
Started HTTP and WebSocket JSON-RPC server at http://127.0.0.1:8545/

Account #0: 0x1234567890abcdef... (1000 ETH)
Account #1: 0x2234567890abcdef... (1000 ETH)
...
```

⚠️ **JANGAN TUTUP TERMINAL INI** - harus tetap running!

Ini adalah local blockchain yang akan kita gunakan untuk testing.

---

### **STEP 3: Deploy Smart Contract** 

Buka **terminal baru lagi** dan jalankan:

```bash
cd D:\Blockchain
npx hardhat run scripts/deploy-nutrition.ts --network localhost
```

**Output yang diharapkan:**
```
=== 🚀 Memulai Deploy Smart Contract ===

📍 Deploying dari akun: 0x1234567890abcdef...
💰 Saldo akun: 1000.0 ETH

⏳ Mengompilasi contract...
⏳ Deploying NutritionTraceability contract ke network...

✅ Deploy Berhasil!

=== INFORMASI CONTRACT ===
📄 Contract Name: NutritionTraceability
📌 Contract Address: 0x5FbDB2315678afccB333f8a9c0674d9d1b7d7D12
🔗 Deployer Address: 0x1234567890abcdef...
==========================
```

💾 **SALIN CONTRACT ADDRESS - AKAN DIGUNAKAN DI FRONTEND!**

---

### **STEP 4: Setup & Run Frontend React**

#### **OPSI A: Jika React SUDAH ADA (folder `frontend/` sudah ada)**

1. Buka file `frontend/src/App.tsx`
2. Ganti line ini dengan CONTRACT ADDRESS dari Step 3:

```typescript
const CONTRACT_ADDRESS = "0x5FbDB2315678afccB333f8a9c0674d9d1b7d7D12";
```

3. Jalankan frontend:

```bash
cd D:\Blockchain\frontend
npm install ethers
npm start
```

#### **OPSI B: Jika React BELUM ADA (tidak ada folder `frontend/`)**

Jalankan command berikut dari D:\Blockchain:

```bash
npx create-react-app frontend --template typescript
cd frontend
npm install ethers
```

Kemudian, **copy** file-file berikut ke folder yang sesuai:

**File 1:** Copy `frontend/src/App.tsx` dari repository
- Letakkan di: `D:\Blockchain\frontend\src\App.tsx`
- Ganti CONTRACT_ADDRESS dengan address dari Step 3

**File 2:** Copy `frontend/src/App.css` dari repository
- Letakkan di: `D:\Blockchain\frontend\src\App.css`

Setelah itu, jalankan:

```bash
cd D:\Blockchain\frontend
npm start
```

**Output yang diharapkan:**
```
Compiled successfully!
Local: http://localhost:3000
```

Frontend akan otomatis buka di browser.

---

### **STEP 5: Setup MetaMask**

#### **A. Pastikan MetaMask sudah terinstall:**
- Install dari https://metamask.io

#### **B. Tambah Hardhat Local Network ke MetaMask:**

1. Buka MetaMask → klik Settings
2. Pilih Networks → Add a network
3. Masukkan:
   - **Network name:** Hardhat Local
   - **RPC URL:** http://127.0.0.1:8545
   - **Chain ID:** 31337
   - **Currency symbol:** ETH
4. Klik Save

#### **C. Import Account dari Hardhat Node:**

1. Di terminal Hardhat (Step 2), lihat private key Account #0
2. Buka MetaMask → Import account → paste private key
3. Klik Import

**Sekarang MetaMask sudah punya 1000 ETH untuk testing!**

---

### **STEP 6: Test DAPP**

1. Buka http://localhost:3000 (frontend React)
2. Klik tombol **"Connect MetaMask"**
3. Pilih akun Hardhat yang sudah diimport
4. Klik **Approve** di MetaMask popup

**Sekarang Anda sudah connected!**

---

### **STEP 7: Gunakan DAPP**

#### **Fitur 1: Daftar Produk Baru**

1. Isi form:
   - **Product Name:** Susu Nutrisi Premium
   - **Nutrition Facts:** `{"protein":"3.2g","calcium":"120mg"}`
   - **CoA Hash:** QmXxxx123abc
2. Klik **"Record Product"**
3. Confirm transaction di MetaMask
4. Tunggu ~2 detik, akan ada notifikasi sukses

#### **Fitur 2: Ambil Data Produk**

1. Masukkan **Product ID:** 1
2. Klik **"Get Product"**
3. Data produk akan tampil di bawah

---

## 🔧 Troubleshooting

### **Error: "RPC error: -32700 Parse error"**
→ Pastikan Hardhat node masih running (Step 2)

### **Error: "Contract not found"**
→ Pastikan contract sudah di-deploy (Step 3) dan ADDRESS sudah di-update di frontend

### **MetaMask tidak muncul popup**
→ Refresh browser atau check MetaMask extension

### **Transaction failed**
→ Check saldo akun di MetaMask (harus ada ETH)

---

## 📁 Struktur File

```
D:\Blockchain\
├── contracts/
│   └── NutritionTraceability.sol    (Smart Contract)
├── scripts/
│   └── deploy-nutrition.ts           (Deploy Script)
├── frontend/
│   └── src/
│       └── App.tsx                   (React Frontend)
├── hardhat.config.ts
├── package.json
└── SETUP_GUIDE.md                    (File ini)
```

---

## 📝 Spesifikasi Smart Contract

### **Struct: Product**
```solidity
struct NutritionProduct {
    uint256 productId;          // ID unik produk
    string productName;         // Nama produk
    string nutritionInfo;       // Info nutrisi (JSON)
    string coaHash;             // Hash CoA
    address producerAddress;    // Alamat produsen
    uint256 registrationTime;   // Timestamp
}
```

### **Fungsi Utama:**

- `recordProduct(name, nutritionFacts, coaHash)` - Daftar produk baru
- `getProduct(productId)` - Ambil data produk
- `productCounter` - Total produk terdaftar

---

## 🎓 Untuk Tugas Kuliah

Presentasi fokus pada:
1. **Architecture:** Solidity + Hardhat + React
2. **Smart Contract:** Struct, Mapping, Events
3. **Frontend Integration:** ethers.js untuk interaksi
4. **Security:** Immutable data, No update/delete
5. **Use Case:** Traceability Produk Pangan

---

## ⚠️ PENTING!

- ✅ Selalu jalankan Hardhat node dulu sebelum frontend
- ✅ Jangan tutup terminal Hardhat node
- ✅ Update contract address di App.tsx
- ✅ Restart browser jika ada error
- ✅ Gunakan akun yang sama di MetaMask

---

**Dibuat untuk: Tugas Besar Blockchain - S1 Teknologi Informasi**
