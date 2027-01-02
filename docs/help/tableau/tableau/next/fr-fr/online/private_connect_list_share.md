---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 590ad229628fc74e3f3cdc50726acfb4a6bce2a8ea1b68c6c9a67393f63906ba
title: Répertorier et partager des connexions privées sortantes
collection: tableau
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/next/fr-fr/online/private_connect_list_share.md
canonical_url: https://help.tableau.com/v0.0/online/fr-fr/private_connect_list_share.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b0f2ead7f12aba04361037b3d89338cbadbf69126e1e79edec567c499b29c58e
description: List and share private connections with creators in Tableau Cloud.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Répertorier et partager des connexions privées sortantes

## Administrateur Cloud

En tant qu’administrateur Cloud, consultez toutes les connexions privées à l’aide de l’onglet Connexion privée dans les Paramètres de Tableau Cloud Manager (TCM) :

- Connectez-vous à Tableau Cloud Manager (TCM).
- Allez à Paramètres.
- Sélectionnez l’onglet Connexion privée.

![Table des connexions privées d’un administrateur cloud](/tableau/next/fr-fr/online/fr-fr/Img/private_connect_cloud_admin_private_connection_table.png)

La liste des connexions privées dans les paramètres TCM inclut toutes les connexions privées, quel que soit leur état ou l’affectation de site.

Si vous ne voyez pas l’onglet Connexion privée, adressez-vous à votre gestionnaire de compte Tableau et vérifiez que vous utilisez Tableau Cloud avec une édition de licence Enterprise ou Tableau+, et que vous disposez d’au moins une licence complémentaire de point de terminaison Connexion privée.

## Administrateur de site

En tant qu’administrateur de site, consultez les connexions privées utilisables dans l'onglet Connexion privée dans les Paramètres du site :

1. Connectez-vous à votre site cloud Tableau.
2. Allez à Paramètres.
3. Sélectionnez l’onglet Connexion privée.

![Une table des connexions privées de l’administrateur de site](/tableau/next/fr-fr/online/fr-fr/Img/private_connect_site_admin_private_connection_table.png)

Si vous ne pouvez pas voir l’onglet Connexion privée ou si la liste des connexions privées semble inexacte ou incomplète, adressez-vous à votre administrateur cloud.

## Partager une connexion privée avec des utilisateurs Creator

Les utilisateurs Creator ont besoin de l’Adresse de connexion de la connexion privée pour se connecter aux données hébergées par AWS. Les administrateurs cloud et les administrateurs de site obtiennent l’adresse de connexion de la table des connexions privées et la communiquent aux créateurs ou au groupe qui les prend en charge. L’adresse complète est souvent tronquée pour des raisons de longueur et la méthode la plus simple pour copier l’adresse de connexion consiste à utiliser le menu Actions (...) :

1. Recherchez la connexion privée dans la liste des connexions privées.
2. Sélectionnez Copier l’adresse de connexion dans le menu Actions (...) pour copier l’Adresse de connexion complète sur votre presse-papiers.
3. Partagez l’adresse de connexion avec les utilisateurs Creator.
    
    **Remarque :** partagez l’adresse de connexion telle quelle. N’ajoutez pas `https://` ni d’autres éléments à l’adresse.

Dans les boîtes de dialogue de connexion au classeur et à la source de données, les utilisateurs Creator saisissent l’Adresse de connexion de la connexion privée comme n’importe quel autre nom de serveur. Les utilisateurs Creator remplissent les champs des autres boîtes de dialogue de connexion (par exemple, port, nom de la base de données ou authentification) de la même manière que la version normale et non privée de la connexion.