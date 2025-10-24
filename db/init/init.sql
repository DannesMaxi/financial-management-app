-- Crear tablas básicas (si no existen) y seeds de ejemplo para users, transactions y reports

CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS transactions (
    id SERIAL PRIMARY KEY,
    user_id INT REFERENCES users(id),
    amount DECIMAL(10, 2) NOT NULL,
    transaction_type VARCHAR(50) NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS reports (
    id SERIAL PRIMARY KEY,
    user_id INT REFERENCES users(id),
    report_data JSONB NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Datos de ejemplo (idempotentes)
INSERT INTO users (username, password, email)
VALUES
  ('demo', 'changeme', 'demo@example.com'),
  ('alice', 'changeme', 'alice@example.com')
ON CONFLICT (username) DO NOTHING;

INSERT INTO transactions (user_id, amount, transaction_type, description)
SELECT u.id, v.amount, v.type, v.desc
FROM (VALUES
  ('demo', 120.50, 'credit', 'Pago recibo'),
  ('alice', -45.00, 'debit', 'Compra tienda'),
  ('demo', 250.00, 'credit', 'Transferencia recibida')
) AS v(username, amount, type, desc)
JOIN users u ON u.username = v.username
ON CONFLICT DO NOTHING;

INSERT INTO reports (user_id, report_data)
SELECT u.id, jsonb_build_object('note', 'report sample', 'generated_at', now())
FROM users u
WHERE u.username = 'demo'
ON CONFLICT DO NOTHING;