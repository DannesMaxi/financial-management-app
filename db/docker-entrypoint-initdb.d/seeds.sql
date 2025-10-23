INSERT INTO users (username, email, password) VALUES
('john_doe', 'john@example.com', 'hashed_password_1'),
('jane_smith', 'jane@example.com', 'hashed_password_2');

INSERT INTO transactions (user_id, amount, transaction_type, created_at) VALUES
(1, 100.00, 'credit', NOW()),
(1, 50.00, 'debit', NOW()),
(2, 200.00, 'credit', NOW()),
(2, 75.00, 'debit', NOW());

INSERT INTO budgets (user_id, category, limit_amount) VALUES
(1, 'Food', 300.00),
(1, 'Transport', 150.00),
(2, 'Entertainment', 200.00);