import sequelize from "./database/database.js";
import Agenda from "./model/Agenda.js";
import express from "express";
import agendaController from "./controller/agendaController.js";
import "dotenv/config";
await sequelize.authenticate();
console.log("Conexão com o banco de dados estabelecida com sucesso!");
await sequelize.sync();
console.log("Sync database realizado com sucesso!");

async function recuperar() {
    let agenda= await Agenda.findByPk(1);
   // console.log(agenda);
    return agenda;
}
console.log("Antes do recuperar");
recuperar().then((agendaResolvida)=>console.log(agendaResolvida) );
console.log("Depois do recuperar");