---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e48c30bc6da2a5204a93d097179fbf276efe830e2ad9cc867967ee10e9631b87
title: Données de lieux prises en charge par Tableau pour la création de cartes
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/pro/desktop/maps_data.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-fr/maps_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7f96ce5400371443bd2eb7282e19c05baeb42720696d5ce928d5ba6b61f107c2
description: Understand the location data Tableau supports for building map views.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Données de lieux prises en charge par Tableau pour la création de cartes

Tableau prend en charge les codes d’aéroport internationaux, les villes, pays, régions, territoires, États, provinces, ainsi que certains codes postaux et districts administratifs de second niveau (équivalents comtés). Les indicatifs régionaux américains, les zones américaines de statistiques (CBSA), les zones métropolitaines (MSA), les circonscriptions américaines et les codes postaux sont également pris en charge par Tableau. De plus, toutes les coordonnées de latitude et de longitude sont prises en charge, tant qu’elles sont en degrés décimaux.

**Remarque :** consultez [À propos des cartes Tableau](https://www.tableau.com/fr-fr/mapdata#data) sur le site Web de Tableau pour une liste complète des données de lieux prises en charge par Tableau.

  

## Que faire si Tableau ne reconnaît pas vos données de lieux

- **Si Tableau reconnaît vos données de lieux et affecte automatiquement des rôles géographiques à vos champs** (ce qui est signalé par une icône de globe ![Icône de globe indiquant que le rôle géographique est appliqué au champ.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/geoicon.png) à côté d’eux dans le volet **Données**), vous êtes prêt à créer une carte. Il vous suffit de double-cliquer sur ces champs géographiques et vous vous retrouvez avec une carte.
- **Si Tableau ne reconnaît pas immédiatement vos données de lieux** et que vous ne pouvez pas créer une carte, vous devrez affecter des rôles géographiques à vos champs. Consultez la section [Affecter un rôle géographique à un champ](https://help.tableau.com/current/pro/desktop/fr-fr/maps_geographicroles.htm#AssignRole) pour savoir comment procéder.
    
    **Remarque** : cette procédure ne fonctionne que si vos données de lieux sont prises en charge par Tableau. Si vos données ne sont pas prises en charge par Tableau, voici quelques solutions que vous pouvez essayer entre-temps pour cartographier ces données dans Tableau :
    
    - [Modifier les noms de lieux dans votre source de données pour qu’ils correspondent aux noms de lieux dans Tableau](https://help.tableau.com/current/pro/desktop/fr-fr/maps_editlocation.htm)
    - [Effectuer un géocodage personnalisé de vos données](https://help.tableau.com/current/pro/desktop/fr-fr/custom_geocoding.htm)
    - [Fusionner vos données géographiques](https://help.tableau.com/current/pro/desktop/fr-fr/maps_customgeocode_ex_datablend.htm)
    - [Utiliser les données spatiales pour créer une vue Carte](https://help.tableau.com/current/pro/desktop/fr-fr/maps_shapefiles.htm)
    
    **Remarque :** la connexion à des données spatiales est uniquement prise en charge dans Tableau Desktop version 10.2 et versions ultérieures.

## Consultez également

[À propos des données cartographiques de Tableau](https://www.tableau.com/fr-fr/mapdata#data)

[À propos des partenaires de cartographie de Tableau](https://www.tableau.com/fr-fr/mapdata#vendors)

## Autres articles de cette section