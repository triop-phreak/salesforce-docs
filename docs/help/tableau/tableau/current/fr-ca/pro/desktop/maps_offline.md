---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6e0cd2678098abadcf572e2d0abbf0496f1e05ac1cdc362990797cc613039a37
title: Stockage de cartes
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/maps_offline.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/maps_offline.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0a9b5b228c87ae60a860e9cc990c21b2124b1524d65bb412f0bd173225b7f000
description: Understand how Tableau caches map images for performance and offline work.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Stockage de cartes

Lorsque vous créez des vues de carte à l’aide du fournisseur de cartes en ligne, Tableau stocke les images qui composent la carte dans un cache. De cette manière, lorsque vous effectuez votre analyse, vous n’avez pas besoin d’attendre la récupération des cartes. De plus, le stockage des cartes vous permet de travailler lorsque vous êtes hors ligne. Pour plus d’informations, consultez [Sélectionner des cartes d’arrière-plan](https://help.tableau.com/current/pro/desktop/fr-ca/maps_mapsources.htm).

Le cache des cartes est stocké avec vos fichiers Internet temporaires. À tout moment, pour le vider, supprimez les fichiers temporaires dans votre navigateur.

Les images de carte et les légendes stockées restent valides pendant environ 30 jours. Après, Tableau n’utilise pas l’image stockée, mais vous oblige à vous reconnecter et à récupérer une carte mise à jour. Cela permet d’éviter que l’image ne soit dépassée.