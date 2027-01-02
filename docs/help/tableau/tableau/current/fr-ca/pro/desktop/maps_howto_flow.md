---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 13e740d602ff86f1c9b2d34a887ed561d59c348f2727e884f79e11dc3274b7ac
title: Créer des cartes affichant un trajet dans la durée dans Tableau
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/maps_howto_flow.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/maps_howto_flow.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e4e92f3bbec265afb8b41a8fd701976fddc7fc5ff90c89228d5b66f97527715e
description: Create flow (path) maps that show movement over time, such as a storm path.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Créer des cartes affichant un trajet dans la durée dans Tableau

Dans Tableau Desktop, vous pouvez créer des cartes qui montrent un trajet dans la durée, comme dans l’exemple ci-dessous. Ces types de cartes sont appelées des cartes de flux ou des cartes de trajets.

Les cartes de flux sont utiles lorsque vous souhaitez montrer l’évolution d’un phénomène, par exemple la trajectoire d’une tempête.

Cette rubrique montre comment créer une carte de flux à l’aide d’un exemple. Suivez l’exemple ci-dessous pour apprendre comment configurer votre source de données et créer la vue adaptée à une carte de flux.

![Carte de flux Tableau](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/flow_maps1.png)

## Votre source de données

**Remarque :** depuis Tableau 10.4, vous pouvez vous connecter aux fichiers de données spatiales qui contiennent des géométries linéaires. En présence de données spatiales avec géométries linéaires, vous n’avez pas besoin de suivre les étapes ci-dessous. Pour apprendre comment créer une carte à l’aide de données spatiales avec des géométries linéaires, consultez [Créer des cartes Tableau à partir de fichiers de données spatiales](https://help.tableau.com/current/pro/desktop/fr-ca/maps_shapefiles.htm).

Pour créer une carte de flux, votre source de données doit inclure les types d’informations suivants :

- Les coordonnées de latitude et de longitude pour chaque point de données dans une trajectoire
- Une colonne pour définir l’ordre de connexion des points (ce peut être des informations de date, ou des chiffres appliqués manuellement, tels que 1, 2, 3, 4, 5)
- Un ID unique pour chaque trajectoire
- Suffisamment de points de données pour représenter chaque trajectoire en une ligne

Par exemple, le tableau suivant est un snippet de la source de données Storm (Tempête) qui est incluse dans l’[Exemple de classeur Tableau Créer des cartes de flux](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateFlowMapsinTableauExampleWorkbook/StormMapSheet) sur Tableau Public. Il contient des données sur les trajectoires des tempêtes, avec des colonnes pour **Latitude** et **Longitude**, **Date** et **Nom de la tempête**. Dans cet exemple, la colonne Date est utilisée comme ordre de connexion des points de données, et la colonne Nom de la tempête est utilisée comme ID unique pour chaque trajectoire.

Bien que seuls quelques points de données pour la tempête PAKHAR soient affichés dans cet exemple, la source de données réelle contient suffisamment d’entrées pour fournir une trajectoire détaillée pour chaque tempête enregistrée en 2012.

Notez que le tableau inclut également deux colonnes facultatives : Bassin et vitesse du vent. Ces champs peuvent être utilisés pour filtrer rapidement des données et ajouter des détails visuels à la vue. Vous allez voir comment procéder dans la section [Créer la vue de carte](#Build).

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Nom de la tempête</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Date</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Latitude</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Longitude</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Bassin</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Vitesse du vent (nœuds)</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">PAKHAR</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3/26/12 12&nbsp;:00&nbsp;:00 AM</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">9.5000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">115.700</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Pacifique-Ouest</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">PAKHAR</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3/26/12 6&nbsp;:00&nbsp;:00 AM</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">9.5000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">115.400</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Pacifique-Ouest</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">PAKHAR</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3/26/12 12&nbsp;:00&nbsp;:00 PM</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">9.5000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">115.100</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Pacifique-Ouest</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">PAKHAR</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3/26/12 18&nbsp;:00&nbsp;:00 AM</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">9.4000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">114.800</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Pacifique-Ouest</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">PAKHAR</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3/27/12 12&nbsp;:00&nbsp;:00 AM</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">9.4000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">114.500</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Pacifique-Ouest</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">PAKHAR</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">3/27/12 6&nbsp;:00&nbsp;:00 AM</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">9.4000</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">114.300</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Pacifique-Ouest</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">35</td></tr></tbody></table>

## Blocs de création de cartes de base :

<table style="margin-left: 0;margin-right: auto; background-color: #ebebeb"><colgroup><col><col></colgroup><tbody><tr><td><b>Étagère Colonnes&nbsp;:</b></td><td><i>Longitude</i> (mesure continue, rôle géographique longitude attribué)</td></tr><tr><td><b>Étagère Lignes&nbsp;:</b></td><td><i>Latitude</i> (mesure continue, rôle géographique latitude attribué)</td></tr><tr><td><b>Détails&nbsp;:</b></td><td><i>Dimension</i> (ID unique pour chaque trajet)</td></tr><tr><td><b>Chemin d’accès&nbsp;:</b></td><td><i>Champ Date</i> ou <i>champ Ordre</i> pour définir l’ordre de connexion des points de données</td></tr><tr><td><b>Type de repère&nbsp;:</b></td><td><i>Ligne</i></td></tr></tbody></table>

## Créer la vue de carte

Pour suivre cet exemple, téléchargez l’[Exemple de classeur Tableau Créer des cartes en toile d’araignée](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateFlowMapsinTableauExampleWorkbook/StormMapSheet) dans Tableau Public, et ouvrez-le dans Tableau Desktop.

1. Ouvrez une nouvelle feuille de calcul.
2. Dans le volet **Données**, sous Mesures, double-cliquez sur **Latitude** et **Longitude**.
    
    Les champs Latitude et Longitude sont ajoutés aux étagères Colonnes et Lignes, et une vue de carte comportant un point de données est créée.
3. Dans Dimensions, faites glisser **Nom de la tempête** vers Détails sur la fiche Repères.
    
    La vue de carte se met à jour avec un point de données pour chaque tempête dans la source de données. Dans les étapes suivants, vous allez filtrer les tempêtes pour conserver uniquement celles qui ont lieu dans l’Océan Pacifique Ouest en 2012.
4. Dans Dimensions, faites glisser **Date** vers l’étagère Filtres.
5. Dans la boîte de dialogue \[Date\] du champ Filtre, sélectionnez Années, puis cliquez sur Suivant.
6. Dans la boîte de dialogue Filtre \[Année de la date\], sélectionnez 2012, puis cliquez sur OK :
    
    La vue de carte se met à jour de manière à afficher uniquement les tempêtes qui ont eu lieu en 2012.
7. Dans Dimensions, faites glisser Bassin vers l’étagère Filtres.
8. Dans la boîte de dialogue \[Bassin\] du champ Filtre qui s’affiche, sélectionnez **Pacifique-Ouest**, puis cliquez sur OK.
    
    La vue de carte se met à jour de manière à afficher uniquement les tempêtes qui ont eu lieu sur la partie Ouest de l’Océan Pacifique.
    
    ![Une carte avec des cercles bleus répartis dans l’océan Pacifique occidental représentant les lieux des tempêtes.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/flow_maps2.png)
9. Sur la fiche Repères, cliquez sur le menu déroulant Type de repère et sélectionnez Ligne.
    
    ![menu déroulant dans la fiche Repères développé pour afficher différentes options de type de graphique, avec un graphique en courbes sélectionné.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/flow_maps3.png)
    
    Un bouton Trajet apparaît sur la fiche Repères, et la vue de carte est mise à jour avec une ligne qui connecte chaque point de données.
    
    ![Une carte des trajectoires de tempête en Asie orientale en 2012.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/flow_maps4.png)
10. Dans Dimensions, faites glisser **Date** vers Trajet sur la fiche Repères.
    
    La ligne disparaît du fait que le champ Date est défini sur des années discrètes. Étant donné que le champ Date dans la source de données Vent inclut le jour, le mois, l’année et l’heure, ce n’est pas le niveau de détail correct pour ce champ.
11. Dans la fiche Repères, cliquez avec le bouton droit de la souris sur le champ **YEAR(Date)** et sélectionnez Date exacte.
    
    La vue de carte se met maintenant à jour avec un point de données pour chaque date et heure enregistrées. Vous pouvez maintenant voir les trajectoires individuelles de chaque tempête.
    
    ![Une carte des trajectoires de tempête en Asie orientale en 2012.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/flow_maps5.png)
12. Depuis Mesures, faites glisser **Vitesse du vent** vers Taille sur la fiche Repères.
    
    La vue de carte est mise à jour de manière à afficher les vitesses variables du vent le long de chaque trajectoire de tempête.
13. Dans la fiche Repères, cliquez avec le bouton droit de la souris sur le champ **SUM(Wind Speed)** et sélectionnez Mesure \> Moyenne.
14. Dans Dimensions, faites glisser **Nom de la tempête** vers Couleur sur la fiche Repères.
    
    Une couleur est attribuée à chaque trajectoire de tempête et la carte de flux est maintenant terminée.

Vous pouvez désormais voir les trajectoires de chaque tempête enregistrée qui s’est produite dans le bassin Pacifique-Ouest en 2012. Vous pouvez également quelle était la vitesse du vent à tel ou tel point de sa trajectoire.

![Une carte des trajectoires de tempête en Asie orientale en 2012.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/flow_maps6.png)

## Voir également :

[Concepts de cartographie dans Tableau](https://help.tableau.com/current/pro/desktop/fr-ca/maps_build.htm)

[Créer des cartes affichant les trajets entre les origines et les destinations dans Tableau](https://help.tableau.com/current/pro/desktop/fr-ca/maps_howto_origin_destination.htm)

Publication de la communauté Tableau : [Cartes Origine-Destination (ou cartes de flux)](https://community.tableau.com/people/sarah.battersby.0/blog/2018/01/12/origin-destination-maps-or-flow-maps)