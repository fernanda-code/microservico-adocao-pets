import { EntitySchema } from "typeorm";

export const Pet = new EntitySchema({
  name: "Pet",
  tableName: "pets",
  columns: {
    id: {
      primary: true,
      type: "int",
      generated: true,
    },
    nome: {
      type: "varchar",
      length: 100,
      nullable: false,
    },
    especie: {
      type: "varchar",
      length: 50,
      nullable: false,
    },
    idade: {
      type: "int",
      nullable: false,
    },
    porte: {
      type: "varchar",
      length: 50,
      nullable: false,
    },
    descricao: {
      type: "text",
      nullable: true,
    },
    disponivel: {
      type: "boolean",
      default: true,
    },
    criadoEm: {
      type: "timestamp",
      createDate: true,
    },
  },
});