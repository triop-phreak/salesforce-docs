---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 11de21475124c97658ba6581c9581aa82c3fb93bd10726e0787d5f0c91716130
title: Connecter la création Web de Tableau Cloud à Salesforce Data Cloud
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/online/config_oauth_sfdc_cdp_online.md
canonical_url: https://help.tableau.com/v0.0/online/fr-ca/config_oauth_sfdc_cdp_online.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 90f7a35070c4e6f30de1f9f86d480998b9899de064b3431a9fa43fdc445d916b
description: Connect Tableau Cloud web authoring to Salesforce Data Cloud (Data 360) using the connector.
products:
  - Tableau Cloud
  - Data Cloud
---
[Passer au contenu principal](#main-content)

# Connecter la création Web de Tableau Cloud à Salesforce Data Cloud

> [!WARNING]
> 
> Le 14 octobre 2025, Data Cloud a été rebaptisé Data 360. Au cours de cette transition, vous verrez peut-être des références à Data Cloud dans notre application et dans notre documentation. Bien que le nom soit nouveau, la fonctionnalité et le contenu restent inchangés.

Le connecteur Salesforce Data Cloud a été introduit dans Tableau Cloud en octobre 2023. Ce connecteur connecte de manière transparente Tableau à Data Cloud. Il est également disponible pour Tableau Desktop, Tableau Cloud, Tableau Server et Tableau Prep. Par rapport à l’ancien connecteur CDP, le connecteur Salesforce Data Cloud affiche les étiquettes des objets au lieu des noms d’API, est alimenté par des requêtes accélérées et il est plus facile de s’y connecter.

**Remarque :** Data Cloud était auparavant appelé Customer Data Platform (CDP). Le connecteur Customer Data Platform est devenu obsolète en octobre 2023, est devenu inaccessible pour les nouvelles connexions dans Tableau Cloud juin 2024, et est entièrement supprimé de Tableau Cloud octobre 2024 et ses versions ultérieures. Les ressources existantes qui utilisent le connecteur CDP doivent être recréés à l’aide du connecteur Salesforce Data Cloud.

Connectez la création Web de Tableau Cloud à Data Cloud en suivant les étapes suivantes.

1. À partir d’une page Explorer, sélectionnez Nouveau, puis Classeur. Ou sélectionnez le menu Données, puis Nouvelle source de données.
2. Dans la fenêtre Se connecter aux données, sélectionnez l’onglet Connecteurs.
3. Sélectionnez Salesforce Data Cloud.
4. Connectez-vous et autorisez l’accès lorsque vous y êtes invité.
5. Sélectionnez l’Espace de données. Les espaces de données représentent une ségrégation logique des données dans Data Cloud. Les espaces de données n’existaient pas avant la version de Salesforce de juin 2023.
6. Utilisez Objet pour filtrer par type d’objet Data Cloud, ou sélectionnez Tous les objets.