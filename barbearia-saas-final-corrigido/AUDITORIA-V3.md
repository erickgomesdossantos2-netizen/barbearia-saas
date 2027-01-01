# Auditoria da V2

## Problemas encontrados

- O servidor usava JSON como persistência principal.
- Sessões eram mantidas somente em memória.
- Rotas públicas podiam cair na primeira barbearia cadastrada.
- O intervalo de almoço não era validado.
- Bloqueios não diferenciavam barbeiro.
- Não havia teste de multi-tenant suficiente.
- O Painel Master tinha gestão básica, sem cobrança operacional.
- WhatsApp ainda não tinha credenciais/webhook da Meta.

## Correções nesta versão

- Slug obrigatório quando existe mais de uma barbearia.
- Sessões persistidas com hash e expiração de 8 horas.
- Logout remove sessão persistida.
- Intervalos e bloqueios por barbeiro são validados no backend.
- Testes cobrem slug, isolamento, sessão, intervalo e conflito.
- Migração PostgreSQL ampliada e script JSON criado.
- Produção sem `DATABASE_URL` falha explicitamente.

## Limitações honestas

O modo local continua usando JSON para desenvolvimento. A integração completa de todas as rotas em PostgreSQL, o envio real da Cloud API do WhatsApp e o recebimento de comprovantes PIX dependem de infraestrutura e credenciais externas e não são declarados como concluídos.
