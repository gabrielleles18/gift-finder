# Estrutura do Projeto Gift Finder

Este documento descreve a estrutura de pastas e arquivos do projeto, seguindo as melhores práticas do Next.js 16 com App Router.

## 📁 Estrutura de Pastas

```
gift-finder/
├── app/                          # App Router do Next.js
│   ├── api/                      # API Routes
│   │   ├── auth/                 # Rotas de autenticação
│   │   │   └── route.ts
│   │   ├── users/                # Rotas de usuários
│   │   │   ├── route.ts          # GET, POST /api/users
│   │   │   └── [id]/             # Rotas dinâmicas
│   │   │       └── route.ts      # GET, PUT, DELETE /api/users/:id
│   │   ├── products/             # Rotas de produtos
│   │   │   ├── route.ts
│   │   │   └── [id]/
│   │   │       └── route.ts
│   │   ├── orders/               # Rotas de pedidos
│   │   │   └── route.ts
│   │   └── health/               # Health check
│   │       └── route.ts
│   ├── (routes)/                 # Agrupamento de rotas (opcional)
│   ├── layout.tsx                # Layout raiz
│   ├── page.tsx                  # Página inicial
│   └── globals.css               # Estilos globais
│
├── lib/                          # Código compartilhado
│   ├── db/                       # Banco de dados
│   │   ├── index.ts              # Configuração e conexão
│   │   ├── schema.ts             # Schema do banco
│   │   └── migrations/           # Migrations do banco
│   ├── services/                 # Lógica de negócio
│   │   ├── user.service.ts
│   │   └── product.service.ts
│   ├── validations/              # Validações (Zod, Yup, etc)
│   │   ├── user.schema.ts
│   │   └── product.schema.ts
│   ├── utils/                    # Funções utilitárias
│   │   └── index.ts
│   ├── constants/                # Constantes da aplicação
│   │   └── index.ts
│   └── errors/                   # Classes de erro customizadas
│       └── index.ts
│
├── components/                   # Componentes React
│   ├── ui/                       # Componentes UI reutilizáveis
│   │   └── button.tsx
│   ├── layout/                   # Componentes de layout
│   │   └── header.tsx
│   └── features/                 # Componentes de features
│       └── product-list.tsx
│
├── hooks/                        # Custom React Hooks
│   └── use-auth.ts
│
├── types/                        # Tipos TypeScript
│   └── index.ts
│
├── config/                       # Configurações
│   ├── database.ts               # Config do banco
│   └── env.ts                    # Validação de variáveis de ambiente
│
├── middleware.ts                 # Middleware do Next.js
├── next.config.ts                # Configuração do Next.js
├── tsconfig.json                 # Configuração TypeScript
└── package.json                  # Dependências
```

## 🎯 Princípios da Estrutura

### 1. **Separação de Responsabilidades**
- **API Routes** (`app/api/`): Endpoints HTTP
- **Services** (`lib/services/`): Lógica de negócio
- **Validations** (`lib/validations/`): Validação de dados
- **Database** (`lib/db/`): Acesso ao banco de dados

### 2. **Organização por Features**
- Cada feature tem sua própria rota API
- Services e validações separados por domínio
- Componentes organizados por tipo (ui, layout, features)

### 3. **Reutilização**
- Componentes UI em `components/ui/`
- Utilitários em `lib/utils/`
- Hooks customizados em `hooks/`
- Tipos compartilhados em `types/`

### 4. **Escalabilidade**
- Estrutura permite crescimento fácil
- Fácil adicionar novas features
- Separação clara facilita manutenção

## 📝 Próximos Passos

1. **Configurar Banco de Dados**
   - Escolher ORM (Prisma, Drizzle, etc)
   - Configurar em `lib/db/index.ts`
   - Criar schema em `lib/db/schema.ts`

2. **Configurar Variáveis de Ambiente**
   - Criar `.env.local`
   - Validar em `config/env.ts`

3. **Adicionar Validações**
   - Instalar biblioteca (Zod recomendado)
   - Criar schemas em `lib/validations/`

4. **Implementar Services**
   - Lógica de negócio em `lib/services/`
   - Usar nos API routes

5. **Criar Componentes**
   - Componentes UI reutilizáveis
   - Componentes de features específicas

## 🔗 Convenções

- **API Routes**: Usar métodos HTTP (GET, POST, PUT, DELETE)
- **Services**: Funções async que retornam dados
- **Validations**: Schemas de validação exportados
- **Types**: Interfaces e types TypeScript
- **Components**: PascalCase para nomes de arquivos
- **Hooks**: Prefixo `use-` para custom hooks
