---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9fdd033ef5b7e17b2ef840aa747c7cdbfc5a400267f0a4459764b3976f97c078
title: Notifications Tableau Server
collection: tableau
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/next/fr-fr/server/perf_alerts.md
canonical_url: https://help.tableau.com/v0.0/server/fr-fr/perf_alerts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 44280b46629c426cfa48358d094044f3ba792cf9579533c0d619d46ceeebc126
description: Set up email notifications for disk space and process events on Tableau Server.
---
[Passer au contenu principal](#main-content)

# Notifications Tableau Server

Vous pouvez configurer des notifications par e-mail dans le cas où l’espace disque devient insuffisant sur le serveur ou en cas de démarrage ou d’arrêt des processus du serveur. Ces conditions signifient souvent qu’il y a un problème immédiat.

Pour envoyer des notifications, Tableau Server doit pouvoir se connecter à un serveur de messagerie, également connu sous le nom de serveur SMTP (Simple Mail Transfer Protocol). Un serveur SMTP est un service auquel vous pouvez envoyer des e-mails sortants (il ne gère pas les e-mails entrants). Avant de configurer les notifications, vous devez d’abord configurer Tableau Server pour qu’il communique avec votre serveur de messagerie SMTP. Pour plus d’informations, consultez [Configurer les paramètres SMTP](https://help.tableau.com/v0.0/server/fr-fr/config_smtp.htm).

Une fois que vous avez configuré votre serveur de messagerie SMTP, vous pouvez configurer les notifications pour la surveillance des événements d’intégrité du serveur. Pour plus d’informations, consultez [Configurer la notification d’événement serveur](https://help.tableau.com/v0.0/server/fr-fr/email.htm).