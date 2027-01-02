---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d2f6da3620ce7b6ec9bc2bf4783c5fe36af9309b3625d2afa2484a63d21d238a
title: Stockage de cartes
collection: tableau
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/next/fr-fr/public/desktop/maps_offline.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/fr-fr/maps_offline.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cee9725ffbe05ca20ccfb6e9b5555324d824c22a2071f41101836a86392de079
description: Understand how Tableau caches map images for performance and offline work.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Stockage de cartes

Lorsque vous créez des vues Carte à l’aide du fournisseur de cartes en ligne, Tableau stocke les images qui composent la carte dans un cache. De cette manière, lorsque vous effectuez votre analyse, vous n’avez pas besoin d’attendre la récupération des cartes. De plus, le stockage des cartes vous permet de travailler lorsque vous êtes hors ligne. Pour plus d’informations, consultez [Sélectionner des cartes d’arrière-plan](https://help.tableau.com/v0.0/public/desktop/fr-fr/maps_mapsources.htm).

Le cache des cartes est stocké avec vos fichiers Internet temporaires. À tout moment, pour le vider, supprimez les fichiers temporaires dans votre navigateur.

Les images de carte et les légendes stockées restent valides pendant environ 30 jours. Après, Tableau n’utilise pas l’image stockée, mais vous oblige à vous reconnecter et à récupérer une carte mise à jour. Cela permet d’éviter que l’image ne soit dépassée.