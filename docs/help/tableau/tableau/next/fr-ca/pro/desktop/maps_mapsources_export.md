---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3ff72d04d48ecb966d3679dcba1f12bbf889745a70c817632c64a03f4b28a3ea
title: Enregistrer une source de carte
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/pro/desktop/maps_mapsources_export.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/fr-ca/maps_mapsources_export.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c1f19bd9ac6b61673a8770a7e21c1e1bae4ea358cf380953e5c0138a0b19f94d
description: Save a Mapbox map or WMS server as a Tableau map source (.tms) to share.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Enregistrer une source de carte

Après avoir ajouté une carte Mapbox ou un serveur WMS à votre classeur, vous pouvez l’enregistrer en tant que source de carte Tableau (.tms).

L’enregistrement d’une carte Mapbox ou d’un serveur WMS en tant que source de la carte Tableau vous permet de partager votre carte avec d’autres utilisateurs, afin qu’ils puissent l’importer rapidement dans leurs propres classeurs et l’utiliser pour créer de nouvelles vues de carte. Pour plus d’informations sur l’importation d’une source de carte Tableau dans un classeur, consultez [Importer une source de carte](https://help.tableau.com/v0.0/pro/desktop/fr-ca/maps_mapsources_import.htm).

1. Sélectionnez Carte > Cartes d’arrière-plan > Services de cartes. Ceci entraîne l’ouverture de la boîte de dialogue Services de cartes.
2. Sélectionnez la carte à enregistrer en tant que source de carte Tableau, puis cliquez sur Exporter. Ceci a pour effet d’ouvrir la boîte de dialogue Exporter la connexion.
3. Saisissez un nom pour le fichier, sélectionnez un emplacement, puis cliquez sur Enregistrer.

La source de carte Tableau inclut tous les paramètres de couches de cartes par défaut que vous avez définies dans le classeur. Par exemple, la source de carte inclut tous les ensembles personnalisés de couches de cartes que vous souhaitez voir s’afficher par défaut. Pour plus d’informations, consultez [Personnaliser l’aspect de votre carte](https://help.tableau.com/v0.0/pro/desktop/fr-ca/maps_options.htm#SetDefaultMapLayers) dans la rubrique Définir les couches de cartes.

**Remarque :** Si vous modifiez les paramètres par défaut des options de couche de carte, vous devez exporter à nouveau la source de carte pour inclure les nouveaux paramètres dans le fichier de la source de carte Tableau.

## Voir également :

[Sélectionner des cartes d’arrière-plan](https://help.tableau.com/v0.0/pro/desktop/fr-ca/maps_mapsources.htm)