---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 065f4174de7beafdbaac465400b047094e5ffdcb8271de4da3df677cda7cfe11
title: Statistiques des durées de chargement
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server/adminview_stats_load_time.md
canonical_url: https://help.tableau.com/current/server/fr-fr/adminview_stats_load_time.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 352866e60fbd0db12e914c14d88bd08b0fb6d24a82adcee16cac3bdf23e0e221
description: Use the Stats for Load Times view to find the views most expensive to server performance.
---
[Passer au contenu principal](#main-content)

# Statistiques des durées de chargement

La vue Statistiques des temps de chargement affiche les vues qui sont les plus gourmandes en termes de performances du serveur. Vous pouvez filtrer par vue et par période. Les administrateurs de serveurs peuvent filtrer par site. Vous pouvez également limiter la vue en fonction du temps de chargement en secondes, en utilisant le filtre coulissant Temps de chargement. Les temps de chargement concernent le serveur. Selon votre navigateur client et votre réseau, le temps de chargement peut varier légèrement.

Le graphique Temps de chargement moyen montre le temps de chargement moyen des vues en fonction des filtres que vous définissez. Placez le curseur sur un point pour voir des détails. Sélectionnez un point de la ligne pour mettre à jour le reste de la vue pour la sélection :

![Le graphique en courbes affiche les durées de chargement des vues au cours de la dernière heure, tandis que le nuage de points visualise les durées de chargement des vues individuelles.](/tableau/current/fr-fr/server/fr-fr/Img/adminview_loadtime.png)

La vue Temps de chargement exact montre le temps de chargement exact des vues répertoriées. Une ligne verticale indique le temps de chargement moyen de chaque vue. Sélectionnez un repère pour voir les détails d’une instance spécifique de chargement de la vue :

![Une table avec une liste de vues et leurs durées de chargement.](/tableau/current/fr-fr/server/fr-fr/Img/adminview_load_time_exact.png)