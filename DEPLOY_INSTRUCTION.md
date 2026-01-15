# 🚀 DEPLOY INSTRUCTION - IKUTI DENGAN BENAR

## ⚠️ PENTING: URUTAN HARUS BENAR!

### **STEP 1: BUKA 2 TERMINAL**

Anda perlu membuka **DUA terminal PowerShell TERPISAH**.

---

### **TERMINAL A: Jalankan Hardhat Node (DULU!)**

```bash
cd D:\Blockchain
npx hardhat node
```

⏰ **TUNGGU sampai muncul:**
```
Started HTTP and WebSocket JSON-RPC server at http://127.0.0.1:8545/

Account #0: 0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266 (1000 ETH)
Private Key: 0xac0974bec39a17e36ba4a6b4d238ff944bacb476chaddf0dcd7fbee4c0e69a78
...
```

⚠️ **JANGAN TUTUP TERMINAL YANG INI!**
⚠️ **BIARKAN RUNNING SELAMANYA!**

---

### **TERMINAL B: Deploy Contract**

Buka terminal **BARU** (PowerShell baru) dan jalankan:

```bash
cd D:\Blockchain
npx hardhat compile
npx hardhat run scripts/deploy-nutrition.ts --network localhost
```

**Output yang Anda akan lihat:**
```
=== 🚀 Memulai Deploy Smart Contract ===

📍 Deploying dari akun: 0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266
💰 Saldo akun: 1000.0 ETH

⏳ Membaca contract artifacts...
⏳ Deploying NutritionTraceability contract...

✅ Deploy Berhasil!

=== INFORMASI CONTRACT ===
📄 Contract Name: NutritionTraceability
📌 Contract Address: 0x5FbDB2315678afccB333f8a9c0674d9d1b7d7D12
🔗 Deployer Address: 0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266
==========================

💡 Update CONTRACT_ADDRESS di frontend/src/App.tsx:
   const CONTRACT_ADDRESS = "0x5FbDB2315678afccB333f8a9c0674d9d1b7d7D12";
```

💾 **SALIN CONTRACT ADDRESS!**

---

### **TERMINAL C: Jalankan Frontend**

Buka terminal **KETIGA**:

```bash
cd D:\Blockchain\frontend
npm install ethers
npm start
```

**Frontend akan buka di http://localhost:3000**

---

### **STEP 2: Update CONTRACT ADDRESS di Frontend**

1. Buka file: `D:\Blockchain\frontend\src\App.tsx`
2. Cari baris: `const CONTRACT_ADDRESS = "0x5FbDB...";`
3. Ganti dengan CONTRACT ADDRESS dari TERMINAL B
4. Save file (browser akan auto-refresh)

---

### **STEP 3: Setup MetaMask**

1. Install MetaMask: https://metamask.io
2. Add Network ke MetaMask:
   - **Name:** Hardhat Local
   - **RPC URL:** http://127.0.0.1:8545
   - **Chain ID:** 31337
   - **Currency:** ETH
3. Import Account #0:
   - Private Key: `ac0974bec39a17e36ba4a6b4d238ff944bacb476chaddf0dcd7fbee4c0e69a78`

---

### **STEP 4: Test DAPP**

1. Buka http://localhost:3000
2. Klik "Connect MetaMask"
3. Approve di MetaMask popup
4. **Test Record:** Isi form → Submit → Confirm ✅
5. **Test Get:** Enter ID 1 → Get → See data ✅

---

## ⚠️ JIKA ADA ERROR:

### "Error saat deploy: Hardhat node tidak running"
→ **Lakukan:** Pastikan TERMINAL A running dengan `npx hardhat node`

### "Invalid BytesLike value"
→ **Lakukan:** Pastikan TERMINAL A running DULU sebelum deploy

### "Contract not found"
→ **Lakukan:** Jalankan `npx hardhat compile` di TERMINAL B

### "http://127.0.0.1:8545 refused to connect"
→ **Lakukan:** TERMINAL A harus running (dengan `npx hardhat node`)

---

## ✅ CHECKLIST FINAL

- [ ] TERMINAL A: `npx hardhat node` running (keep running)
- [ ] TERMINAL B: `npx hardhat compile` done
- [ ] TERMINAL B: `npx hardhat run scripts/deploy-nutrition.ts --network localhost` success
- [ ] Copy CONTRACT_ADDRESS dari output
- [ ] Update CONTRACT_ADDRESS di `frontend/src/App.tsx`
- [ ] TERMINAL C: Frontend running di http://localhost:3000
- [ ] MetaMask installed & configured
- [ ] Test record product works
- [ ] Test get product works

---

**Yang Penting: Hardhat node HARUS running DULU sebelum deploy!**

Jangan close terminal hardhat node!
