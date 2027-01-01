# Auditoria final

## Confirmado no código

- Desenvolvimento local continua em `server.js` com JSON.
- Produção possui `server-postgres.js` com `pg`, migração automática, sessões no PostgreSQL e transação de agendamento.
- Slugs são usados nas rotas públicas e não há fallback para a primeira barbearia quando existem várias.
- O PostgreSQL usa `pg_advisory_xact_lock` e `SELECT ... FOR UPDATE` para reduzir corridas de reservas.
- Senhas usam `scrypt`; sessões têm hash, expiração e revogação.
- A produção sem `DATABASE_URL` falha explicitamente.

## Não testado por falta de serviço externo

- Conexão real com um PostgreSQL nesta máquina.
- Migração real do JSON para um banco remoto.
- Webhook e envio pela WhatsApp Cloud API.
- Upload e validação de comprovantes PIX.

Esses pontos não são apresentados como concluídos.
