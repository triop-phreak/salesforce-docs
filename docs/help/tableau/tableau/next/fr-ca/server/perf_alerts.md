---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 527ae90c9f03515da57ba4dca7840f303e047905cb0a98fa62914e90e4a4ad9e
title: Notifications Tableau Server
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/server/perf_alerts.md
canonical_url: https://help.tableau.com/v0.0/server/fr-ca/perf_alerts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ab8cbe16ea91e77b36ec75569b7471e1276b180c4636db9841a31784d7fea751
description: Set up email notifications for disk space and process events on Tableau Server.
---
[Passer au contenu principal](#main-content)

# Notifications Tableau Server

Vous pouvez configurer des notifications par courriel dans le cas où l’espace disque devient insuffisant sur le serveur ou en cas de démarrage ou d’arrêt des processus du serveur. Ces conditions signifient souvent qu’il y a un problème immédiat.

Pour envoyer des notifications, Tableau Server doit pouvoir se connecter à un serveur de messagerie, également connu sous le nom de serveur SMTP (Simple Mail Transfer Protocol). Un serveur SMTP est un service auquel vous pouvez envoyer des courriels sortants (il ne gère pas les courriels entrants). Avant de configurer les notifications, vous devez d’abord configurer Tableau Server pour qu’il communique avec votre serveur de messagerie SMTP. Pour plus d’informations, consultez [Configurer les paramètres SMTP](https://help.tableau.com/v0.0/server/fr-ca/config_smtp.htm).

Une fois que vous avez configuré votre serveur de messagerie SMTP, vous pouvez configurer les notifications pour la surveillance des événements d’intégrité du serveur. Pour plus d’informations, consultez [Configurer la notification d’événement serveur](https://help.tableau.com/v0.0/server/fr-ca/email.htm).