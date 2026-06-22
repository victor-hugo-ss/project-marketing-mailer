<div align="center">

# 📬 Inn Box

**Microserviço leve de e-mail marketing com rastreamento de aberturas e cliques**

![Node.js](https://img.shields.io/badge/Node.js-ESM-339933?logo=node.js&logoColor=white)
![Fastify](https://img.shields.io/badge/Fastify-4.x-000000?logo=fastify)
![SQLite](https://img.shields.io/badge/SQLite-via%20Sequelize-003B57?logo=sqlite)
![License](https://img.shields.io/badge/License-MIT-blue)

</div>

---

## Visão Geral

**Inn Box** é um microserviço de e-mail marketing construído para aprendizado e prototipagem rápida. Ele gerencia inscrição de leads, envia e-mails de confirmação, dispara campanhas agendadas e rastreia aberturas (pixel invisível) e cliques — tudo com uma stack enxuta e sem dependências pesadas.

> Ideal para protótipos, projetos de estudo ou como ponto de partida para integrações maiores.

---

## Funcionalidades

- ✅ Inscrição e verificação de leads por e-mail
- 📨 Envio automático de e-mail de confirmação com link de verificação
- 👁️ Rastreamento de aberturas via pixel invisível (1×1 px)
- 🔗 Rastreamento de cliques em links de campanha
- 📤 Agendamento automático de campanhas para leads verificados
- 🚫 Desinscrição (unsubscribe) com um clique

---

## Stack

| Camada          | Tecnologia                  |
| --------------- | --------------------------- |
| Runtime         | Node.js (ESM)               |
| Servidor HTTP   | Fastify + @fastify/formbody |
| Banco de dados  | Sequelize + SQLite          |
| Envio de e-mail | Nodemailer (Gmail / SMTP)   |
| Agendamento     | node-schedule               |

---

## Instalação Rápida

**Pré-requisito:** Node.js e Sqlite3 instalados.

```bash
# 1. Clone o repositório
git clone https://github.com/victor-hugo-ss/project-marketing-mailer.git
cd project-marketing-mailer

# 2. Instale as dependências
npm install

# 3. Configure as variáveis de ambiente
cp .env.example .env
# Edite o .env com suas credenciais reais

# 4. Inicie o servidor
npm run dev   # desenvolvimento (nodemon)
npm start     # produção
```

---

## Variáveis de Ambiente

Copie `.env.example` para `.env` e preencha:

| Variável     | Descrição                      | Exemplo               |
| ------------ | ------------------------------ | --------------------- |
| `PORT`       | Porta do servidor              | `3000`                |
| `EMAIL_USER` | E-mail remetente               | `sua@gmail.com`       |
| `PASS_USER`  | Senha ou App Password do Gmail | `xxxx xxxx xxxx xxxx` |

> **Gmail:** Para usar o Gmail, ative a autenticação de dois fatores e gere uma [App Password](https://support.google.com/accounts/answer/185833). Nunca use sua senha principal.

> ⚠️ **Nunca comite o arquivo `.env`** com credenciais reais. Use secrets no ambiente de produção.

---

## Endpoints

### `GET /`

Retorna o status do servidor.

---

### `POST /subscribe`

Inscreve um novo lead e envia o e-mail de confirmação.

**Body:** `application/x-www-form-urlencoded`

**Exemplo:**

```bash
curl -X POST http://localhost:3000/subscribe \
  -d "email=teste@example.com" \
  -H "Content-Type: application/x-www-form-urlencoded"
```

---

### `GET /verify/:email`

Confirma o e-mail do lead via link enviado no e-mail de confirmação. Define `verified = true`.

---

### `GET /campaign/:campaignKey/user/:email/image.png`

Pixel de rastreamento — chamado automaticamente pelo cliente de e-mail ao abrir a mensagem. Registra `lastCampaign` no banco.

```bash
# Simular abertura
curl http://localhost:3000/campaign/promo1/user/teste@example.com/image.png
```

---

### `GET /click/:campaignKey/user/:email`

Registra o clique do lead em um link de campanha (`lastClickedCampaign`).

```bash
# Simular clique
curl http://localhost:3000/click/promo1/user/teste@example.com
```

---

### `GET /unsubscribe/:email`

Marca o lead como desinscrito (`unsubscribe = true`). Ele não receberá mais campanhas.

---

## Modelo de Dados

Arquivo: `src/models/Lead.js`

| Campo                 | Tipo           | Descrição                            |
| --------------------- | -------------- | ------------------------------------ |
| `email`               | String (único) | Endereço de e-mail do lead           |
| `verified`            | Boolean        | `true` após confirmar o e-mail       |
| `unsubscribe`         | Boolean        | `true` se o lead se desinscreveu     |
| `lastCampaign`        | String         | Chave da última campanha **aberta**  |
| `lastClickedCampaign` | String         | Chave da última campanha **clicada** |

---

## Templates de E-mail

Diretório: `src/services/mailTemplates/`

| Template                         | Arquivo | Descrição                                                 |
| -------------------------------- | ------- | --------------------------------------------------------- |
| `confirmationMail(url)`          | —       | Link de verificação de e-mail                             |
| `welcomeMail()`                  | —       | Boas-vindas após verificação                              |
| `campaignMail(text, key, email)` | —       | Corpo da campanha com pixel, link de clique e unsubscribe |

O `campaignMail` embute automaticamente:

- **Pixel de abertura:** `/campaign/:key/user/:email/image.png`
- **Link de clique:** `/click/:key/user/:email`
- **Link de unsubscribe:** `/unsubscribe/:email`

---

## Agendador

Configurado em `src/app.js` com `node-schedule`. Por padrão, roda a cada 30 segundos e envia `campaignMail` para todos os leads onde:
`verified = true  e  unsubscribe = false`

Para ajustar a frequência, edite a expressão de agendamento (formato cron ou objeto de schedule do `node-schedule`).

---

## Debug e Testes

- **Logs:** aberturas, cliques e envios são logados no console.
- **Banco de dados:** inspecione `src/database/database.sqlite` com o [DB Browser for SQLite](https://sqlitebrowser.org/).
- **E-mails de teste:** use o [Mailtrap](https://mailtrap.io/) para capturar e-mails sem enviá-los de verdade — basta trocar as credenciais SMTP no `.env`.

---

## Segurança e Produção

Antes de publicar em produção, considere:

- 🔒 Usar HTTPS e um domínio público (substituir `localhost` nos templates)
- 📬 Trocar Nodemailer/Gmail por um provider dedicado (SendGrid, Amazon SES)
- 🗄️ Migrar de SQLite para PostgreSQL
- 🛡️ Validar e sanitizar todas as entradas dos endpoints
- 📋 Revisar conformidade com **LGPD / GDPR** para dados de e-mail
- 🔑 Adicionar autenticação nas rotas administrativas

---

## Ideias de Evolução

- [ ] Painel para criar e gerenciar campanhas
- [ ] Histórico de envios (tabela `Campaigns` / `SendLogs`)
- [ ] Templates responsivos e internacionalização (i18n)
- [ ] Testes automatizados e pipeline de CI/CD
- [ ] Suporte a múltiplos remetentes / workspaces

---

## Licença

Distribuído sob a licença **MIT**. Veja o arquivo `LICENSE` para mais detalhes.

---

<div align="center">
  Feito com ☕ e Node.js · <strong>Inn Box — Marketing Mail Microservice</strong>
</div>
