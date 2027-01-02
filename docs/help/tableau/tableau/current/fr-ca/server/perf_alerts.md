---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 739d1555700e14c6616c36c95122d3c2469bdc19dcb637637d80d95f1ff11034
title: Notifications Tableau Server
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server/perf_alerts.md
canonical_url: https://help.tableau.com/current/server/fr-ca/perf_alerts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a73708c84fd7a5bf457be15dcd7bcbeca168cb66e7bd3b7dc120b2bc6d67cdb8
description: Set up email notifications for disk space and process events on Tableau Server.
---
[Passer au contenu principal](#main-content)

# Notifications Tableau Server

Vous pouvez configurer des notifications par courriel dans le cas où l’espace disque devient insuffisant sur le serveur ou en cas de démarrage ou d’arrêt des processus du serveur. Ces conditions signifient souvent qu’il y a un problème immédiat.

Pour envoyer des notifications, Tableau Server doit pouvoir se connecter à un serveur de messagerie, également connu sous le nom de serveur SMTP (Simple Mail Transfer Protocol). Un serveur SMTP est un service auquel vous pouvez envoyer des courriels sortants (il ne gère pas les courriels entrants). Avant de configurer les notifications, vous devez d’abord configurer Tableau Server pour qu’il communique avec votre serveur de messagerie SMTP. Pour plus d’informations, consultez [Configurer les paramètres SMTP](https://help.tableau.com/current/server/fr-ca/config_smtp.htm).

Une fois que vous avez configuré votre serveur de messagerie SMTP, vous pouvez configurer les notifications pour la surveillance des événements d’intégrité du serveur. Pour plus d’informations, consultez [Configurer la notification d’événement serveur](https://help.tableau.com/current/server/fr-ca/email.htm).