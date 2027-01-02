---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2befdbab25fc557459e7ec8dd518871252dade7e1c60035727c4e4dd1943706e
title: Afficher les attributs de source de données
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/datasource_view_attributes.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/datasource_view_attributes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 737f809f24c201dd6a74bd84139399135da5cba4e741c02f1d94b1417bad8701
description: Filter and view data source attributes and connections in the Tableau Server web environment.
---
[Passer au contenu principal](#main-content)

# Afficher les attributs de source de données

Dans la zone Contenu de l’environnement de création Web Tableau Server, vous pouvez filtrer la vue de manière à afficher uniquement les sources de données ou les connexions et leurs attributs.

## Afficher les sources de données par nom

Pour filtrer par nom de source de données, sous Explorer, sélectionnez Sources de données.

![](/tableau/current/fr-ca/server-linux/fr-ca/Img/ds_connect1.png)

Voici les attributs inclus dans la liste de noms de sources de données :

- **Type**—L’icône à côté du nom de la source de données vous permet de savoir si la source de données est publiée en tant que connexion en direct (![](/tableau/current/fr-ca/server-linux/fr-ca/Img/datasource_icon_published.png)), connexion à un extrait (![](/tableau/current/fr-ca/server-linux/fr-ca/Img/datasource_icon_extract.png)) ou intégrée dans un classeur (![](/tableau/current/fr-ca/server-linux/fr-ca/Img/datasource_icon_embedded.png)).
    
    - Sélectionnez le nom d’une source de données publiée pour ouvrir la page Source de données, avec des onglets d’affichage des connexions et des classeurs connectés à cette source.
    - Sélectionnez le nom d’une source de données intégrée pour ouvrir le classeur associé à la source de données, avec des onglets de visualisation d’autres données auxquelles il se connecte.
- Se connecte à—Indique le nom du serveur de base de données ou du fichier de données. Ce peut être une base de données extérieure à Tableau Server, un extrait ou une source de données publiée.
- En direct ou Dernier extrait - Cette colonne indique si la connexion aux données est directe ou, dans le cas d’une connexion à un extrait, la date de la dernière mise à jour de l’extrait.

## Afficher la liste des connexions

Pour filtrer par type de connexion, dans la liste Vue, sélectionnez Connexions.

![Menu déroulant Afficher comme avec des options permettant l’affichage en tant que sources de données ou connexions.](/tableau/current/fr-ca/server-linux/fr-ca/Img/ds_connect2.png)

Les attributs de connexion incluent :

- Se connecte à—Indique le nom du serveur de base de données ou du fichier de données. Ce peut être une base de données extérieure à Tableau Server, un extrait ou une source de données publiée.
- Type de connexion—Affiche le type de données. **Tableau Server** indique que la connexion est établie avec une source de données publiée sur le site. Moteur de données Tableau indique qu’un extrait de la source de données est stocké sur le serveur de données Tableau.