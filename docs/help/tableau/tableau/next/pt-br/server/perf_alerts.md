---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c096328abb41e70e9f6477321004122ebfbd6313a6a10f0a909358b8e073a807
title: Notificações do Tableau Server
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server/perf_alerts.md
canonical_url: https://help.tableau.com/v0.0/server/pt-br/perf_alerts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2c4f3e4ab3245c8929ab2a922014df343cc68ccd294ecd13e8cfce5a524a911b
description: Set up email notifications for disk space and process events on Tableau Server.
---
[Pular para o conteúdo principal](#main-content)

# Notificações do Tableau Server

Configure notificações de e-mail para quando o servidor estiver sem espaço em disco e quando os processos do servidor forem interrompidos ou reiniciados. Essas condições frequentemente significam que há um problema imediato.

Para enviar notificações, o Tableau Server deve poder se conectar a um servidor de e-mail, também conhecido como um servidor de Protocolo de Transferência de Correio Simples (SMTP). Um servidor SMTP é um serviço para o qual podem ser enviadas mensagens de saída (ele não trata e-mail de chegada). Antes de configurar notificações, é necessário configurar o Tableau Server primeiro para se comunicar com o servidor de de e-mail SMTP. Para obter mais informações, consulte [Configurar o SMTP](https://help.tableau.com/v0.0/server/pt-br/config_smtp.htm).

Uma vez configurado o servidor de e-mail SMTP, configure as notificações para monitorar os eventos de integridade do servidor. Para obter mais informações, consulte [Configurar notificação de evento do servidor](https://help.tableau.com/v0.0/server/pt-br/email.htm).