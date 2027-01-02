---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 640441181fba961ceb67134b41b6364fc44d9dd0eb78d67a652ffaf6c79846e2
title: Statistiques d’utilisation de l’espace
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/server-linux/adminview_space.md
canonical_url: https://help.tableau.com/v0.0/server-linux/fr-ca/adminview_space.htm
source_site: help.tableau.com
content_type: documentation
content_hash: facb3c0a27aa5a651045d3a78e178811ae17e6991224d543fa67c5e68863636e
description: Use the Stats for Space Usage view to identify which content uses the most disk space by user and project.
---
[Passer au contenu principal](#main-content)

# Statistiques d’utilisation de l’espace

La vue Statistiques d’utilisation de l’espace peut vous aider à identifier le contenu Tableau qui utilise le plus d’espace disque sur le serveur. L’utilisation de l’espace disque s’affiche par utilisateur, par projet et par la taille du contenu Tableau (classeur, source de données, sortie de flux ou connexion virtuelle) et est arrondie au nombre le plus proche.

Notez que les connexions virtuelles nécessitent Gestion des données. Consultez [À propos de Gestion des données](https://help.tableau.com/v0.0/server-linux/fr-ca/dm_overview.htm) pour plus de détails.

Pour ouvrir cette vue, cliquez sur État du site dans la barre de navigation de gauche, puis sous Tableau de bord, cliquez sur Statistiques d’utilisation de l’espace.

![Un graphique à barres dans la vue administrative montre l’utilisation de l’espace sur un site, classée par utilisateur, par projet, par classeur et par source de données.](/tableau/next/fr-ca/server-linux/fr-ca/Img/adminview_space.png)

Utilisez le filtre Taille min. pour contrôler quel contenu Tableau s’affiche, en fonction de la quantité d’espace qu’ils occupent.

Trois graphiques à barres vous donnent des renseignements concernant l’utilisation de l’espace sur votre Tableau Server  :

- Quels utilisateurs utilisent le plus d’espace : montre les utilisateurs qui possèdent des sources de données et des classeurs qui occupent le plus d’espace. Cliquez sur un nom d’utilisateur pour filtrer les deux graphiques suivants pour cet utilisateur. Cliquez sur la barre de la source de données ou sur la barre du classeur pour un utilisateur afin de filtrer les deux graphiques suivants de ce type d’objet pour cet utilisateur. Cliquez sur l’utilisateur sélectionné ou sur la barre pour effacer la sélection.
- Quels projets utilisent le plus d’espace : montre les projets dont les sources de données et les classeurs occupent le plus d’espace. Si un utilisateur ou un type d’objet est sélectionné dans le graphique Quels utilisateurs utilisent le plus d’espace, ceci affiche des renseignements spécifiques à la sélection.
- Quels classeurs, sources de données, flux et connexions virtuelles utilisent le plus d’espace : Ceci indique quel contenu Tableau occupe le plus d’espace. Les barres sont codées en couleur en fonction du délai écoulé depuis la dernière actualisation.

Placez le curseur sur une barre pour afficher les détails d’utilisation :

![Les utilisateurs sont organisés par site, et leur utilisation respective de l’espace est représentée dans un graphique à barres dans la vue administrative.](/tableau/next/fr-ca/server-linux/fr-ca/Img/adminview_space_usage02.png)

Cliquez sur une barre pour la sélectionner et mettre à jour les autres zones de la vue en fonction de cette sélection.