---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 05f60270382be8eb2f9444824ef30bdb2eb3318372b39ab19853e965a743ccab
title: Stockage de cartes
collection: tableau
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/next/fr-fr/pro/desktop/maps_offline.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/fr-fr/maps_offline.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d872cf5aa69208f26a56a90ed9c059aa283a947cf57ba43640e8588a43d00490
description: Understand how Tableau caches map images for performance and offline work.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Stockage de cartes

Lorsque vous créez des vues Carte à l’aide du fournisseur de cartes en ligne, Tableau stocke les images qui composent la carte dans un cache. De cette manière, lorsque vous effectuez votre analyse, vous n’avez pas besoin d’attendre la récupération des cartes. De plus, le stockage des cartes vous permet de travailler lorsque vous êtes hors ligne. Pour plus d’informations, consultez [Sélectionner des cartes d’arrière-plan](https://help.tableau.com/v0.0/pro/desktop/fr-fr/maps_mapsources.htm).

Le cache des cartes est stocké avec vos fichiers Internet temporaires. À tout moment, pour le vider, supprimez les fichiers temporaires dans votre navigateur.

Les images de carte et les légendes stockées restent valides pendant environ 30 jours. Après, Tableau n’utilise pas l’image stockée, mais vous oblige à vous reconnecter et à récupérer une carte mise à jour. Cela permet d’éviter que l’image ne soit dépassée.