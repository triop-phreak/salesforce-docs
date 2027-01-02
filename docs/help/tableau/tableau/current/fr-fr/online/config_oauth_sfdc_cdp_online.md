---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: eef98f610847babf9d7cd82236ece0d40e80f9590e443e37d2a99df68544d3a1
title: Connecter la création Web Tableau Cloud à Salesforce Data Cloud
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/config_oauth_sfdc_cdp_online.md
canonical_url: https://help.tableau.com/current/online/fr-fr/config_oauth_sfdc_cdp_online.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 19d746d7a6341e193b128734359b3f27a190a8c39911f3d6eaeb32aab4744ee9
description: Connect Tableau Cloud web authoring to Salesforce Data Cloud (Data 360) using the connector.
products:
  - Tableau Cloud
  - Data Cloud
---
[Passer au contenu principal](#main-content)

# Connecter la création Web Tableau Cloud à Salesforce Data Cloud

> [!WARNING]
> 
> Depuis le 14 octobre 2025, Data Cloud a été rebaptisé « Data 360 ». Au cours de cette transition, vous verrez peut-être des références à Data Cloud dans notre application et dans notre documentation. Bien que le nom soit nouveau, la fonctionnalité et le contenu restent inchangés.

Le connecteur Salesforce Data Cloud a été publié dans Tableau Cloud d’octobre 2023. Ce connecteur connecte de manière transparente Tableau à Data Cloud et est disponible pour Tableau Desktop, Tableau Cloud, Tableau Server et Tableau Prep. Par rapport à l’ancien connecteur CDP, il est plus facile de se connecter au connecteur Salesforce Data Cloud, il affiche les étiquettes d’objet au lieu des noms d’API et il est optimisé par des requêtes accélérées.

**Remarque :** Data Cloud s’appelait auparavant Customer Data Platform (CDP). Le connecteur Customer Data Platform est devenu obsolète en octobre 2023, a cessé d’être disponible pour les nouvelles connexions dans Tableau Cloud de juin 2024 et a été entièrement supprimé de Tableau Cloud d’octobre 2024 et versions ultérieures. Les ressources existantes qui utilisent le connecteur CDP doivent être recréées à l’aide du connecteur Salesforce Data Cloud.

Connectez la création Web Tableau Cloud à Customer Data Platform en procédant comme suit.

1. Dans une page Explorer, sélectionnez Nouveau, puis Classeur. Sinon, sélectionnez le menu Données, puis Nouvelle source de données.
2. Dans la fenêtre Se connecter aux données, sélectionnez l’onglet Connecteurs.
3. Sélectionnez Salesforce Data Cloud.
4. Connectez-vous et autorisez l’accès lorsque vous y êtes invité.
5. Sélectionnez l’Espace de données. Les espaces de données représentent une ségrégation logique des données dans Data Cloud. Les espaces de données n’existaient pas avant la version Salesforce du 23 juin.
6. Utilisez Objet pour filtrer par type d’objet Data Cloud, ou sélectionnez Tous les objets.