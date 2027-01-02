---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 99dd0740f09d82e7beab431a1aaf71e686f6d965687aba5ec20b6bd56b0fadea
title: Notifiche di Tableau Server
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/perf_alerts.md
canonical_url: https://help.tableau.com/current/server/it-it/perf_alerts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 17daec11549a291a807d38caa4ae15fbdda43b6a8ea6bbc760b13ec059455329
description: Set up email notifications for disk space and process events on Tableau Server.
---
[Passa al contenuto principale](#main-content)

# Notifiche di Tableau Server

È possibile impostare notifiche via e-mail per quando il server sta esaurendo lo spazio su disco e per quando i processi del server si fermano o si avviano. Queste condizioni spesso significano che c’è un problema immediato.

Per inviare le notifiche, Tableau Server deve connettersi a un server di posta, noto anche come server SMTP (Simple Mail Transfer Protocol). Un server SMTP è un servizio a cui è possibile inviare messaggi e-mail in uscita. Non gestisce le e-mail in arrivo. Prima di configurare le notifiche, è necessario configurare Tableau Server per comunicare con il server di posta SMTP. Per maggiori informazioni, consulta [Configurare l’impostazione SMTP](https://help.tableau.com/current/server/it-it/config_smtp.htm).

Dopo aver configurato il server e-mail SMTP, è possibile impostare le notifiche per il monitoraggio degli eventi di integrità del server. Per maggiori informazioni, consulta [Configurare la notifica degli eventi del server](https://help.tableau.com/current/server/it-it/email.htm).