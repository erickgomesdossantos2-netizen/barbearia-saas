# Checklist de produção

1. Use PostgreSQL com `migrations/001_init.sql`.
2. Configure HTTPS, domínio e backups automáticos.
3. Defina `MASTER_EMAIL` e `MASTER_PASSWORD` fora do código.
4. Migre `data/barbearias.json` somente depois de validar contagens e amostras.
5. Inicie com `npm run start:postgres`, não com `npm start`.
6. Rode `npm run migrate:json` apontando para o JSON antigo e confira o relatório antes de trocar o tráfego.
7. Configure a Cloud API oficial do WhatsApp e o webhook.
8. Teste isolamento entre duas barbearias antes de liberar clientes.

O modo local usa JSON persistente para funcionar sem cartão ou serviço externo. Ele é adequado para demonstração e homologação, não para uma operação SaaS de alto volume.
