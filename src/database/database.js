import { Sequelize } from "sequelize";
import "dotenv/config"
//console.log(process.env);
const sequelize = new Sequelize(
   process.env.DB_NAME, //Nome do banco de dados
   process.env.DB_USER,  //usuario no banco de dados
   process.env.DB_PASSWORD, //senha no banco de dados
   {
    host:process.env.DB_HOST,
    port:Number(process.env.DB_PORT),
    dialect:"postgres",
    logging:false
   }

);
export default sequelize;