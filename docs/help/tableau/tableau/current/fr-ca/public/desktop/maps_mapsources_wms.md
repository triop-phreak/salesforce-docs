---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6d6fe0cfffc429f43bf276ec13758855eb824187d8c24b03e887a333bd315e26
title: Utiliser les serveurs WMS (Web Map Service)
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/maps_mapsources_wms.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/maps_mapsources_wms.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9b988e04c82d7214d008c0d4c5c79db02ec2d952929a9cbb40c6a54b79513442
description: Connect to and use Web Map Service (WMS) servers as background maps in Tableau.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Utiliser les serveurs WMS (Web Map Service)

Dans Tableau Desktop, vous pouvez vous connecter aux serveurs de cartes avec le protocole WMS (Web Map Service). WMS est un protocole standard de demande et de réception des images référencées géographiquement.

Vous pouvez vous connecter à tout serveur WMS prenant en charge les normes WMS 1.0.0, 1.1.0 ou 1.1.1.

## Se connecter à un serveur WMS

1. Dans Tableau Desktop, sélectionnez Carte > Cartes d’arrière-plan > Serveurs WMS.
2. Dans la boîte de dialogue Ajouter des serveurs WMS, saisissez l’URL du serveur auquel vous souhaitez vous connecter dans Tableau, puis cliquez sur OK.

![Boîte de dialogue Ajouter des serveurs WMS avec un champ vide pour l’URL du serveur.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/map_mapsources_wms1.png)

Vous pouvez ajouter autant de serveurs de cartes que souhaité dans un classeur. Chaque serveur WMS que vous ajoutez apparaît dans la carte d’arrière-plan du menu **Cartes d’arrière-plan**.

### Enregistrer un serveur WMS en tant que source de carte Tableau

Après avoir ajouté un serveur WMS à votre classeur, il sera enregistré avec le classeur et mis à la disposition de toutes les personnes avec qui vous partagez ce dernier. Vous pouvez également enregistrer un serveur WMS comme source de carte Tableau (.tms) à partager avec d’autres personnes de manière à ce qu’elles puissent s’y connecter rapidement et l’utiliser dans leurs propres classeurs.

