import Produto from "../model/produto.js";

class ServiceProduto {
    async PegarTodos() {
        return Produto.findAll()
    }
    async PegarUm(id) { }
    async Criar(nome, disponivel, qtde) {
        await Produto.create({ nome, disponivel, qtde })
    }
    async Alterar(id, nome, disponivel, qtde) {
        const produto = await Produto.findByPk(id)
        
        produto.nome = nome
        produto.disponivel = disponivel
        produto.qtde = qtde
        await produto.save()
    }
    async Deletar(id) { }
}

export default new ServiceProduto()