import express from "express"
import bancodados from "./config/database.js"
import router from "./routes/produto.js"

const app = express()
app.use(express.json())
app.use("/api", router)

const porta = 3000

bancodados.db
    .sync({ force: false })
    .then(() => {
        app.listen(porta, () => {
            console.log("Servidor Rodando na porta 3000")
        })
    })
    .catch((e) => {
        console.log("nao deu")
    })

