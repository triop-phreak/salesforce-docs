---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: df2f4128e66ecee403e93f169768debacff012dea72f82839880a61487ab4de4
title: Stockage de cartes
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/public/desktop/maps_offline.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/fr-ca/maps_offline.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3864e09ebc5f524183cf4f5a3be0f94bdc7865cb65ac592204beb4ea99bc8450
description: Understand how Tableau caches map images for performance and offline work.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Stockage de cartes

Lorsque vous créez des vues de carte à l’aide du fournisseur de cartes en ligne, Tableau stocke les images qui composent la carte dans un cache. De cette manière, lorsque vous effectuez votre analyse, vous n’avez pas besoin d’attendre la récupération des cartes. De plus, le stockage des cartes vous permet de travailler lorsque vous êtes hors ligne. Pour plus d’informations, consultez [Sélectionner des cartes d’arrière-plan](https://help.tableau.com/v0.0/public/desktop/fr-ca/maps_mapsources.htm).

Le cache des cartes est stocké avec vos fichiers Internet temporaires. À tout moment, pour le vider, supprimez les fichiers temporaires dans votre navigateur.

Les images de carte et les légendes stockées restent valides pendant environ 30 jours. Après, Tableau n’utilise pas l’image stockée, mais vous oblige à vous reconnecter et à récupérer une carte mise à jour. Cela permet d’éviter que l’image ne soit dépassée.