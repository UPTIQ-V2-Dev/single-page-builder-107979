// Generated Prisma Client type definitions

export enum Role {
  USER = "USER",
  ADMIN = "ADMIN"
}

export enum TokenType {
  ACCESS = "ACCESS",
  REFRESH = "REFRESH",
  RESET_PASSWORD = "RESET_PASSWORD",
  VERIFY_EMAIL = "VERIFY_EMAIL"
}

export interface User {
  id: number;
  email: string;
  name: string | null;
  password: string;
  role: Role;
  isEmailVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Token {
  id: number;
  token: string;
  type: TokenType;
  expires: Date;
  blacklisted: boolean;
  createdAt: Date;
  userId: number;
  user?: User;
}

export namespace Prisma {
  export interface UserUpdateInput {
    email?: string;
    name?: string;
    password?: string;
    role?: Role;
    isEmailVerified?: boolean;
    createdAt?: Date;
    updatedAt?: Date;
  }

  export interface UserCreateInput {
    email: string;
    name?: string;
    password: string;
    role?: Role;
    isEmailVerified?: boolean;
    createdAt?: Date;
    updatedAt?: Date;
  }
}

export class PrismaClient {
  user: {
    create: (data: { data: Prisma.UserCreateInput }) => Promise<User>;
    findUnique: (params: { where: { id?: number; email?: string }; select?: any }) => Promise<User | null>;
    findMany: (params: { where?: any; select?: any; skip?: number; take?: number; orderBy?: any }) => Promise<User[]>;
    update: (params: { where: { id: number }; data: Prisma.UserUpdateInput; select?: any }) => Promise<User>;
    delete: (params: { where: { id: number } }) => Promise<User>;
  };
  
  token: {
    create: (data: { data: any }) => Promise<Token>;
    findFirst: (params: { where: any }) => Promise<Token | null>;
    findUnique: (params: { where: { id: number }; select?: any }) => Promise<Token | null>;
    findMany: (params: { where?: any; select?: any }) => Promise<Token[]>;
    update: (params: { where: { id: number }; data: any }) => Promise<Token>;
    delete: (params: { where: { id: number } }) => Promise<Token>;
    deleteMany: (params: { where: any }) => Promise<{ count: number }>;
  };
}