import { DataTypes } from "sequelize";
import { conn } from "../sequelize.js";
import tabelaResponsavel from "./tabelaResponsavel.js";

/** payload
 * {id, tarefa, descricao, situacao, dt_criacao, dt_atualização}
 */

const tabelaAluno = conn.define(
    "Aluno",
    {
        id: {
            autoIncrement: true,
            type: DataTypes.INTEGER,
            primaryKey: true,
        },
        ra: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            allowNull: false,
            unique: true
        },
        nome: {
            type: DataTypes.STRING,
            validate: {
                len: [2, 255],
            },
        },
        email: {
            type: DataTypes.STRING(255),
            isEmail: true,
            unique: true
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
        tableName: 'Aluno',
        timestamps: true,
        createdAt: 'created_at',
        updatedAt: 'updated_at'
    }
);

tabelaResponsavel.hasMany(tabelaAluno, {foreignKey: "responsavel_id"})
tabelaAluno.belongsTo(tabelaResponsavel, {foreignKey: "responsavel_id"})

export default tabelaAluno;