const express = require("express");
const app = express();
const db = require("./db");

app.use(express.json());

// ------------------- POST /usuarios -------------------
app.post("/usuarios", async (req, res) => {
  try {
    const { nombre, email } = req.body;

    const [result] = await db.query(
      "INSERT INTO usuarios (nombre, email) VALUES (?, ?)",
      [nombre, email]
    );

    res.status(201).json({
      message: "Usuario creado",
      id: result.insertId,
    });
  } catch (error) {
    res.status(500).json({ error: "Error del servidor" });
  }
});

// ------------------- GET /usuarios -------------------
app.get("/usuarios", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM usuarios");
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: "Error del servidor" });
  }
});

// ------------------- PUT /usuarios/:id -------------------
app.put("/usuarios/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, email } = req.body;

    const [result] = await db.query(
      "UPDATE usuarios SET nombre=?, email=? WHERE id=?",
      [nombre, email, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Usuario no encontrado" });
    }

    res.json({ message: "Usuario actualizado" });
  } catch (error) {
    res.status(500).json({ error: "Error del servidor" });
  }
});

// ------------------- DELETE /usuarios/:id -------------------
app.delete("/usuarios/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const [result] = await db.query(
      "DELETE FROM usuarios WHERE id=?",
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Usuario no encontrado" });
    }

    res.json({ message: "Usuario eliminado" });
  } catch (error) {
    res.status(500).json({ error: "Error del servidor" });
  }
});

// ------------------- SERVIDOR -------------------
app.listen(3000, () => {
  console.log(" Servidor corriendo en http://localhost:3000");
});