
const express = require("express");
const router = express.Router();

const {
    addProduct,
    getProducts,
    getProductById,
    updateProduct,
    deleteProduct,
    getCategorySummary,
    getPriceStatistics
} = require("../controllers/productController");

const { protect } = require("../middleware/authMiddleware");

router.use(protect);

router.get("/summary/categories", getCategorySummary);
router.get("/summary/prices", getPriceStatistics);

router.post("/", addProduct);
router.get("/", getProducts);
router.get("/:id", getProductById);
router.put("/:id", updateProduct);
router.delete("/:id", deleteProduct);

module.exports = router;