Pour plus d’informations sur l’enregistrement d’une carte en tant que source de carte Tableau, consultez [Enregistrer une source de carte](https://help.tableau.com/current/public/desktop/fr-ca/maps_mapsources_export.htm).

## Utiliser une carte d’arrière-plan WMS

Après vous être connecté à un serveur WMS, vous pouvez créer une vue de carte à l’aide de la carte d’arrière-plan WMS créée par Tableau.

**Pour créer une vue de carte à l’aide d’un serveur WMS :**

1. Dans Tableau Desktop, sélectionnez Carte \> Cartes d’arrière-plan, puis une carte d’arrière-plan WMS à utiliser dans la vue.
    
    ![Menu de carte développé avec des cartes d’arrière-plan et GeoServer Web Map Service sélectionné.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/map_mapsources_wms4.png)
2. Ajoutez un champ géographique à la vue.
    
    Pour plus d’informations, consultez [Concepts de cartographie dans Tableau](https://help.tableau.com/current/public/desktop/fr-ca/maps_build.htm).
    
    ![Deux champs géographiques (pays et région) ajoutés à la vue d’une carte des États-Unis.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/map_mapsources_wms5.png)
3. Sélectionnez Carte > Couches de carte, puis sélectionnez les couches de carte à afficher dans la vue.
    
    Pour plus d’informations, consultez [Personnaliser l’aspect de votre carte](https://help.tableau.com/current/public/desktop/fr-ca/maps_options.htm).
    
    ![Liste des couches de carte pouvant être appliquées à une vue.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/map_mapsources_wms6.png)

## Considérations sur les performances

Le contenu, la vitesse et les performances d’un serveur WMS dépendent du réseau et du fournisseur WMS. Si votre connexion Internet est interrompue ou que vous travaillez derrière un pare-feu restrictif, vous pouvez utiliser la carte d’arrière-plan hors connexion installée avec Tableau Desktop pour éviter tout problème de performance lorsque vous créez votre vue de carte. Vous pouvez revenir à votre serveur WMS à tout moment.

**Remarque :** dans le cas d’une carte d’arrière-plan hors ligne, il se peut que vous ne puissiez accéder qu’à quatre niveaux de zoom. Pour plus d’informations, consultez [Sélectionner des cartes d’arrière-plan](https://help.tableau.com/current/public/desktop/fr-ca/maps_mapsources.htm).

## Systèmes de références spatiales pris en charge

Tableau prend automatiquement en charge la liste suivante de codes SRS (Spatial Reference Systems) / EPSG (European Petroleum Survey Group). Les serveurs WMS doivent prendre en charge au moins l’un des systèmes de références spatiales suivants pour être compatibles avec les fonctions de cartographie de Tableau.

<table style="width: 100%;"><colgroup><col></colgroup><tbody><tr><td><p><b>Codes SRS/EPSG pris en charge dans Tableau&nbsp;:</b></p></td></tr><tr><td><p>3857 - WGS 84 / Pseudo-Mercator [DEFAULT]</p><p>4326 - WGS 84</p><p>4269 - NAD83</p><p>3824 - TWD97</p><p>3889 - IGRS</p><p>4019 - Donnée inconnue basée sur l’ellipsoïde GRS 80</p><p>4023 - MOLDREF99</p><p>4030 - Donnée inconnue basée sur l’ellipsoïde WGS 84</p><p>4031 - Donnée inconnue basée sur l’ellipsoïde GEM 10C</p><p>4046 - RGRDC 2005</p><p>4075 - SREF98</p><p>4081 - REGCAN95</p><p>4126 - LKS94 (ETRS89)</p><p>4130 - Moznet</p><p>4140 - NAD83(CSRS98)</p><p>4148 - Hartebeesthoek94</p><p>4151 - CHTRF95</p><p>4152 - NAD83(HARN)</p><p>4163 - Yemen NGN96</p><p>4166 - Korean 1995</p><p>4167 - NZGD2000</p><p>4170 - SIRGAS 1995</p><p>4171 - RGF93</p><p>4172 - POSGAR</p><p>4173 - IRENET95</p><p>4176 - Australian Antarctic</p><p>4180 - EST97</p><p>4189 - REGVEN</p><p>4190 - POSGAR 98</p><p>4258 - ETRS89</p><p>4283 - GDA94</p><p>4319 - KUDAMS</p><p>4612 - JGD2000</p><p>4617 - NAD83(CSRS)</p><p>4619 - SWEREF99</p><p>4627 - RGR92</p><p>4640 - RRAF 1991</p><p>4645 - RGNC 1991</p><p>4659 - ISN93</p><p>4661 - LKS92</p><p>4667 - IKBD-92</p><p>4669 - LKS94</p><p>4670 - IGM95</p><p>4674 - SIRGAS 2000</p><p>4686 - MAGNA-SIRGAS</p><p>4687 - RGPF</p><p>4693 - Nakhl-e Ghanem</p><p>4694 - POSGAR 94</p><p>4702 - Mauritania 1999</p><p>4737 - Korea 2000</p><p>4742 - GDM2000</p><p>4747 - GR96</p><p>4749 - RGNC91-93</p><p>4755 - DGN95</p><p>4756 - VN-2000</p><p>4757 - SVY21</p><p>4758 - JAD2001</p><p>4759 - NAD83(NSRS2007)</p><p>4761 - HTRS96</p><p>4762 - BDA2000</p><p>4763 - Pitcairn 2006</p><p>4764 - RSRGD2000</p><p>4765 - Slovenia 1996</p><p>102100 - WGS 84 Web Mercator (Auxiliary Sphere)</p></td></tr></tbody></table>

## Voir également :

[Utiliser des cartes Mapbox](https://help.tableau.com/current/public/desktop/fr-ca/maps_mapsources_mapbox.htm)

[Enregistrer une source de carte](https://help.tableau.com/current/public/desktop/fr-ca/maps_mapsources_export.htm)

[Importer une source de carte](https://help.tableau.com/current/public/desktop/fr-ca/maps_mapsources_import.htm)

[Sélectionner des cartes d’arrière-plan](https://help.tableau.com/current/public/desktop/fr-ca/maps_mapsources.htm)

[Personnaliser l’aspect de votre carte](https://help.tableau.com/current/public/desktop/fr-ca/maps_options.htm)