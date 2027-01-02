---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e1fa80f74ab6ca08a4b703c5f012e62576b9d2741a0797ea68153596d657f07f
title: Notifiche di Tableau Server
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/server/perf_alerts.md
canonical_url: https://help.tableau.com/v0.0/server/it-it/perf_alerts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: baaa8315f7b1cf5cbb07b3752b6966745cd2421f4c9cde3d63431a3bf461f227
description: Set up email notifications for disk space and process events on Tableau Server.
---
[Passa al contenuto principale](#main-content)

# Notifiche di Tableau Server

È possibile impostare notifiche via e-mail per quando il server sta esaurendo lo spazio su disco e per quando i processi del server si fermano o si avviano. Queste condizioni spesso significano che c’è un problema immediato.

Per inviare le notifiche, Tableau Server deve connettersi a un server di posta, noto anche come server SMTP (Simple Mail Transfer Protocol). Un server SMTP è un servizio a cui è possibile inviare messaggi e-mail in uscita. Non gestisce le e-mail in arrivo. Prima di configurare le notifiche, è necessario configurare Tableau Server per comunicare con il server di posta SMTP. Per maggiori informazioni, consulta [Configurare l’impostazione SMTP](https://help.tableau.com/v0.0/server/it-it/config_smtp.htm).

Dopo aver configurato il server e-mail SMTP, è possibile impostare le notifiche per il monitoraggio degli eventi di integrità del server. Per maggiori informazioni, consulta [Configurare la notifica degli eventi del server](https://help.tableau.com/v0.0/server/it-it/email.htm).