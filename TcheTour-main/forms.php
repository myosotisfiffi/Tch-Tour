<?php
$host = "localhost";
$user = "root";
$pass = "";
$db   = "forms";  // nome do banco

$conn = new mysqli($host, $user, $pass, $db);

if ($conn->connect_error) {
    die("Erro de conexão: " . $conn->connect_error);
}

echo "Conectado com sucesso!";
?>
