# Barbearia SaaS

## Executar

Use Node.js 18 ou superior:

```powershell
node server.js
```

Abra `http://localhost:3478`. Na primeira visita, use **Criar barbearia**.

## Implementado

- Persistência local em `data/barbearias.json` (desenvolvimento).
- Cadastro inicial da barbearia e proprietário.
- Senha armazenada com `scrypt`, nunca em texto puro.
- Login, sessão e logout.
- Isolamento por `barbershop_id` em todas as consultas.
- Cadastro e edição de serviços sem apagar histórico.
- Cadastro de barbeiros.
- Agenda, bloqueios e status de agendamentos.
- Reserva pendente por 30 minutos.
- Confirmação, recusa, cancelamento e conclusão.
- Validação de sobreposição no backend, por barbeiro e duração do serviço.
- Bot ligado/desligado no cadastro da barbearia.
- Fuso salvo como `America/Sao_Paulo`.
- Site público local em `/site.html`.
- Fluxo de atendimento local em `/bot.html`, com menus, serviço, barbeiro, data, horário, nome e pedido pendente.
- Horários de funcionamento editáveis no painel.

## Limites desta etapa

- Multi-tenant por slug (`/studio-pereira`) com isolamento de `shop_id`.
- Rotas de site público por slug e Painel Master protegido no backend.
- Bloqueios, expediente, duração e conflitos validados no servidor.
- Páginas de privacidade, termos, cookies e reembolso.

## PostgreSQL e produção

`migrations/001_init.sql` contém a base PostgreSQL para produção. A edição local continua sem dependências para facilitar testes. Antes de vender em produção, configure PostgreSQL, HTTPS, sessões persistentes, backups e variáveis `MASTER_EMAIL` e `MASTER_PASSWORD`.

Em `NODE_ENV=production`, o servidor encerra se `DATABASE_URL` não existir. Isso evita publicar acidentalmente usando o armazenamento local.

Para produção PostgreSQL:

```powershell
npm install
$env:NODE_ENV="production"
$env:DATABASE_URL="postgresql://usuario:senha@host:5432/barbearia"
npm run start:postgres
```

O `server-postgres.js` executa a migração na inicialização, usa transações, sessões persistentes no banco e bloqueio transacional por horário. O modo JSON continua disponível apenas para desenvolvimento local.

O servidor PostgreSQL atende o painel existente em `/api/bootstrap`, serviços, barbeiros, horários, intervalos, bloqueios, clientes, agendamentos, relatórios e configurações. O Painel Master usa rotas protegidas por `role=super_admin`.

Teste de conexão:

```powershell
npm run test:postgres
```

Sem `DATABASE_URL`, o teste é marcado como **SKIP**, não como aprovado.

## Painel Master

Defina as variáveis do `.env.example`, inicie o servidor e abra `/master.html`. O bloqueio e a reativação são realizados no backend. A rotina de cobrança PIX e o bloqueio automático por vencimento ainda precisam ser conectados ao provedor/rotina de produção.

## WhatsApp

O fluxo web de agendamento funciona. A Cloud API oficial da Meta ainda depende de Business Manager, número, token e webhook externos. Não há QR Code falso nem status conectado simulado.

## Testes

```powershell
node tests/smoke.js
```

O smoke test cobre cadastro, slug, endpoint público e health check. Testes de PostgreSQL, concorrência real, cobrança e WhatsApp exigem os serviços externos correspondentes.
- O fluxo `/bot.html` é um substituto local do WhatsApp: não envia mensagens e não usa QR Code.
- A integração real com a Cloud API oficial da Meta ainda depende do cadastro e do número de teste.
- O site público usa dados da primeira barbearia cadastrada; a seleção por slug/domínio fica para a publicação SaaS.

O diretório `whatsapp-auto` é um projeto antigo separado e não foi usado, pois utiliza conexão por QR Code e não atende ao requisito da Cloud API oficial.
