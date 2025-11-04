import express from "express"
import ControllerProduto from "../controllers/produto.js"

const router = express.Router()

router.get("/produtos", ControllerProduto.PegarTodos)
router.get("/produto/:index", ControllerProduto.PegarUm)
router.post("/produto", ControllerProduto.Criar)
router.put("/produto/:id", ControllerProduto.Alterar)
router.delete("/produto/:id", ControllerProduto.Deletar)


export default router