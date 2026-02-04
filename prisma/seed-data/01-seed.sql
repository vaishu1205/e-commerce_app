INSERT INTO "Product" (id, name, description, price, "imageUrl", "createdAt", "updatedAt") VALUES
('prod_1', 'Wireless Headphones', 'Premium noise-cancelling wireless headphones with 30-hour battery life', 199.99, 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop', NOW(), NOW()),
('prod_2', 'Smart Watch', 'Fitness tracking smartwatch with heart rate monitor and GPS', 299.99, 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop', NOW(), NOW()),
('prod_3', 'Laptop Stand', 'Ergonomic aluminum laptop stand with adjustable height', 49.99, 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&h=500&fit=crop', NOW(), NOW()),
('prod_4', 'Mechanical Keyboard', 'RGB backlit mechanical keyboard with blue switches', 129.99, 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&h=500&fit=crop', NOW(), NOW()),
('prod_5', 'Wireless Mouse', 'Ergonomic wireless mouse with precision tracking', 39.99, 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=500&h=500&fit=crop', NOW(), NOW()),
('prod_6', 'USB-C Hub', '7-in-1 USB-C hub with HDMI, USB 3.0, and SD card reader', 59.99, 'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=500&h=500&fit=crop', NOW(), NOW()),
('prod_7', 'Portable SSD', '1TB portable SSD with USB-C connectivity and fast transfer speeds', 149.99, 'https://images.unsplash.com/photo-1531492746076-161ca9bcad58?w=500&h=500&fit=crop', NOW(), NOW()),
('prod_8', 'Webcam HD', '1080p HD webcam with auto-focus and built-in microphone', 79.99, 'https://images.unsplash.com/photo-1593642532400-2682810df593?w=500&h=500&fit=crop', NOW(), NOW()),
('prod_9', 'Monitor 27"', '27-inch 4K monitor with HDR support and thin bezels', 449.99, 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500&h=500&fit=crop', NOW(), NOW()),
('prod_10', 'Desk Lamp', 'LED desk lamp with adjustable brightness and color temperature', 34.99, 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500&h=500&fit=crop', NOW(), NOW()),
('prod_11', 'Phone Case', 'Protective phone case with military-grade drop protection', 24.99, 'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=500&h=500&fit=crop', NOW(), NOW()),
('prod_12', 'Bluetooth Speaker', 'Portable Bluetooth speaker with 360-degree sound', 89.99, 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&h=500&fit=crop', NOW(), NOW()),
('prod_13', 'Cable Organizer', 'Cable management box to keep your desk tidy', 19.99, 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&h=500&fit=crop', NOW(), NOW()),
('prod_14', 'Power Bank', '20000mAh power bank with fast charging support', 44.99, 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=500&h=500&fit=crop', NOW(), NOW()),
('prod_15', 'Gaming Chair', 'Ergonomic gaming chair with lumbar support and adjustable armrests', 299.99, 'https://images.unsplash.com/photo-1598550476439-6847785fcea6?w=500&h=500&fit=crop', NOW(), NOW());

INSERT INTO "User" (id, name, email, "emailVerified", image) VALUES
('user_test_1', 'Test User', 'test.user@example.com', NOW(), 'https://i.pravatar.cc/150?img=1');