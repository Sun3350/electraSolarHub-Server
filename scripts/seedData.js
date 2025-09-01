// scripts/seedData.js
require("dotenv").config();
const mongoose = require("mongoose");
const Product = require("../models/Product");
const Admin = require("../models/Admin");
const bcrypt = require("bcryptjs");

const sampleProducts = [
  {
    name: "3kVA Pure Sine Wave Inverter",
    description: "High efficiency pure sine wave inverter with LCD display",
    price: 235000,
    originalPrice: 255000,
    category: "inverters",
    images: ["/uploads/products/inverter-3kva.jpg"],
    features: [
      "Pure sine wave output",
      "LCD display with status indicators",
      "Overload and short circuit protection",
    ],
    specifications: {
      Capacity: "3kVA/2400W",
      "Input Voltage": "24V DC",
      "Output Voltage": "220V AC",
    },
    stock: 15,
    rating: 4.5,
    reviewCount: 42,
    tags: ["inverter", "solar", "backup"],
    sku: "INV-3KVA-001",
  },
  {
    name: "LiFePO4 Battery 100Ah",
    description: "Lithium Iron Phosphate battery with 3000+ cycles",
    price: 185000,
    category: "batteries",
    images: ["/uploads/products/battery-lifepo4.jpg"],
    features: [
      "3000+ cycles at 80% DoD",
      "Built-in BMS protection",
      "Maintenance-free operation",
    ],
    specifications: {
      Capacity: "100Ah",
      Voltage: "12.8V",
      Chemistry: "LiFePO4",
    },
    stock: 8,
    rating: 4.7,
    reviewCount: 28,
    tags: ["battery", "lifepo4", "solar"],
    sku: "BAT-LFP-100AH",
  },
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to database");

    // Clear existing data
    await Product.deleteMany({});

    // Insert sample products
    await Product.insertMany(sampleProducts);
    console.log("Sample products inserted");

    // Create admin user
    const hashedPassword = await bcrypt.hash("admin123", 12);
    await Admin.create({
      username: "admin",
      email: "admin@voltwise.com",
      password: hashedPassword,
      role: "superadmin",
    });
    console.log("Admin user created");

    console.log("Database seeded successfully");
    process.exit(0);
  } catch (error) {
    console.error("Seeding error:", error);
    process.exit(1);
  }
};

seedDatabase();
