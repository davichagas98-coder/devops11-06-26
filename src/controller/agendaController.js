import { Router } from "express";
import * as agendaService from "../service/agendaService.js";

const rotas = Router();

rotas.get("/", async (req, res) => {
    
        let tituloParaFiltro = req.query.titulo;
        let dataParaFiltro = req.query.data; 
        let pagina =req.query.pagina
        let retorno = await agendaService.listarAgendas(tituloParaFiltro, dataParaFiltro, pagina);;
        res.json(retorno); 
    }
);

rotas.get("/:id", async (req, res) => {
    try {
        let id = req.params.id;
        let retorno = await agendaService.listarAgendaPorId(id);
        
        if (!retorno) {
            return res.status(404).json({ mensagem: "Agenda não encontrada" });
        }
        
        res.json(retorno);
    } catch (erro) {
        res.status(500).json({ mensagem: erro.message });
    }
});

rotas.post("/", async (req, res) => {
    try {
        let agendaVindaDoFront = req.body;
        let agendaGeradaNoBanco = await agendaService.cadastrarAgenda(
            agendaVindaDoFront.titulo, 
            agendaVindaDoFront.descricao,
            agendaVindaDoFront.data,
            agendaVindaDoFront.duracao
        );
        res.status(201).json(agendaGeradaNoBanco); 
    } catch (erro) {
        res.status(400).json({ mensagem: erro.message });
    }
});

rotas.delete("/:id", async (req, res) => {
    try {
        let id = req.params.id;
        await agendaService.apagarAgenda(id);
        res.sendStatus(204);
    } catch (erro) {
        res.status(404).json({ mensagem: erro.message });
    }
});

rotas.put("/:id", async (req, res) => {
    try {
        let id = req.params.id;
        let dadosParaAtualizar = req.body;
        await agendaService.alterarAgenda(
            id,
            dadosParaAtualizar.titulo,
            dadosParaAtualizar.descricao,
            
            dadosParaAtualizar.duracao
        );
        res.sendStatus(204);
    } catch (erro) {
        res.status(400).json({ mensagem: erro.message });
    }
});

export default rotas;