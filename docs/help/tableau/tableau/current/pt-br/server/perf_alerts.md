---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 50d8e2b06cfc3649c875b981701f28f16a4773e298fc19147752d9023c245b9c
title: Notificações do Tableau Server
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/perf_alerts.md
canonical_url: https://help.tableau.com/current/server/pt-br/perf_alerts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 43333238fbcca704e9b9e2e9478593a4d97792c90d61cc12b2e6620dc0f7c6b2
description: Set up email notifications for disk space and process events on Tableau Server.
---
[Pular para o conteúdo principal](#main-content)

# Notificações do Tableau Server

Configure notificações de e-mail para quando o servidor estiver sem espaço em disco e quando os processos do servidor forem interrompidos ou reiniciados. Essas condições frequentemente significam que há um problema imediato.

Para enviar notificações, o Tableau Server deve poder se conectar a um servidor de e-mail, também conhecido como um servidor de Protocolo de Transferência de Correio Simples (SMTP). Um servidor SMTP é um serviço para o qual podem ser enviadas mensagens de saída (ele não trata e-mail de chegada). Antes de configurar notificações, é necessário configurar o Tableau Server primeiro para se comunicar com o servidor de de e-mail SMTP. Para obter mais informações, consulte [Configurar o SMTP](https://help.tableau.com/current/server/pt-br/config_smtp.htm).

Uma vez configurado o servidor de e-mail SMTP, configure as notificações para monitorar os eventos de integridade do servidor. Para obter mais informações, consulte [Configurar notificação de evento do servidor](https://help.tableau.com/current/server/pt-br/email.htm).