-- Initial Service Items
INSERT INTO services (name, description, price) VALUES 
('Swimming Pool', 'Infinity pool with panoramic city views and crystal clear water.', 25.0)
ON DUPLICATE KEY UPDATE name=name;

INSERT INTO services (name, description, price) VALUES 
('Gourmet Dining', 'Fine dining experience with world-class chefs and seasonal menus.', 120.0)
ON DUPLICATE KEY UPDATE name=name;

INSERT INTO services (name, description, price) VALUES 
('Elite Sports Club', 'Fully equipped gym, tennis courts, and personal training.', 45.0)
ON DUPLICATE KEY UPDATE name=name;

INSERT INTO services (name, description, price) VALUES 
('Aura Luxury Spa', 'Holistic treatments, massages, and rejuvenation therapies.', 150.0)
ON DUPLICATE KEY UPDATE name=name;
