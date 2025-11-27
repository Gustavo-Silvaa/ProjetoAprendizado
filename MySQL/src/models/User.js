import { DataTypes } from "sequelize";
import { sequelize } from "../instances/mysql.js";

export const User = sequelize.define("User", {
  nome: { type: DataTypes.STRING, allowNull: false },
  idade: { type: DataTypes.INTEGER, allowNull: false },
  sexo: { type: DataTypes.STRING, allowNull: false },

  email: { 
    type: DataTypes.STRING,
    allowNull: false,
    unique: true    // impede e-mails duplicados
  },

  password: { 
    type: DataTypes.STRING,
    allowNull: false
  },

  cep: { type: DataTypes.STRING, allowNull: false },
  logradouro: { type: DataTypes.STRING, allowNull: false },
  numero: { type: DataTypes.STRING, allowNull: false },
  bairro: { type: DataTypes.STRING, allowNull: false }

}, {
  tableName: "usuarios",
  timestamps: false
});
