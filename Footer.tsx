# Achados Automotivos

Site de revenda de veículos com painel admin próprio — tudo que você cadastrar no admin
aparece automaticamente no site (carros, fotos, depoimentos).

## Estrutura do projeto

```
achados-automotivos/
├── server/     → API (Node + Express + SQLite) — dados e painel admin
└── client/     → Site (React + TypeScript + Vite + Tailwind)
```

## Como rodar no VS Code

Você vai precisar rodar **dois processos ao mesmo tempo** (backend e frontend), cada um
em um terminal separado. No VS Code: `Terminal > New Terminal` duas vezes.

### 1. Backend (API + banco de dados)

```bash
cd server
npm install
cp .env.example .env
npm run dev
```

A API sobe em `http://localhost:3333`. Na primeira vez que rodar, o banco de dados
(`achados.db`) é criado automaticamente — não precisa configurar nada além do `.env`.

**Login padrão do painel admin:**
- Usuário: `admin`
- Senha: `achados123`

⚠️ **Troque a senha antes de colocar no ar.** Edite o arquivo `server/.env`:
```
ADMIN_USER=seu_usuario
ADMIN_PASS=sua_senha_forte
JWT_SECRET=troque-por-uma-string-aleatoria-longa
```

### 2. Frontend (o site)

Em outro terminal:

```bash
cd client
npm install
cp .env.example .env
npm run dev
```

O site sobe em `http://localhost:5173`.

## Onde editar o conteúdo do site

**Você não precisa mexer em código pra alterar carros ou depoimentos.** Tudo isso é feito
pelo painel admin:

1. Acesse `http://localhost:5173/admin/login`
2. Entre com usuário/senha (definidos no `.env` do backend)
3. Em **Carros**: adicione, edite ou exclua veículos — marca, modelo, ano, preço, km,
   câmbio, descrição, foto e se aparece na Home (destaque e/ou carrossel do Hero)
4. Em **Depoimentos**: adicione avaliações de clientes que aparecem na Home

### Sobre as fotos dos carros

Suba as fotos com **fundo transparente (PNG)**. O site aplica automaticamente o
painel/cenário padronizado atrás do carro (o mesmo efeito da referência visual que
inspirou o design) — assim todos os veículos ficam com a mesma identidade visual,
independente da marca/cor do carro.

## Número de WhatsApp

Já configurado com `+55 31 99725-2533` em:

- `client/src/components/Header.tsx`
- `client/src/components/CTASection.tsx`
- `client/src/pages/CarDetail.tsx`

Se precisar trocar no futuro, é só editar a constante `WHATSAPP_NUMBER` nesses 3
arquivos (formato: código do país + DDD + número, sem espaços ou símbolos).

## Colocando no ar (produção)

- **Frontend**: `npm run build` dentro de `client/` gera a pasta `dist/` — pode subir
  em Vercel, Netlify, ou qualquer hospedagem de site estático. Configure a variável
  `VITE_API_URL` apontando pra URL do backend em produção.
- **Backend**: pode rodar em qualquer serviço que suporte Node.js (Railway, Render,
  VPS, etc). Lembre de configurar as variáveis do `.env` em produção e não versionar
  o arquivo `.env` real (já está no `.gitignore`).

## Stack técnica

- **Frontend**: React 19 + TypeScript + Vite + Tailwind CSS v4 + React Router
- **Backend**: Node.js + Express + SQLite (better-sqlite3) + JWT (autenticação) + Multer (upload de imagens)
