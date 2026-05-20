const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Product = require("./models/Product");

dotenv.config();

const products = [
  {
    name: "Sony Alpha a7 IV",
    description: "Mirrorless camera with 33MP Full-Frame Exmor R CMOS Sensor and 4K 60p video capabilities.",
    price: 2499.99,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=800",
    category: "Electronics",
    stock: 15,
  },
  {
    name: "Apple MacBook Pro 16",
    description: "M3 Max chip, 36GB RAM, 1TB SSD. The ultimate pro laptop for heavy workflows.",
    price: 3499.00,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=800",
    category: "Computers",
    stock: 8,
  },
  {
    name: "Herman Miller Aeron",
    description: "Ergonomic office chair with highly adjustable features and Pellicle suspension material.",
    price: 1250.00,
    image: "https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?auto=format&fit=crop&q=80&w=800",
    category: "Furniture",
    stock: 22,
  },
  {
    name: "Sony WH-1000XM5",
    description: "Wireless noise-canceling headphones with auto NC optimizer and up to 30-hour battery life.",
    price: 398.00,
    image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&q=80&w=800",
    category: "Audio",
    stock: 45,
  },
  {
    name: "Samsung 49\" Odyssey G9",
    description: "Curved gaming monitor with 240Hz refresh rate, 1ms response time, and DQHD resolution.",
    price: 1399.99,
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=800",
    category: "Computers",
    stock: 5,
  },
  {
    name: "Keychron Q1 Pro",
    description: "QMK/VIA wireless custom mechanical keyboard with a full aluminum CNC machined body.",
    price: 199.00,
    image: "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&q=80&w=800",
    category: "Accessories",
    stock: 0,
  },
  {
    name: "Nike Air Max 270",
    description: "Men's shoes featuring Nike's biggest heel Air unit yet for a super-soft ride.",
    price: 160.00,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=800",
    category: "Apparel",
    stock: 50,
  },
  {
    name: "Bose SoundLink Flex",
    description: "Bluetooth portable speaker, wireless waterproof speaker for outdoor travel.",
    price: 149.00,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&q=80&w=800",
    category: "Audio",
    stock: 30,
  }
];

const connectDB = require('./config/db');

const seedData = async () => {
  try {
    await connectDB();
    await Product.deleteMany();
    await Product.insertMany(products);
    console.log("Products seeded successfully");
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedData();
