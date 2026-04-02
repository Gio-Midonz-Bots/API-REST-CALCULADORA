import express from "express";
import cors from "cors";

const app = express();
const port = 3000;


app.use(express.json(), cors());

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});

function calculateImc(weight, height) {
  return weight / (height * height);
}

function translateImc(imc) {
  if (imc < 18.5) {
    return "Magreza";
  } else if (imc >= 18.5 && imc < 24.9) {
    return "Normal";
  } else if (imc >= 25 && imc < 29.9) {
    return "Sobrepeso";
  } else {
    return "Obesidade";
  }
}

app.get("/api/table", (req,res) => {
    const tbImc = {
        0: "Magreza",
        18.5: "Normal",
        24.9: "Sobrepeso",
        29.9: "Obesidade"
    }
    res.send(JSON.stringify(tbImc));
});

app.post("/api/calculate", (req, res) => {
    const { weight, height } = req.body;

    const imc = calculateImc(weight, height);
    const imcCategory = translateImc(imc);

    const personWithImc = {
        weight,
        height,
        imc,
        imcCategory
    }

    res.send(JSON.stringify(personWithImc));
});


app.listen(port, () => {
    console.log(`Example app listening at http://localhost:${port}`);
});