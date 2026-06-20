import { EntitySchema } from "typeorm";

export const AdoptionRequest = new EntitySchema({
  name: "AdoptionRequest",
  tableName: "adoption_requests",
  columns: {
    id: {
      primary: true,
      type: "int",
      generated: true,
    },
    status: {
      type: "varchar",
      length: 50,
      default: "Pendente",
    },
    mensagem: {
      type: "text",
      nullable: true,
    },
    criadoEm: {
      type: "timestamp",
      createDate: true,
    },
  },
  relations: {
    user: {
      type: "many-to-one",
      target: "User",
      joinColumn: true,
      nullable: false,
      onDelete: "CASCADE",
    },
    pet: {
      type: "many-to-one",
      target: "Pet",
      joinColumn: true,
      nullable: false,
      onDelete: "CASCADE",
    },
  },
});