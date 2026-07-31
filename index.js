const express = require("express");

const app = express();
const PORT = 3000;

// Endpoint principal
app.get("/", (req, res) => {
    res.json({
        nombre: "Jeysel Lilibeth Peralta Soto",
        cancion: "Where are you now"
    });
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});