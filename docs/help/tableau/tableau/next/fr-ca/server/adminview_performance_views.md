---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c52cbc8640a2419a89ed0f1c5a0de99d715912733fabf437bd74d4d9c79d6a87
title: Performances des vues
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/server/adminview_performance_views.md
canonical_url: https://help.tableau.com/v0.0/server/fr-ca/adminview_performance_views.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 84a7a8b0325401c9bcb034b0956e74ff53a5385798868fd6769f14a64bf6b7f9
description: Use the Performance of Views admin view to see view load times and concurrent session counts.
---
[Passer au contenu principal](#main-content)

# Performances des vues

**Remarque :** cette vue est uniquement disponible pour les administrateurs de serveur. Pour accéder aux vues de serveur sur les déploiements multi-sites, cliquez sur le menu du site et sélectionnez **Gérer tous les sites**. Pour plus d’informations sur la navigation des vues administratives, consultez [Vues administratives](https://help.tableau.com/v0.0/server/fr-ca/adminview.htm) .

La vue administrative Performances des vues affiche la durée de chargement des vues et le nombre de sessions s’exécutant à un moment donné sur le serveur.

**Important :** Si vous procédez à une mise à niveau d’une ancienne version de Tableau Server à la version 2025.1.x ou une version ultérieure, notez que la façon dont l’affichage de la vue est calculé donne l’impression que les temps de chargement augmentent considérablement. Cela n’indique pas un changement réel des performances des vues. Cette impression est liée à une modification du mode d’affichage du graphique.

![Un graphique de série chronologique affiche les durées de chargement des vues au cours de la semaine écoulée, un graphique à barres illustre le nombre de sessions et un graphique à barres horizontales délimite les vues individuelles.](/tableau/next/fr-ca/server/fr-ca/Img/adminview_performance_of_views.png)

Vous pouvez comparer les pics de nombre de sessions avec les pics de durée de chargement lente pour identifier les heures du jour auxquelles l’intensité du trafic utilisateur ralentit le serveur. Vous pouvez également examiner les vues individuelles par durée de chargement afin de déterminer quelles vues nécessitent le temps de chargement le plus long. Pour des informations sur l’optimisation du serveur, consultez [Optimisation du trafic utilisateur](https://help.tableau.com/v0.0/server/fr-ca/perf_optimize_user_traffic.htm).

Certaines vues peuvent demander un temps de chargement plus long, quel que soit le moment où elles sont visualisées. Vous pouvez identifier les classeurs qui ont besoin d’être optimisés avec la vue administrative Statistiques de temps de chargement. Voici quelques moyens simples d’optimiser les classeurs :

- Afficher moins d’informations dans chaque vue.
- Diviser les vues.
- Réduire le nombre de filtres.
- Utiliser des extraits de données.