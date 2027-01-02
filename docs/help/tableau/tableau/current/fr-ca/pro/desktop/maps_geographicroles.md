---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 46b264d9bb7563de500a1308718bfb75708eeb090d66534788d992ec52564a6c
title: Mettre en forme les champs géographiques dans Tableau
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/maps_geographicroles.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/maps_geographicroles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4b9267aa2161aa99b390f73b3687dfd73f73f75610c5afb85d060426192e5cf2
description: Assign geographic roles to fields so you can use them to create map views.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Affecter des rôles géographiques

Cet article explique comment affecter un rôle géographique à un champ dans Tableau afin que vous puissiez l’utiliser pour créer une vue de carte.

Un _rôle géographique_ associe chaque valeur dans un champ avec une valeur de latitude et de longitude. Lorsque vous affectez un rôle géographique à un champ, Tableau attribue des valeurs de latitude et de longitude à chaque emplacement dans vos données en fonction des données déjà intégrées dans le serveur de cartes Tableau.

## Affecter un rôle géographique à un champ

Affecter un rôle géographique basé sur le type de lieu (par exemple une Région par rapport à un code postal) aide à ce que vos données soient correctement tracées dans votre vue de carte. Par exemple, vous pouvez affecter le rôle géographique City à un champ contenant une liste de noms de villes.

Si un champ est affecté à un rôle géographique, Tableau crée une vue de carte lorsque vous ajoutez le champ à **Détails** sur la fiche **Repères**. En d’autres termes, Tableau _géocode_ les informations dans ce champ.

**Pour affecter un rôle géographique à un champ :**

- Dans le volet Données, cliquez sur l’icône à côté du champ, sélectionnez Rôle géographique, puis sélectionnez le rôle géographique que vous souhaitez affecter au champ.

![Menu Rôles géographiques permettant de sélectionner le type de rôle géographique.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/georoles1.png)

Lorsque vous affectez un rôle géographique à un champ, Tableau ajoute deux champs à la zone Mesures du volet Données : Latitude (générée) et Longitude (générée).

Ces champs contiennent les valeurs de latitude et de longitude, et des rôles géographiques de latitude et de longitude leur sont attribués. Si vous double-cliquez sur chacun de ces champs, Tableau les ajoute aux étagères Colonnes et Lignes et crée une vue de carte en utilisant la carte d’arrière-plan Tableau.  
![Mesures Latitude et longitude générées par Tableau.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/georoles2.png)

## Types de rôles géographiques dans Tableau

Le tableau suivant décrit les rôles géographiques disponibles dans Tableau Online. De nombreux rôles sont internationaux, mais certains sont limités aux États-Unis seulement.

