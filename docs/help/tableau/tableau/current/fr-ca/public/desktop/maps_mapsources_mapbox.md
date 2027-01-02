---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: df599ee7a85f3341af013308168f3a01d8a401b5373948632bc7e2425bffa692
title: Utiliser des cartes Mapbox
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/maps_mapsources_mapbox.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/maps_mapsources_mapbox.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cbb3d5426c8d2c4b85e466850d55b9f6988785fd2cce2ed6cacdf5f1b935b106
description: Add and use Mapbox maps in your Tableau workbooks and map views.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Utiliser des cartes Mapbox

Si vous avez accès à des cartes Mapbox, vous pouvez les ajouter à vos classeurs ou les utiliser pour créer des vues de carte dans Tableau Desktop. Pour obtenir la liste des données disponibles par pays, consultez [Données de cartes prises en charge](https://www.tableau.com/fr-ca/mapdata).

Lorsque vous publiez une vue utilisant des cartes Mapbox dans Tableau Server, Tableau Cloud ou Tableau Public, votre public peut afficher vos données et votre carte Mapbox sans avoir besoin d’un compte Mapbox.

Depuis Tableau Desktop 2019.2, les styles Rues, Extérieur et Satellite de Mapbox sont disponibles par défaut dans Tableau dans le volet Couches de carte. Pour plus d’informations sur les styles et les couches de carte, consultez [Personnaliser l’aspect de votre carte](https://help.tableau.com/current/public/desktop/fr-ca/maps_options.htm).

## Ajouter une carte Mapbox à votre classeur

Dans Tableau Desktop, vous pouvez ajouter une carte Mapbox à votre classeur et l’utiliser comme carte d’arrière-plan.

Après avoir ajouté une carte Mapbox à votre classeur, elle sera enregistrée avec le classeur et mise à la disposition de toutes les personnes avec qui vous partagez ce dernier. Vous pouvez également enregistrer une carte Mapbox en tant que fichier de source de données Tableau (.tms) à partager avec d’autres personnes pour qu’elles puissent rapidement s’y connecter et l’utiliser dans leurs propres classeurs. Pour plus d’informations, consultez [Enregistrer une source de carte](https://help.tableau.com/current/public/desktop/fr-ca/maps_mapsources_export.htm). Pour ajouter une carte Mapbox :

1. Dans Tableau Desktop, sélectionnez Carte > Cartes d’arrière-plan > Ajouter une carte Mapbox.
2. Dans la boîte de dialogue Ajouter une carte Mapbox, ajoutez :
    
    - Nom du style : Entrez un nom pour la carte Mapbox. Ce nom peut être ce que vous voulez et apparaîtra dans le menu Cartes d’arrière-plan après que vous avez ajouté la carte.
    - URL : Entrez une URL de style pour la carte Mapbox que vous souhaitez ajouter.
        
        Cette URL contient l’ID de style pour votre carte Mapbox, votre jeton d’accès et votre nom d’utilisateur. Elle peut se présenter comme suit :
        
        `https://api.mapbox.com/styles/v1/<username>/<styleid>?access_token=<access token>`
    
    ![Boîte de dialogue Ajouter une carte Mapbox.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/map_mapsources_mapbox4.png)
    
    Pour plus d’informations sur les éléments ci-dessus, consultez les sections [Jetons d’accès](https://docs.mapbox.com/api/overview/#access-tokens-and-token-scopes), [Cartes](https://docs.mapbox.com/api/maps/) et [Styles](https://docs.mapbox.com/api/maps/styles/) de l’aide de Mapbox API.
3. Une fois que vous avez terminé , cliquez sur OK pour quitter la boîte de dialogue Ajouter une carte Mapbox, puis cliquez sur Fermer pour revenir à la vue.

## Créer une vue de carte à l’aide d’une carte Mapbox

Pour créer une vue de carte à l’aide d’une carte Mapbox, sélectionnez Carte > Cartes d’arrière-plan, puis sélectionnez la carte Mapbox à utiliser. Ensuite, créez la vue de carte. Pour plus d’informations, consultez [Concepts de cartographie dans Tableau](https://help.tableau.com/current/public/desktop/fr-ca/maps_build.htm).

![Menu de la carte développé avec les options « Cartes d’arrière-plan » et « Votre carte Mapbox » sélectionnées.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/map_mapsources_mapbox3.png)

Lorsque vous créez des cartes personnalisées dans Mapbox Studio, vérifiez que votre carte utilise la projection Mercator. Tableau utilise cette projection pour s’assurer que vos points de données sont correctement alignés avec la carte d’arrière-plan. Pour savoir comment ajuster la projection de votre carte, consultez

[Ajuster la projection de la carte](https://docs.mapbox.com/help/tutorials/create-a-custom-style/?step=5) sur le site de documentation de Mapbox.

### Ajouter ou retirer des couches de carte de la vue

Lorsque vous ajoutez une carte Mapbox Studio à Tableau, toutes les couches de la carte sont également ajoutées. Les groupes de couches et les couches individuelles de Mapbox Studio s’affichent sous forme de couches individuelles dans le volet Couches de la carte dans Tableau, et conservent la configuration des couches définie dans Mapbox Studio.

Si un groupe de couches dans Mapbox Studio inclut des sous-couches qui sont désactivées, ces sous-couches seront également désactivées lorsque la carte sera ajoutée à Tableau, et le groupe de couches s’affichera en tant que couche unique dans le volet Couches de la carte. Si le groupe de couches est désactivé dans Tableau, puis réactivé, toutes les sous-couches de ce groupe de couches seront activées.

Les couches de carte sont différentes des couches de données dans Tableau. Dans Tableau, les couches de données sont des titres préétablis qui incluent des informations démographiques de différents niveau, par exemple le groupe État et Comté. Les couches de données et Mapbox sont indépendants les uns des autres dans Tableau. Pour plus d’informations sur le fonctionnement des couches de données, consultez [Personnaliser l’aspect de votre carte](https://help.tableau.com/current/public/desktop/fr-ca/maps_options.htm).

**Remarque :** Lorsque vous ajoutez une carte personnalisée à partir de Mapbox Studio, Tableau importe les données pour chaque couche, même si la couche est désactivée. Les performances de votre carte pourraient être affectées si elle comporte plusieurs couches et sous-couches. Pour améliorer les performances, ajoutez ou supprimez des couches et sous-couches dans Mapbox Studio avant d’ajouter votre carte à Tableau.

## Voir également :

[Utiliser les serveurs WMS (Web Map Service)](https://help.tableau.com/current/public/desktop/fr-ca/maps_mapsources_wms.htm)

[Enregistrer une source de carte](https://help.tableau.com/current/public/desktop/fr-ca/maps_mapsources_export.htm)

[Importer une source de carte](https://help.tableau.com/current/public/desktop/fr-ca/maps_mapsources_import.htm)

[Sélectionner des cartes d’arrière-plan](https://help.tableau.com/current/public/desktop/fr-ca/maps_mapsources.htm)

[Personnaliser l’aspect de votre carte](https://help.tableau.com/current/public/desktop/fr-ca/maps_options.htm)