import Produto from "../model/produto.js";

class ServiceProduto {
    async PegarTodos() {
        return Produto.findAll()
    }
    async PegarUm(id) {

        if (!id) {
            throw new Error("Favor preencher o id");
        }

        const produto = await Produto.findByPk(id)

        if (!produto) {
            throw new Error("produto não encontrado")
        }

        return produto
    }
    async Criar(nome, disponivel, qtde) {
        await Produto.create({ nome, disponivel, qtde })
    }
    async Alterar(id, nome, disponivel, qtde) {

        if (!id) {
            throw new Error("Favor preencher o id");
        }

        const produto = await Produto.findByPk(id)

        if (!produto) {
            throw new Error("produto não encontrado")
        }

        produto.nome = nome
        produto.disponivel = disponivel
        produto.qtde = qtde


        await produto.save()
    }
    async Deletar(id) {
        const produto = await Produto.findByPk(id)

        if (!produto) {
            throw new Error("produto não encontrado")
        }

        await produto.destroy()
    }
}

export default new ServiceProduto()