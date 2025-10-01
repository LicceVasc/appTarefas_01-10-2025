import { tarefaModel } from "./tarefaModel.js";

export async function criarTarefa (req, res, next) {
    const {titulo, descricao, data_prazo} = req.body

    try {
        if(!titulo){
            const err = new Error("O campo título é obrigatório");
            err.statusCode = 400
            throw err;
        }
        if(!descricao){
            const err = new Error("O campo descricao é obrigatório");
            err.statusCode = 400
            throw err;
        }
        if(!data_prazo){
            const err = new Error("O campo data_prazo é obrigatório");
            err.statusCode = 400
            throw err;
        }

        await tarefaModel.create({titulo, descricao, data_prazo})
        res.status(201).json({mensagem: "Tarefa Criada"})

    } catch (error) {
        next(error)
    }
}