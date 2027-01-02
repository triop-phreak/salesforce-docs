---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2411538f42a25c5fc4c8e40fbdeeec45ed3d8749260cd57abb208aeebbcf4c92
title: Statistiques des durées de chargement
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/adminview_stats_load_time.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/adminview_stats_load_time.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9eea9a72aa191deeedf970d620c86d14a96a2d0b2126c405c71c196effacd95e
description: Use the Stats for Load Times view to find the views most expensive to server performance.
---
[Passer au contenu principal](#main-content)

# Statistiques des durées de chargement

La vue Statistiques des durées de chargement affiche les vues qui sont les plus gourmandes en termes de performances du serveur. Vous pouvez filtrer par vue et par période. Les administrateurs de serveurs peuvent filtrer par site. Vous pouvez également limiter la vue en fonction du temps de chargement en secondes, en utilisant le filtre coulissant Temps de chargement. Les temps de chargement concernent le serveur. Selon votre navigateur client et votre réseau, le temps de chargement peut varier légèrement.

Le graphique Temps de chargement moyen montre le temps de chargement moyen des vues en fonction des filtres que vous définissez. Placez le curseur sur un point pour voir des détails. Sélectionnez un point de la ligne pour mettre à jour le reste de la vue pour la sélection :

![Le graphique en courbes affiche les durées de chargement des vues au cours de l’heure écoulée, tandis que le nuage de points visualise les durées de chargement des vues individuelles.](/tableau/current/fr-ca/server-linux/fr-ca/Img/adminview_loadtime.png)

La vue Temps de chargement exact montre le temps de chargement exact des vues répertoriées. Une ligne verticale indique le temps de chargement moyen de chaque vue. Sélectionnez un repère pour voir les détails d’une instance spécifique de chargement de la vue :

![Une table avec une liste de vues et leurs durées de chargement.](/tableau/current/fr-ca/server-linux/fr-ca/Img/adminview_load_time_exact.png)