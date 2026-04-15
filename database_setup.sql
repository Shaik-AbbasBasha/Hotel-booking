-- SQL Script to set up the Luxury Hotel Database

CREATE DATABASE IF NOT EXISTS hotel_db;
USE hotel_db;

-- Table for Bookings
CREATE TABLE IF NOT EXISTS bookings (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    from_date DATE NOT NULL,
    to_date DATE NOT NULL,
    email VARCHAR(255) NOT NULL,
    mobile_number VARCHAR(50) NOT NULL
);

-- Table for Hotel Services (Pool, Food, Sports, Spa)
CREATE TABLE IF NOT EXISTS services (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DOUBLE
);

-- Table for Contact Inquiries
CREATE TABLE IF NOT EXISTS contacts (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    phone_number VARCHAR(50) NOT NULL,
    email VARCHAR(255) NOT NULL,
    message TEXT
);

-- Initial Service Items
INSERT INTO services (name, description, price) VALUES 
('Swimming Pool', 'Infinity pool with panoramic city views and crystal clear water.', 25.0),
('Gourmet Dining', 'Fine dining experience with world-class chefs and seasonal menus.', 120.0),
('Elite Sports Club', 'Fully equipped gym, tennis courts, and personal training.', 45.0),
('Aura Luxury Spa', 'Holistic treatments, massages, and rejuvenation therapies.', 150.0);
