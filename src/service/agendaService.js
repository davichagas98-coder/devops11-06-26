import Agenda from "../model/Agenda.js";
import { Op } from "sequelize";

export async function listarAgendas(tituloParaFiltro = null, dataParaFiltro = null, pagina=1) {
    let where = {};
    
    if (tituloParaFiltro) {
        where.titulo = { [Op.like]: tituloParaFiltro + "%" };
    }
    
    if (dataParaFiltro) {
        where.data = {
            [Op.gt]:dataParaFiltro + "T00:00.000z",
            [Op.lt]:dataParaFiltro + "T00:00.000z"
        };
    }
    const itensPorPagina=10
    let retornoComQquantidade = await Agenda.findAll({
        where: where,
        limit:itensPorPagina,
        offset:(pagina-1)*itensPorPagina
    });
    let agenda = retornoComQuantidade.rows
    let quantidadeTotal = retornoComQuantidade.count
    let retorno = {
        paginacao:{
            pagina:pagina,
            totalPaginas:Math.cell(quantidadeTotal / itensPorPagina),
        },
        resultado:agendas
    }
    return agendas;
} 


export async function listarAgendaPorId(id) {
    let agenda = await Agenda.findByPk(id);
    return agenda;
}

export async function cadastrarAgenda(titulo, descricao, data, duracao) {
    if (!titulo || typeof titulo !== "string" || titulo.length === 0 || titulo.length > 100) {
        throw new Error("Título é obrigatório e deve conter entre 1 e 100 caracteres");
    }
    if (!Number.isInteger(duracao) || duracao <= 0) {
        throw new Error("Duração deve ser um número inteiro positivo");
    }
    
    let agenda = await Agenda.create({
        titulo: titulo,
        descricao: descricao,
        data: data,
        duracao: duracao
    });
    
    console.log(agenda);
    return agenda;
}

export async function apagarAgenda(id) {
    let agenda = await Agenda.findByPk(id);
    if (agenda) {
        await agenda.destroy(); // Adicionado o await aqui
    } else {
        throw new Error("Elemento não encontrado");
    }
}

export async function alterarAgenda(id, titulo, descricao, data, duracao) {
    let agenda = await Agenda.findByPk(id);
    if (agenda) {
        await agenda.update({
            titulo: titulo,
            data: data,
            descricao: descricao,
            duracao: duracao
        });
    } else {
        throw new Error("Elemento não encontrado");
    }
}