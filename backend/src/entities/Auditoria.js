import { EntitySchema } from "typeorm";

export const Auditoria = new EntitySchema({
  name: "Auditoria",
  tableName: "auditorias",
  columns: {
    id: {
      primary: true,
      type: "int",
      generated: true,
    },
    evento: {
      type: "varchar",
      length: 100,
      nullable: false,
    },
    recurso: {
      type: "varchar",
      length: 100,
      nullable: false,
    },
    recursoId: {
      type: "int",
      nullable: true,
    },
    dados: {
      type: "jsonb",
      nullable: true,
    },
    criadoEm: {
      type: "timestamp",
      createDate: true,
    },
  },
});