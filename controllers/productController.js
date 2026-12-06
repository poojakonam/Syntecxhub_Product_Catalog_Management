
const Product = require("../models/product");

// Add Product
exports.addProduct = async (req, res) => {
    try {
        const { name, description, price, category, stock } = req.body;

        if (!name || !category || price === undefined ||
            !Number.isFinite(price) || price < 0 ||
            !Number.isInteger(stock) || stock < 0) {
            return res.status(400).json({
                message: "Enter valid product details"
            });
        }

        const product = await Product.create({
            name,
            description,
            price,
            category,
            stock
        });

        res.status(201).json(product);

    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Get Products with Search, Filters and Pagination
exports.getProducts = async (req, res) => {
    try {
        const page = Math.max(1, parseInt(req.query.page) || 1);
        const limit = Math.min(100, Math.max(1, parseInt(req.query.limit) || 10));

        const filter = {};

        if (req.query.search) {
            filter.name = {
                $regex: req.query.search,
                $options: "i"
            };
        }

        if (req.query.category) {
            filter.category = {
                $regex: `^${req.query.category}$`,
                $options: "i"
            };
        }

        if (req.query.minPrice !== undefined ||
            req.query.maxPrice !== undefined) {

            filter.price = {};

            if (req.query.minPrice !== undefined) {
                filter.price.$gte = Number(req.query.minPrice);
            }

            if (req.query.maxPrice !== undefined) {
                filter.price.$lte = Number(req.query.maxPrice);
            }

            if (Object.values(filter.price).some(value => !Number.isFinite(value)) ||
                (filter.price.$gte !== undefined && filter.price.$gte < 0) ||
                (filter.price.$lte !== undefined && filter.price.$lte < 0) ||
                (filter.price.$gte !== undefined &&
                    filter.price.$lte !== undefined &&
                    filter.price.$gte > filter.price.$lte)) {
                return res.status(400).json({
                    message: "Invalid price range"
                });
            }
        }

        const totalProducts = await Product.countDocuments(filter);

        const products = await Product.find(filter)
            .sort({ createdAt: -1 })
            .skip((page - 1) * limit)
            .limit(limit);

        res.json({
            totalProducts,
            currentPage: page,
            totalPages: Math.ceil(totalProducts / limit),
            products
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get Product by ID
exports.getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.json(product);

    } catch (error) {
        res.status(400).json({ message: "Invalid product ID" });
    }
};

// Update Product
exports.updateProduct = async (req, res) => {
    try {
        const allowedFields = ["name", "description", "price", "category", "stock"];

        if (Object.keys(req.body).length === 0 ||
            Object.keys(req.body).some(key => !allowedFields.includes(key))) {
            return res.status(400).json({
                message: "Provide valid product fields"
            });
        }

        if (req.body.price !== undefined &&
            (!Number.isFinite(req.body.price) || req.body.price < 0)) {
            return res.status(400).json({
                message: "Price must be a valid non-negative number"
            });
        }

        if (req.body.stock !== undefined &&
            (!Number.isInteger(req.body.stock) || req.body.stock < 0)) {
            return res.status(400).json({
                message: "Stock must be a non-negative integer"
            });
        }

        const product = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.json(product);

    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Delete Product
exports.deleteProduct = async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.json({ message: "Product deleted successfully" });

    } catch (error) {
        res.status(400).json({ message: "Invalid product ID" });
    }
};

// MongoDB Aggregation: Category-wise Summary
exports.getCategorySummary = async (req, res) => {
    try {
        const summary = await Product.aggregate([
            {
                $group: {
                    _id: "$category",
                    totalProducts: { $sum: 1 },
                    totalStock: { $sum: "$stock" },
                    averagePrice: { $avg: "$price" }
                }
            },
            { $sort: { totalProducts: -1 } }
        ]);

        res.json(summary);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// MongoDB Aggregation: Price Statistics
exports.getPriceStatistics = async (req, res) => {
    try {
        const stats = await Product.aggregate([
            {
                $group: {
                    _id: null,
                    totalProducts: { $sum: 1 },
                    averagePrice: { $avg: "$price" },
                    minimumPrice: { $min: "$price" },
                    maximumPrice: { $max: "$price" }
                }
            },
            {
                $project: {
                    _id: 0,
                    totalProducts: 1,
                    averagePrice: 1,
                    minimumPrice: 1,
                    maximumPrice: 1
                }
            }
        ]);

        res.json(stats[0] || {
            totalProducts: 0,
            averagePrice: 0,
            minimumPrice: 0,
            maximumPrice: 0
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
