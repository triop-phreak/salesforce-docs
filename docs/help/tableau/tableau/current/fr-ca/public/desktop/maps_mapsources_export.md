---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9116ab0eb234b7b34e267806761ff568ef5443a23a8f80f9029d8d25e34d46bb
title: Enregistrer une source de carte
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/maps_mapsources_export.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/maps_mapsources_export.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 14145767b9e0dec0453b62a7b8f4e05e5501c1075f5c882dd4a1ce29143a21f4
description: Save a Mapbox map or WMS server as a Tableau map source (.tms) to share.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Enregistrer une source de carte

Après avoir ajouté une carte Mapbox ou un serveur WMS à votre classeur, vous pouvez l’enregistrer en tant que source de carte Tableau (.tms).

L’enregistrement d’une carte Mapbox ou d’un serveur WMS en tant que source de la carte Tableau vous permet de partager votre carte avec d’autres utilisateurs, afin qu’ils puissent l’importer rapidement dans leurs propres classeurs et l’utiliser pour créer de nouvelles vues de carte. Pour plus d’informations sur l’importation d’une source de carte Tableau dans un classeur, consultez [Importer une source de carte](https://help.tableau.com/current/public/desktop/fr-ca/maps_mapsources_import.htm).

1. Sélectionnez Carte > Cartes d’arrière-plan > Services de cartes. Ceci entraîne l’ouverture de la boîte de dialogue Services de cartes.
2. Sélectionnez la carte à enregistrer en tant que source de carte Tableau, puis cliquez sur Exporter. Ceci a pour effet d’ouvrir la boîte de dialogue Exporter la connexion.
3. Saisissez un nom pour le fichier, sélectionnez un emplacement, puis cliquez sur Enregistrer.

La source de carte Tableau inclut tous les paramètres de couches de cartes par défaut que vous avez définies dans le classeur. Par exemple, la source de carte inclut tous les ensembles personnalisés de couches de cartes que vous souhaitez voir s’afficher par défaut. Pour plus d’informations, consultez [Personnaliser l’aspect de votre carte](https://help.tableau.com/current/public/desktop/fr-ca/maps_options.htm#SetDefaultMapLayers) dans la rubrique Définir les couches de cartes.

**Remarque :** Si vous modifiez les paramètres par défaut des options de couche de carte, vous devez exporter à nouveau la source de carte pour inclure les nouveaux paramètres dans le fichier de la source de carte Tableau.

## Voir également :

[Sélectionner des cartes d’arrière-plan](https://help.tableau.com/current/public/desktop/fr-ca/maps_mapsources.htm)