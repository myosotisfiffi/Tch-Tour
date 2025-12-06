CREATE DATABASE forms;

USE forms;

CREATE TABLE usuarios (
   id INT AUTO_INCREMENT PRIMARY KEY,
   nome VARCHAR(150) NOT NULL,
   email VARCHAR(150) NOT NULL UNIQUE,
   data_cadastro TIMESTAMP DEFAULT CURRENT_TIMESTAMP);

   INSERT INTO usuarios (nome, email)
   VALUES ('João Silva', 'joao@gmail.com');

   INSERT 