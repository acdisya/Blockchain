import { spawn, exec } from "child_process";
import { ethers } from "ethers";
import fs from "fs";
import path from "path";
import { promisify } from "util";

const execAsync = promisify(exec);

// Hardhat Account #0 default
const DEPLOYER_PRIVATE_KEY = "0xac0974bec39a17e36ba4a6b4d238ff944bacb476chaddf0dcd7fbee4c0e69a78";
const RPC_URL = "http://127.0.0.1:8545";

// Check if port 8545 is in use (Hardhat node running)
async function isHardhatNodeRunning(): Promise<boolean> {
    try {
        const provider = new ethers.JsonRpcProvider(RPC_URL);
        await provider.getNetwork();
        return true;
    } catch {
        return false;
    }
}

// Kill process using port 8545 (Windows)
async function killExistingNode(): Promise<void> {
    return new Promise((resolve) => {
        exec("netstat -ano | findstr :8545", (error, stdout) => {
            if (error || !stdout) {
                resolve();
                return;
            }

            const lines = stdout.split("\n");
            const pids = new Set<string>();

            lines.forEach((line) => {
                const parts = line.trim().split(/\s+/);
                if (parts.length > 0) {
                    const pid = parts[parts.length - 1];
                    if (pid && pid !== "PID") {
                        pids.add(pid);
                    }
                }
            });

            if (pids.size === 0) {
                resolve();
                return;
            }

            console.log(`⏳ Killing existing processes on port 8545...`);
            let killed = 0;
            let total = pids.size;

            pids.forEach((pid) => {
                exec(`taskkill /PID ${pid} /F`, () => {
                    killed++;
                    if (killed === total) {
                        console.log(`✅ Cleaned up old processes\n`);
                        resolve();
                    }
                });
            });
        });
    });
}

// Start Hardhat node in background
async function startHardhatNode(): Promise<void> {
    return new Promise((resolve, reject) => {
        console.log("⏳ Starting Hardhat node in background...");

        const hardhatProcess = spawn("npx", ["hardhat", "node"], {
            cwd: process.cwd(),
            detached: true,
            stdio: "ignore",
        });

        hardhatProcess.unref();

        // Wait for node to start
        let attempts = 0;
        const maxAttempts = 30; // 30 seconds max

        const checkInterval = setInterval(async () => {
            attempts++;
            try {
                const provider = new ethers.JsonRpcProvider(RPC_URL);
                await provider.getNetwork();
                clearInterval(checkInterval);
                console.log("✅ Hardhat node started successfully\n");
                resolve();
            } catch {
                if (attempts >= maxAttempts) {
                    clearInterval(checkInterval);
                    reject(new Error("Hardhat node failed to start"));
                }
            }
        }, 1000);
    });
}

async function main() {
    console.log("=== 🚀 Memulai Deploy Smart Contract ===\n");

    // Check if hardhat node is running
    console.log("⏳ Checking Hardhat node...");
    let isRunning = await isHardhatNodeRunning();

    if (!isRunning) {
        console.log("❌ Hardhat node not running\n");

        // Kill any leftover processes
        await killExistingNode();

        // Start new node
        try {
            await startHardhatNode();
        } catch (error) {
            console.error("❌ Failed to start Hardhat node");
            console.error("Manual fix: Open terminal and run: npx hardhat node");
            process.exit(1);
        }
    } else {
        console.log("✅ Hardhat node is running\n");
    }

    // Create provider & signer
    const provider = new ethers.JsonRpcProvider(RPC_URL);
    const signer = new ethers.Wallet(DEPLOYER_PRIVATE_KEY, provider);

    console.log(`📍 Deploying dari akun: ${signer.address}`);

    // Get balance
    const balance = await provider.getBalance(signer.address);
    console.log(`💰 Saldo akun: ${ethers.formatEther(balance)} ETH\n`);

    // Read contract artifacts
    console.log("⏳ Membaca contract artifacts...");
    const artifactPath = path.join(
        process.cwd(),
        "artifacts",
        "contracts",
        "NutritionTraceability.sol",
        "NutritionTraceability.json"
    );

    if (!fs.existsSync(artifactPath)) {
        console.error(`\n❌ Contract artifact tidak ditemukan`);
        console.error("Jalankan dulu: npx hardhat compile\n");
        process.exit(1);
    }

    const artifact = JSON.parse(fs.readFileSync(artifactPath, "utf8"));
    const { abi, bytecode } = artifact;

    // Deploy contract
    console.log("⏳ Deploying NutritionTraceability contract...\n");
    const ContractFactory = new ethers.ContractFactory(abi, bytecode, signer);

    try {
        const contract = await ContractFactory.deploy();
        const contractAddress = await contract.getAddress();

        console.log("✅ Deploy Berhasil!\n");
        console.log("=== INFORMASI CONTRACT ===");
        console.log(`📄 Contract Name: NutritionTraceability`);
        console.log(`📌 Contract Address: ${contractAddress}`);
        console.log(`🔗 Deployer Address: ${signer.address}`);
        console.log("==========================\n");

        console.log("💾 COPY Contract Address ini:");
        console.log(`\nconst CONTRACT_ADDRESS = "${contractAddress}";\n`);
        console.log("📌 Paste di: frontend/src/App.tsx\n");

        return contractAddress;
    } catch (deployError: any) {
        console.error(`\n❌ Deployment failed: ${deployError.message}`);
        throw deployError;
    }
}

main()
    .then(() => {
        console.log("\n✅ SELESAI!");
        console.log("Hardhat node tetap running di background untuk testing\n");
        process.exit(0);
    })
    .catch((error) => {
        console.error("\n❌ Error saat deploy:", error.message);
        process.exit(1);
    });
