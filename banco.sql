-- Aqui é criado o banco
CREATE DATABASE IF NOT EXISTS sistema_produtos;
USE sistema_produtos;

-- Aqui cria a tabela de produtos
CREATE TABLE IF NOT EXISTS produtos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    categoria VARCHAR(50) NOT NULL,
    quantidade INT NOT NULL,
    preco DECIMAL(10,2) NOT NULL,
    descricao TEXT
);