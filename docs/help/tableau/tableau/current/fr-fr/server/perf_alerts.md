---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 826004e0598913c132895c416a275ba1fd96b1423e8a5752d098820a66837502
title: Notifications Tableau Server
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server/perf_alerts.md
canonical_url: https://help.tableau.com/current/server/fr-fr/perf_alerts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 493cede499c25e49205e63259210b1e1adb12b0b290c17944badeb5e13e138e6
description: Set up email notifications for disk space and process events on Tableau Server.
---
[Passer au contenu principal](#main-content)

# Notifications Tableau Server

Vous pouvez configurer des notifications par e-mail dans le cas où l’espace disque devient insuffisant sur le serveur ou en cas de démarrage ou d’arrêt des processus du serveur. Ces conditions signifient souvent qu’il y a un problème immédiat.

Pour envoyer des notifications, Tableau Server doit pouvoir se connecter à un serveur de messagerie, également connu sous le nom de serveur SMTP (Simple Mail Transfer Protocol). Un serveur SMTP est un service auquel vous pouvez envoyer des e-mails sortants (il ne gère pas les e-mails entrants). Avant de configurer les notifications, vous devez d’abord configurer Tableau Server pour qu’il communique avec votre serveur de messagerie SMTP. Pour plus d’informations, consultez [Configurer les paramètres SMTP](https://help.tableau.com/current/server/fr-fr/config_smtp.htm).

Une fois que vous avez configuré votre serveur de messagerie SMTP, vous pouvez configurer les notifications pour la surveillance des événements d’intégrité du serveur. Pour plus d’informations, consultez [Configurer la notification d’événement serveur](https://help.tableau.com/current/server/fr-fr/email.htm).