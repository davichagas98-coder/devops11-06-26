import { DataTypes } from "sequelize";
import sequelize from "../database/database.js";

const Agenda= sequelize.define("Agenda", {
    titulo:{
        type:DataTypes.STRING,
        allowNull:false
    },
    descricao:{
        type:DataTypes.STRING,
        allowNull:true
    },
    data:{
        type:DataTypes.DATE,
        allowNull:false
    },
    duracao:{
        type:DataTypes.INTEGER,
        allowNull:false
    }
});
export default Agenda;