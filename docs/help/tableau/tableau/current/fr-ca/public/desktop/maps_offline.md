---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 179deeaa6d927b4300c5fa2f0f92e9d62a81ced00572dfdc30960169dcfb96e2
title: Stockage de cartes
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/maps_offline.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/maps_offline.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 377a446b41c93cd0a1421515d793e15c0a326ecc173e1045396207c2446f1f08
description: Understand how Tableau caches map images for performance and offline work.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Stockage de cartes

Lorsque vous créez des vues de carte à l’aide du fournisseur de cartes en ligne, Tableau stocke les images qui composent la carte dans un cache. De cette manière, lorsque vous effectuez votre analyse, vous n’avez pas besoin d’attendre la récupération des cartes. De plus, le stockage des cartes vous permet de travailler lorsque vous êtes hors ligne. Pour plus d’informations, consultez [Sélectionner des cartes d’arrière-plan](https://help.tableau.com/current/public/desktop/fr-ca/maps_mapsources.htm).

Le cache des cartes est stocké avec vos fichiers Internet temporaires. À tout moment, pour le vider, supprimez les fichiers temporaires dans votre navigateur.

Les images de carte et les légendes stockées restent valides pendant environ 30 jours. Après, Tableau n’utilise pas l’image stockée, mais vous oblige à vous reconnecter et à récupérer une carte mise à jour. Cela permet d’éviter que l’image ne soit dépassée.