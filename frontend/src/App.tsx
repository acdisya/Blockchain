import { useState, useEffect } from 'react';
import { ethers } from 'ethers';
import './App.css';

// ============ CONTRACT CONFIGURATION ============
const CONTRACT_ADDRESS = "0x5FbDB2315678afccB333f8a9c0674d9d1b7d7D12"; // GANTI DENGAN ADDRESS DARI DEPLOY!

const CONTRACT_ABI = [
    {
        inputs: [
            { name: "_productName", type: "string" },
            { name: "_nutritionInfo", type: "string" },
            { name: "_coaHash", type: "string" },
            { name: "_producerAddress", type: "address" },
        ],
        name: "registerProduct",
        outputs: [{ name: "", type: "uint256" }],
        stateMutability: "nonpayable",
        type: "function",
    },
    {
        inputs: [{ name: "_productId", type: "uint256" }],
        name: "getProduct",
        outputs: [
            {
                components: [
                    { name: "productId", type: "uint256" },
                    { name: "productName", type: "string" },
                    { name: "nutritionInfo", type: "string" },
                    { name: "coaHash", type: "string" },
                    { name: "producerAddress", type: "address" },
                    { name: "registrationTime", type: "uint256" },
                ],
                name: "",
                type: "tuple",
            },
        ],
        stateMutability: "view",
        type: "function",
    },
];

interface Product {
    productId: string;
    productName: string;
    nutritionInfo: string;
    coaHash: string;
    producerAddress: string;
    registrationTime: string;
}

