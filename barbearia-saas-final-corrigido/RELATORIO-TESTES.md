# Relatório de testes V3

| Funcionalidade | Implementação | Teste | Resultado |
|---|---|---|---|
| Cadastro | Backend local | Smoke | Aprovado |
| Slugs únicos | Backend | Smoke multi-tenant | Aprovado |
| Isolamento público | Rota por slug | Smoke | Aprovado |
| Sessão persistente | JSON com expiração | Login/bootstrap | Aprovado |
| Intervalo de almoço | Backend | Reserva às 12h | Rejeitada |
| Conflito | Backend | Duas reservas iguais | Segunda rejeitada |
| PostgreSQL | Migração e script | Não há servidor configurado | Pendente de ambiente |
| WhatsApp Meta | Documentação | Sem credenciais | Dependência externa |
| PIX manual | Estrutura parcial | Sem comprovante/storage | Parcial |
| Servidor PostgreSQL | `server-postgres.js` | Sem PostgreSQL local | Não executado nesta máquina |
| Guarda de produção | `NODE_ENV=production` sem URL | Execução local | Aprovado |
