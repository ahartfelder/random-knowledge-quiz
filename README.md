# 🧠 QuizMaster

Jogo de quiz para 1 ou 2 jogadores com banco de dados PostgreSQL, desenvolvido em Next.js para deploy na Vercel.

## Funcionalidades

- **Modo Solo**: 10 perguntas com feedback de acertos ao final, detalhamento por pergunta e mensagem personalizada
- **Modo Duo**: 2 jogadores respondem alternadamente. Ao final, mostra o vencedor com placar
- **Empate**: Exibe o placar e oferece pergunta desempate ou encerrar
- **200+ perguntas** de temas variados: Ciência, História, Geografia, Esportes, Tecnologia, Literatura, Culinária, Animais, Brasil e mais
- **Timer de 20 segundos** por pergunta
- **Banco de dados** PostgreSQL para perguntas e histórico de partidas

## Como fazer o deploy na Vercel

### 1. Crie o banco de dados

No painel da Vercel, vá em **Storage → Create Database → Postgres**.
Copie a variável `DATABASE_URL`.

### 2. Configure as variáveis de ambiente

No painel da Vercel ou em `.env.local`:
```
DATABASE_URL="sua-url-aqui"
```

### 3. Faça o deploy

```bash
# Instale a Vercel CLI
npm i -g vercel

# Deploy
vercel

# Envie o schema do banco
vercel env pull .env.local
npx prisma db push
npx prisma db seed
```

Ou conecte seu repositório GitHub à Vercel para deploy automático.

### 4. Popule o banco (seed)

Após o deploy e configuração do banco:
```bash
npm run db:push    # Cria as tabelas
npm run db:seed    # Insere as 200+ perguntas
```

## Desenvolvimento local

```bash
npm install
cp .env.example .env.local
# Edite .env.local com sua DATABASE_URL

npm run db:push
npm run db:seed
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

## Stack

- **Next.js 14** (App Router)
- **Prisma ORM** + **PostgreSQL**
- **Tailwind CSS**
- **Vercel** (deploy + banco)
