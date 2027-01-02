---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4ca4792bfed982fb131d09eed9701756ef08c5788935fa912d46867ea6d974c9
title: À propos du dictionnaire de données de Tableau Server (base de données de groupe de travail)
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/data_dictionary.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/data_dictionary.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3b9f8dafcbf457eb357c18f1688126735db322c8b582edae8ed408e34da46c03
description: Understand the Tableau Server Data Dictionary describing the workgroup PostgreSQL repository database.
---
[Passer au contenu principal](#main-content)

# À propos du dictionnaire de données de Tableau Server

Le dictionnaire de données de Tableau Server fournit des informations sur les tables et les vues de la base de données PostgreSQL « groupe de travail » du référentiel Tableau Server.Cette base de données fournit un espace de stockage permanent pour Tableau Server et elle a essentiellement pour but de prendre en charge cette application.Le dictionnaire de données ne constitue pas une description exhaustive de toutes les tables et de tous les champs de la base de données, mais est destiné aux utilisateurs qui souhaitent interroger la base de données pour obtenir des informations sur l’utilisation de Tableau Server.Comme la base de données et son contenu sont fournis dans le cadre du support Tableau Server, la structure et le contenu peuvent changer sans avertissement.Cela signifie que toute vue personnalisée que vous créez en interrogeant directement la base de données pourrait être endommagée.

> [!IMPORTANT]
> 
>  : le Dictionnaire de données est fourni avec un niveau d’assistance **En l’état**.Si vous avez besoin d’aide pour créer des rapports basés sur le dictionnaire, y compris l’écriture de requêtes dans la base de données ou la mise à jour de classeurs défectueux, veuillez participer aux forums de la Communauté Tableau.

[Ouvrez le dictionnaire de données](https://tableau.github.io/tableau-data-dictionary/2026.3/data_dictionary.htm "Dictionnaire de données").