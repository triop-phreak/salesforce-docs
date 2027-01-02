---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6cc3fe0aef13d54cae96ab082d0026543b46da55f84ec0802b6da358f33f147e
title: Statistiques des durées de chargement
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/server-linux/adminview_stats_load_time.md
canonical_url: https://help.tableau.com/v0.0/server-linux/fr-ca/adminview_stats_load_time.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 87e6c4ba146e781d671ad001a43b0239494aa810cae6d7e3793959a91b249836
description: Use the Stats for Load Times view to find the views most expensive to server performance.
---
[Passer au contenu principal](#main-content)

# Statistiques des durées de chargement

La vue Statistiques des durées de chargement affiche les vues qui sont les plus gourmandes en termes de performances du serveur. Vous pouvez filtrer par vue et par période. Les administrateurs de serveurs peuvent filtrer par site. Vous pouvez également limiter la vue en fonction du temps de chargement en secondes, en utilisant le filtre coulissant Temps de chargement. Les temps de chargement concernent le serveur. Selon votre navigateur client et votre réseau, le temps de chargement peut varier légèrement.

Le graphique Temps de chargement moyen montre le temps de chargement moyen des vues en fonction des filtres que vous définissez. Placez le curseur sur un point pour voir des détails. Sélectionnez un point de la ligne pour mettre à jour le reste de la vue pour la sélection :

![Le graphique en courbes affiche les durées de chargement des vues au cours de l’heure écoulée, tandis que le nuage de points visualise les durées de chargement des vues individuelles.](/tableau/next/fr-ca/server-linux/fr-ca/Img/adminview_loadtime.png)

La vue Temps de chargement exact montre le temps de chargement exact des vues répertoriées. Une ligne verticale indique le temps de chargement moyen de chaque vue. Sélectionnez un repère pour voir les détails d’une instance spécifique de chargement de la vue :

![Une table avec une liste de vues et leurs durées de chargement.](/tableau/next/fr-ca/server-linux/fr-ca/Img/adminview_load_time_exact.png)