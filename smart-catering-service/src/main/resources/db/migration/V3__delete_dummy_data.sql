-- V3__delete_dummy_data.sql
-- Purge all dummy seed data (orders, order items, menu items, categories, and non-admin users)

DELETE FROM order_items;
DELETE FROM orders;
DELETE FROM menu_items;
DELETE FROM categories;
DELETE FROM users WHERE username != 'admin';

