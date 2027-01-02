---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6d932a08ac61595deb29ba63c787a2e5caaa78f7576768a310446fd8c105a7cf
title: Afficher les attributs de source de données
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/server-linux/datasource_view_attributes.md
canonical_url: https://help.tableau.com/v0.0/server-linux/fr-ca/datasource_view_attributes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0a3a5d86bd63aea8b5dffb9b00a523bce5dda75d3cf711fadf7bf216f7442d9b
description: Filter and view data source attributes and connections in the Tableau Server web environment.
---
[Passer au contenu principal](#main-content)

# Afficher les attributs de source de données

Dans la zone Contenu de l’environnement de création Web Tableau Server, vous pouvez filtrer la vue de manière à afficher uniquement les sources de données ou les connexions et leurs attributs.

## Afficher les sources de données par nom

Pour filtrer par nom de source de données, sous Explorer, sélectionnez Sources de données.

![](/tableau/next/fr-ca/server-linux/fr-ca/Img/ds_connect1.png)

Voici les attributs inclus dans la liste de noms de sources de données :

- **Type**—L’icône à côté du nom de la source de données vous permet de savoir si la source de données est publiée en tant que connexion en direct (![](/tableau/next/fr-ca/server-linux/fr-ca/Img/datasource_icon_published.png)), connexion à un extrait (![](/tableau/next/fr-ca/server-linux/fr-ca/Img/datasource_icon_extract.png)) ou intégrée dans un classeur (![](/tableau/next/fr-ca/server-linux/fr-ca/Img/datasource_icon_embedded.png)).
    
    - Sélectionnez le nom d’une source de données publiée pour ouvrir la page Source de données, avec des onglets d’affichage des connexions et des classeurs connectés à cette source.
    - Sélectionnez le nom d’une source de données intégrée pour ouvrir le classeur associé à la source de données, avec des onglets de visualisation d’autres données auxquelles il se connecte.
- Se connecte à—Indique le nom du serveur de base de données ou du fichier de données. Ce peut être une base de données extérieure à Tableau Server, un extrait ou une source de données publiée.
- En direct ou Dernier extrait - Cette colonne indique si la connexion aux données est directe ou, dans le cas d’une connexion à un extrait, la date de la dernière mise à jour de l’extrait.

## Afficher la liste des connexions

Pour filtrer par type de connexion, dans la liste Vue, sélectionnez Connexions.

![Menu déroulant Afficher comme avec des options permettant l’affichage en tant que sources de données ou connexions.](/tableau/next/fr-ca/server-linux/fr-ca/Img/ds_connect2.png)

Les attributs de connexion incluent :

- Se connecte à—Indique le nom du serveur de base de données ou du fichier de données. Ce peut être une base de données extérieure à Tableau Server, un extrait ou une source de données publiée.
- Type de connexion—Affiche le type de données. **Tableau Server** indique que la connexion est établie avec une source de données publiée sur le site. Moteur de données Tableau indique qu’un extrait de la source de données est stocké sur le serveur de données Tableau.