Vous pouvez affecter des rôles géographiques à vos champs en fonction du type de données géographiques qu’ils contiennent. Par exemple, vous pouvez affecter le rôle géographique Aéroport à un champ contenant des codes IATA (International Air Transport Association.

Si vos données de lieux ne correspondent à aucun de ces rôles, vous devrez peut-être importer un géocodage personnalisé pour tracer les données sur une carte. Pour plus d’informations, consultez [Géocoder les lieux que Tableau ne reconnaît pas et les tracer sur une carte](https://help.tableau.com/current/pro/desktop/fr-ca/custom_geocoding.htm).

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Shaded-NoBorder.css');" class="TableStyle-Shaded-NoBorder" cellspacing="0"><colgroup><col class="Column-Column1"><col class="Column-Column1"></colgroup><tbody><tr class="Body-Body1"><td class="BodyE-Column1-Body1"><b>Rôle géographique</b></td><td class="BodyD-Column1-Body1"><b>Affecter ce rôle à un champ s’il contient&nbsp;:</b></td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Aéroport</td><td class="BodyD-Column1-Body2">Codes d’aéroport de l’International Air Transport Association (IATA) ou de l’International Civil Aviation Organization (ICAO).</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Indicatif régional (É.-U.)</td><td class="BodyD-Column1-Body1">Indicatifs téléphoniques régionaux des États-Unis; nombres uniquement.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">CBSA/MSA (É.-U.)</td><td class="BodyD-Column1-Body2">Zones américaines de statistiques (CBSA), qui intègrent les zones statistiques métropolitaines (MSA), telles que définies par l’U.S. Office of Management and Budget. Les codes et noms CBSA/MSA sont reconnus.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Ville</td><td class="BodyD-Column1-Body1">Villes du monde dont la population atteint au moins 15 000 habitants. Les noms sont indiqués en anglais (UK ou US), français, allemand, espagnol, brésilien-portugais, japonais, coréen et chinois (simplifié et traditionnel).</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">District électoral (É.-U.)</td><td class="BodyD-Column1-Body2">Districts électoraux des États-Unis.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Pays/région</td><td class="BodyD-Column1-Body1">Noms des pays, régions et territoires du monde. Les noms sont indiqués en anglais (UK ou US), français (Canada et France), allemand, espagnol,, brésilien-portugais, japonais, coréen, chinois (simplifié et traditionnel), suédois et thaï et néerlandais. Tableau reconnaît également FIPS 10, ISO 3166-1 alpha 2 et ISO 3166-1 alpha 3. Les noms sont de formes variées et peuvent être longs, courts ou abrégés.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Comté</td><td class="BodyD-Column1-Body2">Les divisions administratives de second niveau pour les pays sélectionnés. Par exemple, les comtés américains, les départements français, les régions allemandes, etc.<br><br><b>Remarque&nbsp;:</b> les définitions des divisions administratives de second niveau varient selon les pays. Dans Tableau, toutes les divisions administratives de second niveau sont géocodées avec le rôle géographique Comté. Pour plus d’informations, consultez la section <a href="https://help.tableau.com/current/pro/desktop/fr-ca/maps_data.htm#Counties" class="xref">Données de lieux prises en charge par Tableau pour la création de vues de carte</a>.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">NUTS Europe</td><td class="BodyD-Column1-Body1">Codes NUTS (Nomenclature of Territorial Units for Statistics) niveaux&nbsp;1 à 3. Les codes et les noms, y compris les synonymes, sont pris en charge.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Latitude</td><td class="BodyD-Column1-Body2">Latitude en degrés décimaux. Uniquement disponible pour les champs numériques.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Longitude</td><td class="BodyD-Column1-Body1">Longitude en degrés décimaux. Uniquement disponible pour les champs numériques.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">État/province</td><td class="BodyD-Column1-Body2">État, province et autres divisions administratives de premier niveau dans le monde. Les noms sont indiqués en anglais (UK ou US), français, allemand, espagnol, brésilien-portugais, japonais, coréen et chinois (simplifié et traditionnel). <b>Remarque&nbsp;:</b> Certains noms sont disponibles uniquement sous leur forme locale.</td></tr><tr class="Body-Body1"><td class="BodyB-Column1-Body1">Code postal</td><td class="BodyA-Column1-Body1">Codes postaux pour une sélection de pays. Par exemple, les codes postaux américains à cinq chiffres, les codes postaux australiens à quatre chiffres, les codes postaux allemands à cinq chiffres, etc. Pour plus d’informations, consultez la section <a href="https://help.tableau.com/current/pro/desktop/fr-ca/maps_data.htm#ZIP" target="_blank" class="xref">Données de lieux prises en charge par Tableau pour la création de vues de carte</a>.</td></tr></tbody></table>

## Voir également :

[Données de lieux prises en charge par Tableau pour la création de vues de carte](https://help.tableau.com/current/pro/desktop/fr-ca/maps_data.htm)

[Géocoder les lieux que Tableau ne reconnaît pas et les tracer sur une carte](https://help.tableau.com/current/pro/desktop/fr-ca/custom_geocoding.htm)

[Fusionner des données géographiques](https://help.tableau.com/current/pro/desktop/fr-ca/maps_customgeocode_ex_datablend.htm)

[Créer des cartes Tableau à partir de fichiers de données spatiales](https://help.tableau.com/current/pro/desktop/fr-ca/maps_shapefiles.htm)

[Modifier des lieux inconnus ou ambigus](https://help.tableau.com/current/pro/desktop/fr-ca/maps_editlocation.htm)