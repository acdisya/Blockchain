// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

/**
 * @title NutritionTraceability
 * @dev Smart contract untuk sistem traceability informasi nutrisi dan CoA produk pangan
 * Berdasarkan konsep: "Blockchain-Driven Nutrition Facts Traceability in Indonesia"
 */
contract NutritionTraceability {
    // ============ STRUCTS ============

    /**
     * @dev Struct untuk menyimpan data produk pangan dengan informasi nutrisi
     */
    struct NutritionProduct {
        uint256 productId; // ID unik produk
        string productName; // Nama produk pangan
        string nutritionInfo; // Informasi nutrisi (dapat berupa JSON string)
        string coaHash; // Hash Certificate of Analysis (IPFS/hash digest)
        address producerAddress; // Alamat wallet produsen
        uint256 registrationTime; // Timestamp pendaftaran (immutable)
    }

    // ============ STATE VARIABLES ============

    // Mapping untuk menyimpan produk berdasarkan ID
    mapping(uint256 => NutritionProduct) public nutritionProducts;

    // Counter untuk ID produk
    uint256 public productCounter;

    // Admin address
    address public admin;

    // ============ EVENTS ============

    /**
     * @dev Event yang dipancarkan ketika produk baru didaftarkan
     */
    event ProductRegistered(
        uint256 indexed productId,
        string productName,
        address indexed producerAddress,
        uint256 registrationTime
    );

    // ============ MODIFIERS ============

    /**
     * @dev Modifier untuk hanya membolehkan admin
     */
    modifier onlyAdmin() {
        require(msg.sender == admin, "Hanya admin yang dapat mengakses");
        _;
    }

    // ============ CONSTRUCTOR ============

    /**
     * @dev Inisialisasi contract dan set admin address
     */
    constructor() {
        admin = msg.sender;
        productCounter = 0;
    }

    // ============ MAIN FUNCTIONS ============

    /**
     * @dev Mendaftarkan produk pangan baru ke blockchain
     * @param _productName Nama produk pangan
     * @param _nutritionInfo Informasi nutrisi produk
     * @param _coaHash Hash dari Certificate of Analysis
     * @param _producerAddress Alamat produsen
     * @return productId ID produk yang baru didaftarkan
     */
    function registerProduct(
        string memory _productName,
        string memory _nutritionInfo,
        string memory _coaHash,
        address _producerAddress
    ) public onlyAdmin returns (uint256) {
        require(
            bytes(_productName).length > 0,
            "Nama produk tidak boleh kosong"
        );
        require(_producerAddress != address(0), "Alamat produsen tidak valid");

        productCounter++;

        // Simpan data produk (immutable setelah ini)
        nutritionProducts[productCounter] = NutritionProduct({
            productId: productCounter,
            productName: _productName,
            nutritionInfo: _nutritionInfo,
            coaHash: _coaHash,
            producerAddress: _producerAddress,
            registrationTime: block.timestamp
        });

        // Emit event
        emit ProductRegistered(
            productCounter,
            _productName,
            _producerAddress,
            block.timestamp
        );

        return productCounter;
    }

    /**
     * @dev Mengambil data produk berdasarkan ID
     * @param _productId ID produk yang ingin diambil
     * @return Struct NutritionProduct dengan semua data produk
     */
    function getProduct(
        uint256 _productId
    ) public view returns (NutritionProduct memory) {
        require(
            _productId > 0 && _productId <= productCounter,
            "Produk tidak ditemukan"
        );
        return nutritionProducts[_productId];
    }

    /**
     * @dev Mendapatkan jumlah total produk yang terdaftar
     * @return Total jumlah produk
     */
    function getTotalProducts() public view returns (uint256) {
        return productCounter;
    }

    /**
     * @dev Verifikasi Certificate of Analysis dari produk
     * @param _productId ID produk
     * @return coaHash Hash CoA produk
     */
    function verifyCoA(uint256 _productId) public view returns (string memory) {
        require(
            _productId > 0 && _productId <= productCounter,
            "Produk tidak ditemukan"
        );
        return nutritionProducts[_productId].coaHash;
    }
}
