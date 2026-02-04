const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  console.log("Starting database seed...");

  // Create test user
  const user = await prisma.user.upsert({
    where: { email: "test.user@example.com" },
    update: {},
    create: {
      id: "user_test_1",
      name: "Test User",
      email: "test.user@example.com",
      emailVerified: new Date(),
      image: "https://i.pravatar.cc/150?img=1",
    },
  });

  console.log("Created test user:", user.email);

  // Create products
  const products = [
    {
      id: "prod_1",
      name: "Wireless Headphones",
      description:
        "Premium noise-cancelling wireless headphones with 30-hour battery life",
      price: 199.99,
      imageUrl:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop",
    },
    {
      id: "prod_2",
      name: "Smart Watch",
      description:
        "Fitness tracking smartwatch with heart rate monitor and GPS",
      price: 299.99,
      imageUrl:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop",
    },
    {
      id: "prod_3",
      name: "Laptop Stand",
      description: "Ergonomic aluminum laptop stand with adjustable height",
      price: 49.99,
      imageUrl:
        "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&h=500&fit=crop",
    },
    {
      id: "prod_4",
      name: "Mechanical Keyboard",
      description: "RGB backlit mechanical keyboard with blue switches",
      price: 129.99,
      imageUrl:
        "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&h=500&fit=crop",
    },
    {
      id: "prod_5",
      name: "Wireless Mouse",
      description: "Ergonomic wireless mouse with precision tracking",
      price: 39.99,
      imageUrl:
        "https://images.unsplash.com/photo-1527814050087-3793815479db?w=500&h=500&fit=crop",
    },
    {
      id: "prod_6",
      name: "USB-C Hub",
      description: "7-in-1 USB-C hub with HDMI, USB 3.0, and SD card reader",
      price: 59.99,
      imageUrl:
        "https://images.unsplash.com/photo-1625948515291-69613efd103f?w=500&h=500&fit=crop",
    },
    {
      id: "prod_7",
      name: "Portable SSD",
      description:
        "1TB portable SSD with USB-C connectivity and fast transfer speeds",
      price: 149.99,
      imageUrl:
        "https://images.unsplash.com/photo-1531492746076-161ca9bcad58?w=500&h=500&fit=crop",
    },
    {
      id: "prod_8",
      name: "Webcam HD",
      description: "1080p HD webcam with auto-focus and built-in microphone",
      price: 79.99,
      imageUrl:
        "https://images.unsplash.com/photo-1593642532400-2682810df593?w=500&h=500&fit=crop",
    },
    {
      id: "prod_9",
      name: 'Monitor 27"',
      description: "27-inch 4K monitor with HDR support and thin bezels",
      price: 449.99,
      imageUrl:
        "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500&h=500&fit=crop",
    },
    {
      id: "prod_10",
      name: "Desk Lamp",
      description:
        "LED desk lamp with adjustable brightness and color temperature",
      price: 34.99,
      imageUrl:
        "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500&h=500&fit=crop",
    },
    {
      id: "prod_11",
      name: "Phone Case",
      description: "Protective phone case with military-grade drop protection",
      price: 24.99,
      imageUrl:
        "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=500&h=500&fit=crop",
    },
    {
      id: "prod_12",
      name: "Bluetooth Speaker",
      description: "Portable Bluetooth speaker with 360-degree sound",
      price: 89.99,
      imageUrl:
        "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&h=500&fit=crop",
    },
    {
      id: "prod_13",
      name: "Cable Organizer",
      description: "Cable management box to keep your desk tidy",
      price: 19.99,
      imageUrl:
        "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&h=500&fit=crop",
    },
    {
      id: "prod_14",
      name: "Power Bank",
      description: "20000mAh power bank with fast charging support",
      price: 44.99,
      imageUrl:
        "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=500&h=500&fit=crop",
    },
    {
      id: "prod_15",
      name: "Gaming Chair",
      description:
        "Ergonomic gaming chair with lumbar support and adjustable armrests",
      price: 299.99,
      imageUrl:
        "https://images.unsplash.com/photo-1598550476439-6847785fcea6?w=500&h=500&fit=crop",
    },
  ];

  for (const product of products) {
    await prisma.product.upsert({
      where: { id: product.id },
      update: {},
      create: product,
    });
  }

  console.log(`Created ${products.length} products`);
  console.log("Database seed completed successfully!");
}

main()
  .catch((e) => {
    console.error("Error seeding database:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
