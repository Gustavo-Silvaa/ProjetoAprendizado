import express from "express";
import { User } from "./models/User.js";
import cors from "cors";
import dotenv from "dotenv";
import { sequelize } from "./instances/mysql.js";
import authRoutes from "./routes/auth.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use("/Auth", authRoutes);

// Testa conexão com banco
sequelize.authenticate()
  .then(() => console.log("MySQL conectado com sucesso!"))
  .catch((err) => console.error("Erro ao conectar ao MySQL:", err));

// caminho de teste
app.get("/", (req, res) => {
  res.send("Servidor está rodando! 🚀");
});

// Caminho para registro 
app.post("/Register", async (req, res) => {
  try {
    const dados = req.body;

    const novoUsuario = await User.create(dados);

    return res.json({
      message: "Usuário cadastrado no banco com sucesso!",
      usuario: novoUsuario
    });

  } catch (err) {
    console.error("Erro ao cadastrar:", err);
    res.status(500).json({ error: "Erro ao cadastrar usuário" });
  }
});


// Exec teste no prompt
app.listen(3001, () => {
  console.log("Servidor rodando na porta 3001");
});

sequelize.sync({ alter: true })
  .then(() => console.log("Tabelas sincronizadas!"))
  .catch((err) => console.error("Erro ao sincronizar tabelas:", err));