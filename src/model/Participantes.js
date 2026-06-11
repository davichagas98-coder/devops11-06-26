import sequelize from "../database/database";
import { DataTypes } from sequelize
import Agenda from "./Agenda.js"

const Participantes= sequelize.define("Participantes", {
    nome:{
        type:DataTypes.STRING,
    telefone:{
        type:DataTypes.STRING,
        allowNull:true
    }, email: {
        types:DataTypes.STRING,
        allowNull:true

    }
    }
} )

Participantes.belongsToMany(Agenda,{through:"AgendaParticipantes"})
Agenda.belongsToMany(Participantes,{through:"AgendaParticipante"})
export default Participantes