export const APP_NAME = "ARCKHÉ Academia";

export const ROLES = {
  aluno: "aluno",
  professor: "professor",
  admin: "admin",
} as const;

export type AppRole = (typeof ROLES)[keyof typeof ROLES];
