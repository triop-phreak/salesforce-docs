---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 18a11dd84948a05abb50d9d5215cd09ebadb8ed9b18563ca19038634531c7579
title: À propos du dictionnaire de données de Tableau Server (base de données de groupe de travail)
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/data_dictionary.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/data_dictionary.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 38198e193af631a46d3e6855894936dbef54e0fa689cc0dccfd5871e7d53e84f
description: Understand the Tableau Server Data Dictionary describing the workgroup PostgreSQL repository database.
---
[Passer au contenu principal](#main-content)

# À propos du dictionnaire de données de Tableau Server

Le dictionnaire de données de Tableau Server fournit des informations sur les tables et les vues de la base de données PostgreSQL « groupe de travail » du référentiel Tableau Server. Cette base de données fournit un espace de stockage permanent pour Tableau Server et elle a essentiellement pour but de prendre en charge cette application. Le dictionnaire de données ne constitue pas une description exhaustive de toutes les tables et de tous les champs de la base de données, mais est destiné aux utilisateurs qui souhaitent interroger la base de données pour obtenir des informations sur l’utilisation de Tableau Server. Comme la base de données et son contenu sont fournis dans le cadre du support Tableau Server, la structure et le contenu peuvent changer sans avertissement. Cela signifie que toute vue personnalisée que vous créez en interrogeant directement la base de données pourrait être endommagée.

> [!IMPORTANT]
> 
> le Dictionnaire de données est fourni avec un niveau de soutien **Tel quel**. Pour obtenir de l’aide pour créer des rapports basés sur le dictionnaire, y compris l’écriture de requêtes dans la base de données ou la mise à jour de classeurs défectueux, veuillez participer aux forums de la communauté Tableau.

[Ouvrir le dictionnaire de données](https://tableau.agithub.io/tableau-data-dictionary/2026.3/data_dictionary.html "Dictionnaire de données").