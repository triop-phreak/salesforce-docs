---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fda825f4c8a2decd7e29bc88164eae4bcfbc71c63f69567b125f54139180d5da
title: Espace disque serveur
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server/adminview_space_all_nodes.md
canonical_url: https://help.tableau.com/current/server/fr-fr/adminview_space_all_nodes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8436f6457026ed18b6f4b7b70ee089e8ed1d17082e0fbca2f2731deca8baa70c
description: Use the Server Disk Space view to monitor disk space in use across Tableau Server nodes.
---
[Passer au contenu principal](#main-content)

# Espace disque serveur

**Remarque :** cette vue est uniquement disponible pour les administrateurs de serveur. Pour accéder aux vues du serveur dans un déploiement multisite, cliquez sur le menu du site, puis sélectionnez **Gérer tous les sites**. Pour plus d’informations sur la navigation des vues administratives, consultez [Vues administratives](https://help.tableau.com/current/server/fr-fr/adminview.htm) .

Utilisez la vue Espace disque du serveur pour voir la quantité d’espace disque utilisée sur l’ordinateur ou les ordinateurs exécutant Tableau Server, où l’espace disque désigne uniquement la partition sur laquelle Tableau Server est installé. Vous pouvez également utiliser cette vue pour identifier des changements soudains dans l’utilisation de l’espace disque.

Cette vue indique l’utilisation de l’espace disque en tant que valeur décimale de Go. Si le système d’exploitation de vos ordinateurs Tableau Server indique la valeur à l’aide d’un Go binaire, les montants peuvent différer.

Dans le cas d’une installation distribuée, la vue affiche les informations concernant chaque ordinateur du cluster.

![Le graphique à barres affiche l’utilisation la plus récente de l’espace disque tandis qu’un graphique en courbes montre l’utilisation de l’espace disque libre en gigaoctets au cours du mois dernier pour cinq serveurs distincts.](/tableau/current/fr-fr/server/fr-fr/Img/adminview_space_all_nodes.png)

La vue Espace de disque serveur contient deux graphiques :

- **Quelle est l’utilisation d’espace disque la plus récente ?**—Ce graphique montre l’utilisation de l’espace disque sur les 30 derniers jours en gigaoctets et sous forme de pourcentage. L’espace disque se rapporte uniquement à la partition sur laquelle Tableau Server est installé.
- **Quelle est été la tendance d’espace disque disponible sur le dernier mois ?**—Ce graphique montre les changements dans l’utilisation de l’espace disque au cours du dernier mois. Posez votre pointeur sur une ligne pour afficher la quantité exacte d’espace libre disponible à un moment donné.

Lorsque l’espace disque devient faible sur Tableau Server, vous pouvez supprimer des fichiers pour libérer de l’espace.

Pour plus d’informations, consultez [Résoudre les problèmes liés à l’utilisation de l’espace disque sur les noeuds Tableau Server](https://help.tableau.com/current/server/fr-fr/trouble_disk_space.htm).

**Astuce :** vous pouvez faire en sorte que Tableau Server envoie une notification lorsque l’espace disque disponible tombe en-dessous d’un seuil que vous spécifiez. Pour plus d’informations, consultez [Configurer la notification d’événement serveur](https://help.tableau.com/current/server/fr-fr/email.htm).