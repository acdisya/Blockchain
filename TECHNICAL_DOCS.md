# 📚 TECHNICAL DOCUMENTATION - NUTRITION TRACEABILITY DAPP

## 📋 TABLE OF CONTENTS

1. [Architecture Overview](#architecture-overview)
2. [Smart Contract Details](#smart-contract-details)
3. [Frontend Architecture](#frontend-architecture)
4. [Deployment Process](#deployment-process)
5. [API Reference](#api-reference)
6. [Testing](#testing)
7. [Troubleshooting](#troubleshooting)

---

## 🏗️ Architecture Overview

### **System Components**

```
┌─────────────────────────────────────────────────────────────┐
│                     FRONTEND (React)                        │
│  ┌────────────────────────────────────────────────────────┐ │
│  │ - Connect MetaMask Wallet                              │ │
│  │ - Record Product Form                                  │ │
│  │ - Search Product by ID                                 │ │
│  │ - Display Product Data                                 │ │
│  └────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
                           ↓ (ethers.js)
┌─────────────────────────────────────────────────────────────┐
│                  SMART CONTRACT (Solidity)                  │
│  ┌────────────────────────────────────────────────────────┐ │
│  │ - NutritionTraceability Contract                       │ │
│  │ - Struct: NutritionProduct (immutable)                 │ │
│  │ - Functions: registerProduct(), getProduct()           │ │
│  │ - Events: ProductRegistered                            │ │
│  └────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
                           ↓ (JSON-RPC)
┌─────────────────────────────────────────────────────────────┐
│              HARDHAT LOCAL NETWORK (localhost:8545)          │
│  - Simulates Ethereum Blockchain                            │
│  - 10 Pre-funded accounts (1000 ETH each)                   │
│  - Instant transaction confirmation                         │
└─────────────────────────────────────────────────────────────┘
```

---

## 🔐 Smart Contract Details

### **Contract: NutritionTraceability**

**Location:** `contracts/NutritionTraceability.sol`  
**Solidity Version:** ^0.8.0  
**License:** MIT

### **Data Structure**

```solidity
struct NutritionProduct {
    uint256 productId;          // Unique product identifier
    string productName;         // Name of the food product
    string nutritionInfo;       // Nutrition information (JSON format)
    string coaHash;             // Certificate of Analysis hash
    address producerAddress;    // Producer's wallet address
    uint256 registrationTime;   // Unix timestamp of registration
}
```

### **State Variables**

| Variable | Type | Description |
|----------|------|-------------|
| `nutritionProducts` | `mapping(uint256 => NutritionProduct)` | Stores products by ID |
| `productCounter` | `uint256` | Auto-incrementing product ID counter |
| `admin` | `address` | Contract administrator (deployer) |

### **Key Features**

✅ **Immutability**
- Once recorded, product data cannot be modified or deleted
- Only `admin` can register new products

✅ **Event Logging**
```solidity
event ProductRegistered(
    uint256 indexed productId,
    string productName,
    address indexed producerAddress,
    uint256 registrationTime
);
```

✅ **Data Integrity**
- All products have immutable timestamp
- Historical record of all registered products

---

## 🎨 Frontend Architecture

### **Technology Stack**

| Layer | Technology | Version |
|-------|-----------|---------|
| **UI Framework** | React | 18.x |
| **Language** | TypeScript | 5.x |
| **Web3 Library** | ethers.js | 6.x |
| **Blockchain Interaction** | Web3Provider | Latest |
| **Wallet** | MetaMask | Latest |
| **Styling** | CSS3 | Native |

### **Component Structure**

```
App.tsx (Main Component)
├── Header Section
│   ├── Connect MetaMask Button
│   └── Account Display
├── Alert/Message Component
├── Record Product Form
│   ├── Product Name Input
│   ├── Nutrition Facts TextArea
│   ├── CoA Hash Input
│   └── Submit Button
└── Search Product Form
    ├── Product ID Input
    ├── Get Button
    └── Product Details Display
```

### **State Management**

```typescript
// Wallet & Contract
const [account, setAccount] = useState<string>("");
const [contract, setContract] = useState<ethers.Contract | null>(null);
const [isConnected, setIsConnected] = useState(false);

// Record Product Form
const [productName, setProductName] = useState("");
const [nutritionFacts, setNutritionFacts] = useState("");
const [coaHash, setCoaHash] = useState("");
const [isRecording, setIsRecording] = useState(false);

// Get Product Form
const [productId, setProductId] = useState("");
const [product, setProduct] = useState<Product | null>(null);
const [isFetching, setIsFetching] = useState(false);

// Messages
const [message, setMessage] = useState("");
const [messageType, setMessageType] = useState<"success" | "error" | "info">("info");
```

### **Key Functions**

#### **1. connectWallet()**
```typescript
// Connects to MetaMask and initializes contract instance
const connectWallet = async () => {
    const accounts = await window.ethereum.request({
        method: "eth_requestAccounts",
    });
    const provider = new ethers.BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();
    const contractInstance = new ethers.Contract(
        CONTRACT_ADDRESS,
        CONTRACT_ABI,
        signer
    );
    // ... set states
};
```

#### **2. handleRecordProduct()**
```typescript
// Records a new product on blockchain
const handleRecordProduct = async (e: React.FormEvent) => {
    const tx = await contract.registerProduct(
        productName,
        nutritionFacts,
        coaHash,
        account
    );
    await tx.wait(); // Wait for confirmation
};
```

#### **3. handleGetProduct()**
```typescript
// Fetches product data from blockchain
const handleGetProduct = async (e: React.FormEvent) => {
    const productData = await contract.getProduct(parseInt(productId));
    // ... format and display data
};
```

---

## 📦 Deployment Process

### **Phase 1: Compilation**

```bash
npx hardhat compile
```

**Process:**
- Compiles Solidity → EVM bytecode
- Generates ABI (Application Binary Interface)
- Creates artifacts in `artifacts/` directory

### **Phase 2: Network Setup**

```bash
npx hardhat node
```

**Hardhat Node Features:**
- Runs local EVM network on `http://127.0.0.1:8545`
- Pre-generates 20 accounts (1000 ETH each)
- Instant block confirmation
- Persistent state between transactions

### **Phase 3: Contract Deployment**

```bash
npx hardhat run scripts/deploy-nutrition.ts --network localhost
```

**Deploy Script Flow:**
1. Retrieves deployer account (Account #0)
2. Gets `NutritionTraceability` contract factory
3. Deploys contract to network
4. Waits for confirmation
5. Retrieves contract address
6. Displays deployment info

**Output Information:**
```
✅ Deploy Berhasil!

=== INFORMASI CONTRACT ===
📄 Contract Name: NutritionTraceability
📌 Contract Address: 0x5FbDB2315678afccB333f8a9c0674d9d1b7d7D12
🔗 Deployer Address: 0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266
==========================
```

### **Phase 4: Frontend Setup**

1. Create React TypeScript app
2. Install ethers.js
3. Update CONTRACT_ADDRESS in App.tsx
4. Run frontend on port 3000

### **Phase 5: Wallet Configuration**

1. Add Hardhat network to MetaMask:
   - **Name:** Hardhat Local
   - **RPC URL:** http://127.0.0.1:8545
   - **Chain ID:** 31337
   - **Currency:** ETH

2. Import account from Hardhat node:
   - Copy private key from terminal
   - Import into MetaMask

---

## 🔗 API Reference

### **Smart Contract Functions**

#### **registerProduct()**

```solidity
function registerProduct(
    string memory _productName,
    string memory _nutritionInfo,
    string memory _coaHash,
    address _producerAddress
) public onlyAdmin returns (uint256)
```

**Parameters:**
- `_productName` (string): Product name
- `_nutritionInfo` (string): Nutrition facts (JSON recommended)
- `_coaHash` (string): CoA IPFS hash
- `_producerAddress` (address): Producer wallet address

**Returns:** `uint256` - Product ID

**Access:** Admin only  
**Gas Cost:** ~150,000 gas (varies)

**Example Call:**
```typescript
const tx = await contract.registerProduct(
    "Premium Milk",
    '{"protein":"3.2g","calcium":"120mg"}',
    "QmXxxx123abc",
    "0x1234567890abcdef..."
);
await tx.wait();
```

---

#### **getProduct()**

```solidity
function getProduct(uint256 _productId)
    public
    view
    returns (NutritionProduct memory)
```

**Parameters:**
- `_productId` (uint256): Product ID to retrieve

**Returns:** `NutritionProduct` struct with all product data

**Access:** Public (anyone can call)  
**Gas Cost:** ~0 (read-only, no gas used)

**Example Call:**
```typescript
const product = await contract.getProduct(1);
console.log(product.productName); // "Premium Milk"
console.log(product.registrationTime); // 1705320000
```

---

### **Frontend API (ethers.js)**

#### **Provider Initialization**
```typescript
const provider = new ethers.BrowserProvider(window.ethereum);
```

#### **Signer Creation**
```typescript
const signer = await provider.getSigner();
const userAddress = await signer.getAddress();
```

#### **Contract Instance**
```typescript
const contract = new ethers.Contract(
    CONTRACT_ADDRESS,
    CONTRACT_ABI,
    signer
);
```

#### **Call vs Write**
```typescript
// View function (read-only, no gas)
const product = await contract.getProduct(1);

// State-changing function (uses gas)
const tx = await contract.registerProduct(...);
await tx.wait(); // Wait for confirmation
```

---

## 🧪 Testing

### **Manual Testing Checklist**

#### **Test 1: Contract Deployment**
- [ ] Deploy contract successfully
- [ ] Contract address is generated
- [ ] Admin is set correctly

#### **Test 2: Register Product**
- [ ] Fill all form fields
- [ ] Click "Record Product"
- [ ] MetaMask popup appears
- [ ] Transaction confirmed
- [ ] Success message shown

#### **Test 3: Retrieve Product**
- [ ] Enter valid product ID (1)
- [ ] Click "Get Product"
- [ ] Product details displayed correctly
- [ ] Timestamp is readable

#### **Test 4: Error Handling**
- [ ] Enter invalid product ID (-1) → Shows error
- [ ] Disconnect wallet → Shows "Connect wallet" message
- [ ] Insufficient data → Shows validation error

#### **Test 5: MetaMask Integration**
- [ ] Wallet connects successfully
- [ ] Account address displays correctly
- [ ] Transaction signing works
- [ ] Account switching works

---

## 🐛 Troubleshooting

### **Error: "RPC Error: -32700 Parse error"**

**Cause:** Hardhat node not running

**Solution:**
```bash
# Terminal 1: Start Hardhat node
npx hardhat node

# Terminal 2: Deploy contract
npx hardhat run scripts/deploy-nutrition.ts --network localhost

# Terminal 3: Run frontend
cd frontend && npm start
```

---

### **Error: "Contract not found"**

**Cause:** Wrong CONTRACT_ADDRESS in App.tsx

**Solution:**
1. Get correct address from deploy output
2. Update `const CONTRACT_ADDRESS = "0x..."` in App.tsx
3. Refresh browser

---

### **Error: "MetaMask not connected"**

**Cause:** MetaMask not installed or not connected

**Solution:**
1. Install MetaMask from https://metamask.io
2. Add Hardhat network to MetaMask
3. Switch to Hardhat network
4. Click "Connect MetaMask" button in app

---

### **Error: "Transaction reverted"**

**Possible Causes:**
- User is not admin
- Insufficient gas
- Invalid input data

**Solution:**
1. Check account is deployer (Account #0 from Hardhat)
2. Ensure Hardhat network shows 1000 ETH balance
3. Validate form inputs before submission

---

## 📊 Data Flow Diagram

```
User Input (Form)
       ↓
   Validation
       ↓
Create Transaction
       ↓
   MetaMask Sign
       ↓
Send to Hardhat Node
       ↓
EVM Execution
       ↓
Update State
       ↓
Emit Event
       ↓
Return Response
       ↓
Update Frontend UI
```

---

## 🔐 Security Considerations

### **Current Implementation**
- ✅ Immutable data (no update/delete functions)
- ✅ Admin-only product registration
- ✅ Timestamp recording for audit trail
- ⚠️ No access control on getProduct() (public read)

### **For Production**
- Add role-based access control (RBAC)
- Implement DAO governance
- Add batch operations
- Consider upgradeable contracts
- Add comprehensive audit logging

---

## 📖 References

- [Solidity Docs](https://docs.soliditylang.org/)
- [Hardhat Documentation](https://hardhat.org/)
- [ethers.js v6 Docs](https://docs.ethers.org/v6/)
- [MetaMask Developer Docs](https://docs.metamask.io/)

---

**Created for:** Educational purposes (S1 Teknologi Informasi)  
**Last Updated:** January 2026
