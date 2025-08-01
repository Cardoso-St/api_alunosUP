import { DataTypes } from "sequelize";
import { conn } from "../sequelize.js";
import tabelaResponsavel from "./tabelaResponsavel.js";

const tabelaEnderecoResponsavel = conn.define(
    "tabelaEnderecoResponsavel",
    {
        rua: {
            type: DataTypes.STRING(255),
            allowNull: false
        },
        n_casa: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        bairro: {
            type: DataTypes.STRING(255),
            allowNull: false
        },
        cidade: {
            type: DataTypes.STRING(255),
            allowNull: false
        },
        responsavel_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: tabelaResponsavel,
                key: 'id'
            }
        },
    },
    {
        tableName: 'EnderecoResponsavel',
        timestamps: true,
        createdAt: 'created_at',
        updatedAt: 'updated_at'
    }
);

tabelaResponsavel.hasMany(tabelaEnderecoResponsavel, {foreignKey: "responsavel_id"})
tabelaEnderecoResponsavel.belongsTo(tabelaResponsavel, {foreignKey: "responsavel_id"})

export default tabelaEnderecoResponsavel;