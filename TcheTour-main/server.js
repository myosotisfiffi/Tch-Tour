import express from "express";
import mysql from "mysql2";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(cors());

// Conexão com MySQL
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "forms"
});

db.connect(err => {
    if (err) {
        console.error("Erro ao conectar ao MySQL:", err);
        return;
    }
    console.log("Conectado ao MySQL!");
});

// LISTAR TODOS OS USUÁRIOS
app.get("/usuarios", (req, res) => {
    db.query("SELECT * FROM usuarios", (err, results) => {
        if (err) return res.status(500).json({ error: err });
        res.json(results);
    });
});

// SALVAR USUÁRIO
app.post("/usuarios", (req, res) => {
    const { nome, email } = req.body;

    if (!nome || !email) {
        return res.status(400).send("Nome e e-mail são obrigatórios.");
    }

    const sql = "INSERT INTO usuarios (nome, email) VALUES (?, ?)";
    db.query(sql, [nome, email], err => {
        if (err) {
            console.error(err);
            return res.status(500).send("Erro ao cadastrar");
        }
        res.send("Cadastro realizado!");
    });
});

app.listen(3000, () => {
    console.log("Servidor rodando em http://localhost:3000/usuarios");
});
