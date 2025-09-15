import dados from "./../models/dados.js";
const { brinquedos } = dados;

const getAllBrinquedos = (req,res) => {
    const resultado = brinquedos;

    res.status(200).json({
        total: brinquedos.length,
        brinquedos: resultado
    })
}

const getBrinquedosById = (req,res) => {
    let id = parseInt(req.params.id);

    const brinquedo = brinquedos.find(b => b.id === id);

    res.status(200).json({
        sucess: true,
        brinquedo: brinquedo
    })
}

const createBrinquedos = (req,res) => {
    const { nome, tipo, anoFabricacao, cor, quantidadeEstoque } = req.body

if (!nome || !tipo || !anoFabricacao || !cor || !quantidadeEstoque) {
   return res.status(400).json({
    sucess: false,
    message: "Nome, tipo, ano de fabricação, cor e quantidade no estoque são obrigatórios para um brinquedo"
   });
}

const novoBrinquedo = {
    id: brinquedos.length + 1,
    nome: nome,
    tipo: tipo,
    anoFabricacao: anoFabricacao,
    cor: cor,
    quantidadeEstoque: quantidadeEstoque
}

brinquedos.push(novoBrinquedo);

res.status(201).json({
    sucess: true,
    message: "Novo Brinquedo adicionado na coleção com sucesso!",
    brinquedo: novoBrinquedo
})
}

const updateBrinquedo = (req,res) => {

    const id = parseInt(req.params.id);
    const { nome, tipo, anoFabricacao, cor, quantidadeEstoque} = req.body

    const idParaEditar = id;

    if (isNaN(idParaEditar)) {
        return res.status(400).json({
            sucess: false,
            message: "O id deve ser um número válido"
        })
    }

    const brinquedoExiste = brinquedos.find(brinquedo => brinquedo.id === idParaEditar);

    if (!brinquedoExiste) {
        return res.status(404).json({
            sucess: false,
            message: `Brinquedo com Id: ${id} não existe.`
        })
    }


    const brinquedosAtulizados = brinquedos.map(brinquedo => brinquedo.id === idParaEditar ? {
        ...brinquedo,
        ...(nome && { nome }),
        ...(tipo && { tipo }),
        ...(anoFabricacao && {anoFabricacao: parseInt(anoFabricacao)}),
        ...(cor && { cor }),
        ...(quantidadeEstoque && {quantidadeEstoque: parseInt(quantidadeEstoque)})
}: brinquedo)

brinquedos.splice(0, brinquedos.length, ...
brinquedosAtulizados)

const brinquedoNovo = brinquedos.find(brinquedo => brinquedo.id === idParaEditar);

res.status(200).json({
    sucess: true,
    message: `Dados de Brinquedo com ID ${idParaEditar} atualizados com sucesso!`,
    brinquedo: brinquedoNovo
})
}

const deleteBrinquedo = (req,res) => {
    let id = parseInt(req.params.id);

    const brinquedoParaRemover = brinquedos.find(b => b.id === id);

    if (!brinquedoParaRemover) {
        return res.status(404).json({
            sucess: false,
            message: `Esse brinquedo não existe, ${id}`
        })
    }
    const brinquedosFiltrados = brinquedos.filter(brinquedo => brinquedo.id != id);
    
    brinquedos.splice(0, brinquedos.length, ...brinquedosFiltrados)
    res.status(200).json({
        sucess: true,
        message: "O brinquedo foi removido com sucesso",
        brinquedoRemovido : brinquedoParaRemover
    })
}

export { getAllBrinquedos, getBrinquedosById, createBrinquedos, updateBrinquedo, deleteBrinquedo };