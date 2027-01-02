---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bf6df48191718b66e98cd759bf11f1cf4226d1208f93835daf322b42d0808262
title: Performances des vues
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/adminview_performance_views.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/adminview_performance_views.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5712f9b9ac89b7d6cc4d6789df142781b082cb3ed40069e15a4fe2176f31ac03
description: Use the Performance of Views admin view to see view load times and concurrent session counts.
---
[Passer au contenu principal](#main-content)

# Performances des vues

**Remarque :** cette vue est uniquement disponible pour les administrateurs de serveur. Pour accéder aux vues de serveur sur les déploiements multi-sites, cliquez sur le menu du site et sélectionnez **Gérer tous les sites**. Pour plus d’informations sur la navigation des vues administratives, consultez [Vues administratives](https://help.tableau.com/current/server-linux/fr-ca/adminview.htm) .

La vue administrative Performances des vues affiche la durée de chargement des vues et le nombre de sessions s’exécutant à un moment donné sur le serveur.

**Important :** Si vous procédez à une mise à niveau d’une ancienne version de Tableau Server à la version 2025.1.x ou une version ultérieure, notez que la façon dont l’affichage de la vue est calculé donne l’impression que les temps de chargement augmentent considérablement. Cela n’indique pas un changement réel des performances des vues. Cette impression est liée à une modification du mode d’affichage du graphique.

![Un graphique de série chronologique affiche les durées de chargement des vues au cours de la semaine écoulée, un graphique à barres illustre le nombre de sessions et un graphique à barres horizontales délimite les vues individuelles.](/tableau/current/fr-ca/server-linux/fr-ca/Img/adminview_performance_of_views.png)

Vous pouvez comparer les pics de nombre de sessions avec les pics de durée de chargement lente pour identifier les heures du jour auxquelles l’intensité du trafic utilisateur ralentit le serveur. Vous pouvez également examiner les vues individuelles par durée de chargement afin de déterminer quelles vues nécessitent le temps de chargement le plus long.

Certaines vues peuvent demander un temps de chargement plus long, quel que soit le moment où elles sont visualisées. Vous pouvez identifier les classeurs qui ont besoin d’être optimisés avec la vue administrative Statistiques de temps de chargement. Voici quelques moyens simples d’optimiser les classeurs :

- Afficher moins d’informations dans chaque vue.
- Diviser les vues.
- Réduire le nombre de filtres.
- Utiliser des extraits de données.