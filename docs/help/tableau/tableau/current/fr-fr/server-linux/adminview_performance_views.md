---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 48146e736d7358888fe406d02b08c557ac080a1b839381355cb742776f0828b3
title: Performances des vues
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/adminview_performance_views.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/adminview_performance_views.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 115dc7cc434b92b59f805afd01c70c53e3f4c618b1904facfa5fb8cb8ba15250
description: Use the Performance of Views admin view to see view load times and concurrent session counts.
---
[Passer au contenu principal](#main-content)

# Performances des vues

**Remarque :** cette vue est uniquement disponible pour les administrateurs de serveur. Pour accéder aux vues du serveur dans un déploiement multisite, cliquez sur le menu du site, puis sélectionnez **Gérer tous les sites**. Pour plus d’informations sur la navigation des vues administratives, consultez [Vues administratives](https://help.tableau.com/current/server-linux/fr-fr/adminview.htm) .

La vue administrative Performances des vues affiche la durée de chargement des vues et le nombre de sessions s’exécutant à un moment donné sur le serveur.

**Important :** si vous effectuez une mise à niveau d’une ancienne version de Tableau Server vers la version 2025.1.x ou ultérieure, sachez que la façon dont l’affichage de la vue est calculé donne l’impression que les temps de chargement ont considérablement augmenté. Ce phénomène ne reflète pas un changement réel dans les performances de la vue, mais est dû à un changement dans le mode d’affichage du graphique.

![Un graphique de séries chronologiques affiche les durées de chargement des vues au cours de la semaine écoulée, un graphique à barres illustre le nombre de sessions et un graphique à barres horizontales délimite les vues individuelles.](/tableau/current/fr-fr/server-linux/fr-fr/Img/adminview_performance_of_views.png)

Vous pouvez comparer les pics de nombre de sessions avec les pics de durée de chargement lente pour identifier les heures du jour auxquelles l’intensité du trafic utilisateur ralentit le serveur. Vous pouvez également examiner les vues individuelles par durée de chargement afin de déterminer quelles vues nécessitent le temps de chargement le plus long.

Certaines vues peuvent demander un temps de chargement plus long, quel que soit le moment où elles sont visualisées. Vous pouvez identifier les classeurs qui ont besoin d’être optimisés avec la vue administrative Statistiques de temps de chargement. Voici quelques moyens simples d’optimiser les classeurs :

- Afficher moins d’informations dans chaque vue.
- Diviser les vues.
- Réduire le nombre de filtres.
- Utiliser des extraits de données.