// Run with: node seed/seed.js
// Populates the database with a demo admin user and sample products.
import dotenv from 'dotenv';
import connectDB from '../config/db.js';
import User from '../models/User.js';
import Product from '../models/Product.js';

dotenv.config();

const slugify = (text) => text.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

const products = [
  { name: 'Wireless Headphones', description: 'Over-ear wireless headphones with noise cancellation.', brand: 'Audiofy', category: 'Electronics', price: 89.99, countInStock: 25, images: [] },
  { name: 'Running Shoes', description: 'Lightweight breathable running shoes for daily training.', brand: 'Stridewell', category: 'Footwear', price: 64.5, countInStock: 40, images: [] },
  { name: 'Stainless Steel Water Bottle', description: 'Insulated 750ml bottle, keeps drinks cold for 24 hours.', brand: 'HydroPro', category: 'Home', price: 19.99, countInStock: 100, images: [] },
  { name: 'Mechanical Keyboard', description: 'RGB backlit mechanical keyboard with hot-swappable switches.', brand: 'KeyForge', category: 'Electronics', price: 74.0, countInStock: 15, images: [] },
  { name: 'Ceramic Coffee Mug Set', description: 'Set of 4 minimalist ceramic mugs, 350ml each.', brand: 'Homeware', category: 'Home', price: 24.99, countInStock: 60, images: [] },
  { name: 'Yoga Mat', description: 'Non-slip eco-friendly yoga mat, 6mm thick.', brand: 'ZenFit', category: 'Sports', price: 29.99, countInStock: 50, images: [] },
];

const run = async () => {
  await connectDB();

  await User.deleteMany({});
  await Product.deleteMany({});

  await User.create({ name: 'Admin User', email: 'admin@example.com', password: 'admin123', role: 'admin' });
  await User.create({ name: 'Demo Customer', email: 'customer@example.com', password: 'customer123', role: 'user' });

  const withSlugs = products.map((p) => ({ ...p, slug: slugify(p.name) }));
  await Product.insertMany(withSlugs);

  console.log('Seed complete: 2 users, ' + products.length + ' products created.');
  process.exit(0);
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