function App() {
    // ============ STATE MANAGEMENT ============
    const [account, setAccount] = useState<string>("");
    const [contract, setContract] = useState<ethers.Contract | null>(null);
    const [isConnected, setIsConnected] = useState(false);

    // Form Record Product
    const [productName, setProductName] = useState("");
    const [nutritionFacts, setNutritionFacts] = useState("");
    const [coaHash, setCoaHash] = useState("");
    const [isRecording, setIsRecording] = useState(false);

    // Form Get Product
    const [productId, setProductId] = useState("");
    const [product, setProduct] = useState<Product | null>(null);
    const [isFetching, setIsFetching] = useState(false);

    // Status messages
    const [message, setMessage] = useState("");
    const [messageType, setMessageType] = useState<"success" | "error" | "info">(
        "info"
    );

    // ============ CONNECT METAMASK ============
    const connectWallet = async () => {
        try {
            if (!window.ethereum) {
                showMessage("Please install MetaMask!", "error");
                return;
            }

            // Request account access
            const accounts = await window.ethereum.request({
                method: "eth_requestAccounts",
            });

            const selectedAccount = accounts[0];
            setAccount(selectedAccount);

            // Initialize provider and signer
            const provider = new ethers.BrowserProvider(window.ethereum);
            const signer = await provider.getSigner();

            // Initialize contract
            const contractInstance = new ethers.Contract(
                CONTRACT_ADDRESS,
                CONTRACT_ABI,
                signer
            );

            setContract(contractInstance);
            setIsConnected(true);
            showMessage(`Connected! Account: ${selectedAccount.slice(0, 10)}...`, "success");
        } catch (error: any) {
            showMessage(`Error: ${error.message}`, "error");
        }
    };

    // ============ RECORD PRODUCT ============
    const handleRecordProduct = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!contract || !isConnected) {
            showMessage("Please connect wallet first!", "error");
            return;
        }

        if (!productName || !nutritionFacts || !coaHash) {
            showMessage("Please fill all fields!", "error");
            return;
        }

        try {
            setIsRecording(true);
            showMessage("Recording product... Please confirm in MetaMask", "info");

            // Call smart contract function
            const tx = await contract.registerProduct(
                productName,
                nutritionFacts,
                coaHash,
                account
            );

            showMessage("Transaction sent! Waiting for confirmation...", "info");

            // Wait for transaction confirmation
            await tx.wait();

            showMessage("✅ Product recorded successfully!", "success");

            // Reset form
            setProductName("");
            setNutritionFacts("");
            setCoaHash("");
        } catch (error: any) {
            showMessage(`Error: ${error.reason || error.message}`, "error");
        } finally {
            setIsRecording(false);
        }
    };

    // ============ GET PRODUCT ============
    const handleGetProduct = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!contract || !isConnected) {
            showMessage("Please connect wallet first!", "error");
            return;
        }

        if (!productId) {
            showMessage("Please enter product ID!", "error");
            return;
        }

        try {
            setIsFetching(true);
            showMessage("Fetching product data...", "info");

            const productData = await contract.getProduct(parseInt(productId));

            setProduct({
                productId: productData[0].toString(),
                productName: productData[1],
                nutritionInfo: productData[2],
                coaHash: productData[3],
                producerAddress: productData[4],
                registrationTime: new Date(
                    parseInt(productData[5]) * 1000
                ).toLocaleString(),
            });

            showMessage("✅ Product data loaded!", "success");
        } catch (error: any) {
            showMessage("Product not found!", "error");
            setProduct(null);
        } finally {
            setIsFetching(false);
        }
    };

    // ============ HELPER FUNCTIONS ============
    const showMessage = (msg: string, type: "success" | "error" | "info") => {
        setMessage(msg);
        setMessageType(type);
        setTimeout(() => setMessage(""), 5000);
    };

    // ============ RENDER ============
    return (
        <div className="App">
            <div className="container">
                {/* HEADER */}
                <header className="header">
                    <h1>🥗 Nutrition Traceability DAPP</h1>
                    <p>Blockchain-Driven Nutrition Facts Traceability System</p>

                    {!isConnected ? (
                        <button onClick={connectWallet} className="btn-primary">
                            Connect MetaMask
                        </button>
                    ) : (
                        <div className="account-info">
                            <span className="connected-badge">✓ Connected</span>
                            <code>{account.slice(0, 10)}...{account.slice(-8)}</code>
                        </div>
                    )}
                </header>

                {/* MESSAGE ALERT */}
                {message && (
                    <div className={`alert alert-${messageType}`}>
                        {message}
                    </div>
                )}

                {isConnected && (
                    <>
                        {/* MAIN CONTENT */}
                        <div className="content-grid">
                            {/* RECORD PRODUCT FORM */}
                            <div className="card">
                                <h2>📝 Record Product</h2>
                                <form onSubmit={handleRecordProduct}>
                                    <div className="form-group">
                                        <label>Product Name</label>
                                        <input
                                            type="text"
                                            value={productName}
                                            onChange={(e) => setProductName(e.target.value)}
                                            placeholder="e.g., Premium Nutrition Milk"
                                            disabled={isRecording}
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label>Nutrition Facts (JSON)</label>
                                        <textarea
                                            value={nutritionFacts}
                                            onChange={(e) => setNutritionFacts(e.target.value)}
                                            placeholder='{"protein":"3.2g","calcium":"120mg"}'
                                            rows={3}
                                            disabled={isRecording}
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label>CoA Hash</label>
                                        <input
                                            type="text"
                                            value={coaHash}
                                            onChange={(e) => setCoaHash(e.target.value)}
                                            placeholder="QmXxxx..."
                                            disabled={isRecording}
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        className="btn-primary"
                                        disabled={isRecording}
                                    >
                                        {isRecording ? "Recording..." : "Record Product"}
                                    </button>
                                </form>
                            </div>

                            {/* GET PRODUCT FORM */}
                            <div className="card">
                                <h2>🔍 Search Product</h2>
                                <form onSubmit={handleGetProduct}>
                                    <div className="form-group">
                                        <label>Product ID</label>
                                        <input
                                            type="number"
                                            value={productId}
                                            onChange={(e) => setProductId(e.target.value)}
                                            placeholder="e.g., 1"
                                            min="1"
                                            disabled={isFetching}
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        className="btn-primary"
                                        disabled={isFetching}
                                    >
                                        {isFetching ? "Loading..." : "Get Product"}
                                    </button>
                                </form>

                                {/* PRODUCT DETAILS */}
                                {product && (
                                    <div className="product-details">
                                        <h3>Product Details</h3>
                                        <div className="detail-field">
                                            <strong>ID:</strong> {product.productId}
                                        </div>
                                        <div className="detail-field">
                                            <strong>Name:</strong> {product.productName}
                                        </div>
                                        <div className="detail-field">
                                            <strong>Nutrition:</strong> {product.nutritionInfo}
                                        </div>
                                        <div className="detail-field">
                                            <strong>CoA Hash:</strong>
                                            <code>{product.coaHash}</code>
                                        </div>
                                        <div className="detail-field">
                                            <strong>Producer:</strong>
                                            <code>{product.producerAddress.slice(0, 10)}...</code>
                                        </div>
                                        <div className="detail-field">
                                            <strong>Registered:</strong> {product.registrationTime}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </>
                )}

                {!isConnected && (
                    <div className="no-connection">
                        <p>Please connect your wallet to use this DAPP</p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default App;
