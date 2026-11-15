-- V2__seed_data.sql
-- Seed initial admin user only

-- Admin password hashed with BCrypt for 'password123':
-- $2a$10$odJVbEQyd7M0VF.kumExkezEvvh.g5n9E9f/NccfrhGAn/0/Sxb/q
INSERT INTO users (username, email, password_hash, full_name, phone, role, active, branch_id) VALUES
('admin', 'admin@ceylonfeast.lk', '$2a$10$odJVbEQyd7M0VF.kumExkezEvvh.g5n9E9f/NccfrhGAn/0/Sxb/q', 'System Administrator', '+94770192831', 'ROLE_ADMIN', TRUE, 'MAIN');
