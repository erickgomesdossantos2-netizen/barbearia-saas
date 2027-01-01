# Correção final

## Implementado no servidor PostgreSQL

| Área | Estado |
|---|---|
| Serviços | CRUD com `barbershop_id` |
| Barbeiros | Cadastro e edição com propriedade validada |
| Horários | Atualização por dia e expediente |
| Intervalos | Criação e remoção, gerais por dia |
| Bloqueios | Criação e remoção, gerais ou por barbeiro |
| Agendamentos | Criação transacional, status e conflito |
| Clientes | Listagem e cadastro isolados |
| Configuração | Atualização da própria barbearia |
| Master | Barbearias, planos, assinaturas, pagamentos e confirmação |
| Inadimplência | Sweep horário com tolerância de cinco dias |
| Sessões | Persistentes no PostgreSQL, expiração e revogação |

## Concorrência

O servidor bloqueia o barbeiro durante a transação e a migração adiciona uma restrição PostgreSQL `EXCLUDE` com `tstzrange`, impedindo sobreposições mesmo quando os inícios são diferentes.

## Testes

- Testes locais JSON: executados e aprovados.
- Persistência após reinício local: executada e aprovada.
- Guarda de produção sem `DATABASE_URL`: executada e aprovada.
- Teste PostgreSQL real: não executado porque não há `DATABASE_URL` disponível neste ambiente.
- WhatsApp e comprovantes: dependem de serviços externos.
