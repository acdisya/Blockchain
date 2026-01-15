# 🥗 NUTRITION TRACEABILITY DAPP

> **Blockchain-Driven Nutrition Facts Traceability System**  
> Untuk Tugas Besar S1 Teknologi Informasi

## 📖 DOKUMENTASI LENGKAP

**Baca dokumentasi sesuai kebutuhan:**

1. **[README_RINGKASAN.md](README_RINGKASAN.md)** ← Ringkasan Lengkap Semua Bagian
2. **[SETUP_GUIDE.md](SETUP_GUIDE.md)** ← Panduan Setup Step-by-Step (WAJIB DIBACA)
3. **[TECHNICAL_DOCS.md](TECHNICAL_DOCS.md)** ← Dokumentasi Teknis Detail

## ⚡ QUICK START

### Terminal 1: Jalankan Blockchain
```bash
cd D:\Blockchain
npx hardhat node
```

### Terminal 2: Deploy Contract
```bash
cd D:\Blockchain
npx hardhat compile
npx hardhat run scripts/deploy-nutrition.ts --network localhost
```
💾 **SALIN CONTRACT ADDRESS!**

### Terminal 3: Jalankan Frontend
```bash
cd D:\Blockchain\frontend
npm install ethers  # Jika belum install
npm start
```

## 📁 FILE YANG SUDAH DIBUAT

✅ **Smart Contract**
- `contracts/NutritionTraceability.sol` - Contract dengan struct & mapping immutable

✅ **Deploy Script**
- `scripts/deploy-nutrition.ts` - TypeScript deploy script

✅ **Frontend React**
- `frontend/src/App.tsx` - React app dengan connect wallet, record, & get product
- `frontend/src/App.css` - Responsive styling

✅ **Dokumentasi**
- `SETUP_GUIDE.md` - Panduan setup lengkap
- `TECHNICAL_DOCS.md` - Dokumentasi teknis
- `README_RINGKASAN.md` - Ringkasan semua bagian

## 🚀 TEKNOLOGI YANG DIGUNAKAN

- **Smart Contract:** Solidity ^0.8.0
- **Backend:** Hardhat + TypeScript
- **Frontend:** React 18 + TypeScript + ethers.js v6
- **Network:** Hardhat Local (localhost:8545)
- **Wallet:** MetaMask
- **Chain ID:** 31337

## 🎯 FITUR DAPP

✅ Connect MetaMask wallet  
✅ Record produk pangan baru (dengan nutrisi & CoA hash)  
✅ Get produk data berdasarkan ID  
✅ Data immutable & transparent  
✅ Real-time blockchain interaction  

## 📚 SMART CONTRACT FEATURES

```solidity
struct NutritionProduct {
    uint256 productId;
    string productName;
    string nutritionInfo;
    string coaHash;
    address producerAddress;
    uint256 registrationTime;
}
```

**Functions:**
- `registerProduct()` - Catat produk baru
- `getProduct(id)` - Ambil data produk
- `getTotalProducts()` - Lihat total produk
- `verifyCoA(id)` - Verifikasi CoA hash

## ✅ SIAP UNTUK:

- ✅ Demo live di kelas
- ✅ Presentasi tugas besar
- ✅ Testing & development
- ✅ Extension & improvement

## 🐛 TROUBLESHOOTING

Lihat **SETUP_GUIDE.md** bagian "Troubleshooting" untuk:
- RPC error -32700
- Contract not found
- MetaMask connection issues
- Transaction failures

## 📞 NEXT STEPS

1. Baca **SETUP_GUIDE.md** untuk setup lengkap
2. Follow urutan terminal 1, 2, 3
3. Setup MetaMask
4. Test semua fitur
5. Prepare untuk presentasi

---

**Status:** ✅ Production Ready for Demo

Pertanyaan? Baca dokumentasi yang tersedia atau lihat kode dengan komentar detail!


### Make a deployment to Sepolia

This project includes an example Ignition module to deploy the contract. You can deploy this module to a locally simulated chain or to Sepolia.

To run the deployment to a local chain:

```shell
npx hardhat ignition deploy ignition/modules/Counter.ts
```

To run the deployment to Sepolia, you need an account with funds to send the transaction. The provided Hardhat configuration includes a Configuration Variable called `SEPOLIA_PRIVATE_KEY`, which you can use to set the private key of the account you want to use.

You can set the `SEPOLIA_PRIVATE_KEY` variable using the `hardhat-keystore` plugin or by setting it as an environment variable.

To set the `SEPOLIA_PRIVATE_KEY` config variable using `hardhat-keystore`:

```shell
npx hardhat keystore set SEPOLIA_PRIVATE_KEY
```

After setting the variable, you can run the deployment with the Sepolia network:

```shell
npx hardhat ignition deploy --network sepolia ignition/modules/Counter.ts
```
