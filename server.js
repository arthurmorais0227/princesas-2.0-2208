import express from "express";
import princesas from "./src/data/princesas.js";

const app = express();
const serverPort = 3000;

app.get("/", (req, res) => {
    res.send("<h1> Bem-vindos(as) ao reino mágico das Princesas Disney! ✨👑 </h1>");
});

app.get("/princesas", (req, res) => {
    res.json(princesas);
});

app.get("/princesas/:id", (req, res) => {
    let id = req.params.id;
    id = parseInt(id);
    console.log(typeof id);
    const princesa = princesas.find((p) => p.id === id);
    console.log(princesa);

    if (princesa) {
        res.status(200).json(princesa);
    } else {
        res.status(404).json({
            mensagem: "Princesa não encontrada com esse id!"
        });
    }
});

app.get("/princesas/nome/:nome", (req, res) => {
    let nome = req.params.nome.toLowerCase();

    const princesasEncontradas = princesas.filter((p) => p.nome.toLowerCase().includes(nome));

    if (princesasEncontradas.length > 0) {
        res.status(200).json(princesasEncontradas);
    } else {
        res.status(404).json({
            mensagem: "Princesa(s) não encontrada(s) com esse nome!",
        });
    }
});

app.get("/princesas/reino/:reino", (req, res) => {
    let reino = req.params.reino;

    const princesasDoReino = princesas.filter((p) => p.reino.toLowerCase() === reino.toLowerCase());

    if (princesasDoReino.length > 0) {
        res.status(200).json(princesasDoReino);
    } else {
        res.status(404).json({
            mensagem: "Nenhuma princesa encontrada nesse reino!",
        });
    }
});

app.get("/princesas/ativas/sim", (req, res) => {
  const resultado = princesas.filter(p => p.ativa);

  if (resultado) {
    res.status(200).json(resultado);
  } else {
    res.status(404).json({mensagem: "Nenhuma princesa ativa encontrada!"})
  } 
}); 

app.listen(3000, () => {
  console.log(
    `O servidor está funcionando no link http://localhost:${serverPort}`
  );
});
