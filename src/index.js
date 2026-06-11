import sequelize from "./database/database.js";
import Agenda from "./model/Agenda.js";
import express from "express";
import agendaController from "./controller/agendaController.js";
import "dotenv/config";

async function inicializarServidor() {
    console.log("Iniciando ...");
    await sequelize.authenticate();
    console.log("Conexão com o banco de dados estabelecida com sucesso!");
    await sequelize.sync();
    console.log("Sync database realizado com sucesso!");
    const app = express();
    app.use(express.json());
    app.use("/api/agendas",agendaController);
    console.log("Rotas definidas com sucesso!");
    app.listen(Number(process.env.EXPRESS_PORT||3000),
        (erro)=>{
            if(erro) {
                console.log("Erro ao iniciar o servidor");
                console.log(erro);
            } else {
                console.log(
                    "Servidor rodando na porta "+(process.env.EXPRESS_PORT||3000));
            }
        } );

    
    /*
    await Agenda.create({
            titulo:"Agendamento teste 2",
            descricao:"sei lá",
            data:"2026-01-01T12:30:00",
            duracao:30
          });
    let agendametos = await Agenda.findAll();
    for(let index=0;index<agendametos.length;index++) {
        console.log(agendametos[index].toJSON());
    }
    //console.log(agendametos);
    */
}
inicializarServidor();