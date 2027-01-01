# WhatsApp oficial

O projeto não exibe QR Code falso e não marca uma conexão como ativa sem confirmação. Para ativar a Cloud API oficial da Meta, configure um App no Meta for Developers, WhatsApp Business Account, número de telefone, token permanente e URL HTTPS de webhook.

A integração deverá armazenar uma conexão por `barbershop_id`, validar a assinatura do webhook e encaminhar mensagens ao motor de agenda usando o slug da barbearia. O banco PostgreSQL já reserva as tabelas de conversas e mensagens na próxima migração de produção.

Sem essas credenciais externas, o agendamento pelo site continua funcional, mas o WhatsApp não é considerado conectado.
