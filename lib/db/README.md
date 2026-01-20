# Configuração do Banco de Dados

Esta pasta contém toda a configuração relacionada ao banco de dados.

## Arquivos

- `index.ts`: Configuração e conexão com o banco de dados
- `schema.ts`: Schema/definições das tabelas/coleções
- `migrations/`: Pasta para migrations do banco de dados

## Exemplos de ORMs

### Prisma
```typescript
// lib/db/index.ts
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
export default prisma;
```

### Drizzle
```typescript
// lib/db/index.ts
import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';

const connectionString = process.env.DATABASE_URL!;
const client = postgres(connectionString);
export const db = drizzle(client);
```

### MongoDB (Mongoose)
```typescript
// lib/db/index.ts
import mongoose from 'mongoose';

const connectDB = async () => {
  await mongoose.connect(process.env.DATABASE_URL!);
};

export default connectDB;
```
