---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3e32649d3993868558a486f85384e84822a966a2198556deca4620ccef243bfb
title: Statistiques d’utilisation de l’espace
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/adminview_space.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/adminview_space.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dda8f8b4a417086ffc18defb1b69a268cadefab46380888130addfcedceec109
description: Use the Stats for Space Usage view to identify which content uses the most disk space by user and project.
---
[Passer au contenu principal](#main-content)

# Statistiques d’utilisation de l’espace

La vue Statistiques d’utilisation de l’espace peut vous aider à identifier quel contenu Tableau requiert le plus d’espace disque sur le serveur. Les données relatives à l’utilisation de l’espace disque sont affichées par utilisateur, projet et taille du contenu Tableau (classeur, source de données, sortie de flux ou connexion virtuelle) et sont arrondies à la valeur la plus proche.

Notez que les connexions virtuelles nécessitent Data Management. Voir [À propos de Data Management](https://help.tableau.com/current/server-linux/fr-fr/dm_overview.htm) pour plus de détails.

Pour ouvrir cette vue, cliquez sur État du site dans la barre de navigation de gauche, puis sous Tableau de bord, cliquez sur Statistiques d’utilisation de l’espace.

![Un graphique à barres dans la vue administrative montre l’utilisation de l’espace sur un site, classée par utilisateur, projet, classeur et source de données.](/tableau/current/fr-fr/server-linux/fr-fr/Img/adminview_space.png)

Utilisez le filtre Taille minimum pour contrôler les sorties de flux affichées, selon la quantité d’espace qu’elles occupent.

Trois graphiques à barres vous donnent des informations concernant l’utilisation de l’espace sur votre Tableau Server :

- Quels utilisateurs utilisent le plus d’espace : montre les utilisateurs dont les sources de données et les classeurs occupent le plus d’espace. Cliquez sur un nom d’utilisateur pour filtrer les deux graphiques suivants pour cet utilisateur. Cliquez sur la barre de la source de données ou sur la barre du classeur pour un utilisateur en vue de filtrer les deux graphiques suivants de ce type d’objet pour cet utilisateur. Cliquez sur l’utilisateur sélectionné ou sur la barre pour effacer la sélection.
- Quels projets utilisent le plus d’espace : montre les projets dont les sources de données et les classeurs occupent le plus d’espace. Si un utilisateur ou un type d’objet est sélectionné dans le graphique Quels utilisateurs utilisent le plus d’espace, le graphique affiche des informations spécifiques à la sélection.
- Quels classeurs, sources de données, flux et connexions virtuelles utilisent le plus d’espace : montre quel contenu Tableau utilise le plus d’espace. Les barres sont codées en couleur en fonction du délai évoulé depuis la dernière actualisation.

Placez le curseur sur une barre pour afficher les détails d’utilisation :

![Les utilisateurs sont organisés par site, avec leur utilisation respective de l’espace représentée dans un graphique à barres dans la vue administrative.](/tableau/current/fr-fr/server-linux/fr-fr/Img/adminview_space_usage02.png)

Cliquez sur une barre pour la sélectionner et mettre à jour les autres zones de la vue en fonction de cette sélection.