import { DataTypes } from "sequelize";
import { conn } from "../sequelize.js";

const tabelaResponsavel = conn.define(
    "Responsavel",
    {
        id: {
            autoIncrement: true,
            type: DataTypes.INTEGER,
            primaryKey: true,
        },
        nome: {
            type: DataTypes.STRING,
            validate: {
                len: [2, 255],
            },
        },
        idade: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        email: {
            type: DataTypes.STRING(255),
            isEmail: true,
            unique: true
        },
        senha: {
            type: DataTypes.STRING,
            allowNull: false
        },
        telefone: {
            type: DataTypes.STRING(20),
            allowNull: false
        },
        grauParentesco: {
            type: DataTypes.STRING,
            allowNull: false
        },
        dt_nascimento: {
            type: DataTypes.DATE,
            allowNull: false
        },

    },
    {
        tableName: 'Responsavel',
        timestamps: true,
        createdAt: 'created_at',
        updatedAt: 'updated_at'
    }
);


export default tabelaResponsavel;