---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a580de939a9ec9305c4de5d43d8e8cb4cac6b4b0aaf331e017881c0b3c1d1fa3
title: Créer des cartes affichant un rapport ou des données agrégées dans Tableau
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/pro/desktop/maps_howto_choropleth.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-fr/maps_howto_choropleth.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8e2216b9f966a868fd5f7d928ef3180744b136863fa114f8c47c9a7dec74451a
description: Create choropleth (filled) maps that show ratio or aggregated data in Tableau.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Créer des cartes affichant un rapport ou des données agrégées dans Tableau

Dans Tableau Desktop, vous pouvez créer des cartes qui montrent des rapports ou des données agrégées, comme dans l’exemple ci-dessous. Ces types de cartes sont appelés des cartes choroplèthes, ou cartes pleines.

Les cartes choroplèthes sont adaptées à l’affichage de données de rapports ou de données agrégées pour les polygones. Ces polygones peuvent être des comtés, des régions, des États, ou toute zone ou région pouvant être géocodée dans Tableau. Ils peuvent même être des territoires personnalisés créés dans Tableau. Pour plus d’informations, consultez [Créer des territoires sur une carte](https://help.tableau.com/current/pro/desktop/fr-fr/maps_custom_territories.htm).

![Carte choroplèthe](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/choropleth_maps1.png)

Remarque : lorsque vous utilisez des données agrégées, soyez prudent lorsque vous utilisez des totaux. Les totaux sont souvent liés à la taille ou à la population des régions. Par exemple, vous êtes susceptible d’avoir un nombre plus élevé de ventes dans les régions rassemblant un nombre plus élevé de personnes.

Cette rubrique montre comment créer une carte choroplèthe à l’aide d’un exemple. Suivez l’exemple de cette rubrique pour apprendre comment configurer votre source de données et créer la vue adaptée à une carte choroplèthe.

## Votre source de données

Pour créer une carte choroplèthe, votre source de données doit inclure les types d’informations suivants :

- Valeurs quantitatives ou qualitatives.
- Noms de lieux (si reconnus par Tableau), ou polygones personnalisés. Pour plus d’informations, consultez [Créer des cartes Tableau à partir de fichiers de données spatiales](https://help.tableau.com/current/pro/desktop/fr-fr/maps_shapefiles.htm).

Le tableau suivant est un snippet de la source de données countyObesity + (Obesity\_State\_County), qui est incluse dans l’[Exemple de classeur Créer des cartes choroplèthes dans Tableau](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateChoroplethMapsinTableauExampleWorkbook/County_Obesity_Map) sur Tableau Public. Il contient des colonnes pour État, Comté et Pourcentage d’obésité - 2012.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>État</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Comté</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Pourcentage d’obésité - 2012</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Alabama</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Comté d’Autauga</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">30.9000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Alabama</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Comté de Baldwin</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">26.7000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Alabama</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Comté de Barbour</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">40.8000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Alabama</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Comté de Bibb</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">40.1000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Alabama</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Comté de Blount</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">32.4000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Alabama</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Comté de Bullock</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">44.5000</td></tr></tbody></table>

## Blocs de création de cartes de base :

<table style="margin-left: 0;margin-right: auto; background-color: #ebebeb"><colgroup><col><col></colgroup><tbody><tr><td><b>Étagère Colonnes</b>&nbsp;:</td><td><i>Longitude</i> (mesure continue, rôle géographique longitude attribué)</td></tr><tr><td><b>Étagère Lignes&nbsp;</b>:</td><td><i>Latitude</i> (mesure continue, rôle géographique latitude attribué)</td></tr><tr><td><b>Détails&nbsp;</b>:</td><td>Une ou plusieurs <i>unités géographique</i> (dimensions avec rôles géographiques attribués)</td></tr><tr><td><b>Couleur&nbsp;</b>:</td><td><i>Mesure</i> ou <i>Dimension</i></td></tr><tr><td><b>Type de repère&nbsp;</b>:</td><td><i>Automatique</i> ou <i>Carte</i></td></tr></tbody></table>

## Créer la carte

Pour suivre cet exemple, téléchargez l’[Exemple de classeur Créer des cartes choroplèthes dans Tableau](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateChoroplethMapsinTableauExampleWorkbook/County_Obesity_Map) depuis Tableau Public et ouvrez-le dans Tableau Desktop.

1. Ouvrez une nouvelle feuille de calcul.
2. Dans le volet **Données**, sous le dossier État, Comté, double-cliquez sur **État**.
    
    L’État est ajouté aux Détails dans la fiche Repères, et les coordonnées de longitude et de latitude sont ajoutées aux étagères des colonnes et des lignes. Une vue Carte est créée avec un point de données pour chaque État dans votre source de données.
3. Dans la vue Carte, sélectionnez les points de données **Alaska** et **Hawaii**, puis cliquez Exclure sur l’infobulle qui apparaît.  
      
    ![Gros plan d’un point de données sur une carte choroplèthe des États-Unis pour l’État de l’Alaska, avec affichage des options Conserver uniquement ou Exclure.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/choropleth_maps2.png)
4. Sur la fiche Repères, cliquez sur l’icône plus dans le champ **État** pour explorer en cascade jusqu’au niveau de détail Comté.
    
    Il existe maintenant un point de données pour chaque comté de votre source de données.
5. Depuis le volet Données, sous le dossier countyObesity$ , faites glisser **Percent-2012** vers Couleur dans la fiche Repères.
    
    La vue Carte se transforme en un type de repère Carte pleine et les polygones sont de couleur verte. Notez que l’agrégation par défaut pour la mesure Percent-2012 est SUM par défaut.  
      
    ![Une carte choroplèthe des États-Unis avec des comtés ombrés selon un pourcentage de valeur de somme.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/choropleth_maps3.png)
6. Sur la fiche Repères, faites un clic droit sur le champ **Percent-2012** et sélectionnez Attribut.
    
    Les données de ce champ étant déjà un pourcentage, il ne fait pas sens de les agréger sous forme de somme.
7. Sur la fiche Repères, cliquez sur Couleur et sélectionnez Modifier les couleurs.  
      
    ![Fiche Repères avec paramètres de couleur, de taille, d’étiquette et d’effets pour les repères.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/choropleth_maps4.png)
8. Dans la boîte de dialogue Modifier la couleur, cliquez sur la liste déroulante des couleurs, sélectionnez Orange, puis cliquez sur OK.
9. Sur la fiche Repères, cliquez sur Couleur, puis, sous Effets, cliquez sur la liste déroulante **Bordure** et sélectionnez Aucune.  
      
    ![Fiche Repères avec des options de couleur de bordure affichées.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/choropleth_maps5.png)

Votre carte choroplèthe est maintenant terminée. Chaque polygone (comté) est associé à un pourcentage d’obésité sur la vue Carte.  
![Une carte choroplèthe des États-Unis avec des comtés ombrés selon un pourcentage de valeur d’attribut.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/choropleth_maps6.png)

### Ajouter un contexte spatial supplémentaire

Vous pouvez ajouter un contexte spatial supplémentaire, tel que des limites d’État, en ajoutant une autre couche à votre carte.

1. Dans le volet Données, faites glisser État vers la feuille de calcul et déposez-le sur Ajouter une Couche Repères.  
      
    ![Dimension État déposée sur Ajouter une couche Repère.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/maps_choropleth_layer.png)  
    Vous pouvez maintenant voir deux couches sur votre fiche Repères : État et Pays.
2. Dans la couche État de votre fiche Repères, définissez le type de repère sur Carte.
3. Cliquez sur Couleur, puis faites glisser le pourcentage d’opacité de 80 % à 0 %.  
      
    ![Carte choroplèthe des États-Unis.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/maps_choropleth_layer_color.png)

Votre carte est mise à jour de manière à afficher les limites de l’État et montrer un contexte supplémentaire sur les données du comté.

### Remarque sur la répartition des couleurs

La répartition que vous spécifiez pour la couleur des polygones a un impact important sur la manière dont les personnes interprètent vos données. Par exemple, la carte que vous avez créée dans la section [Créer la carte](#Build) utilisait la répartition des couleurs par défaut de Tableau. La couleur était distribuée de manière homogène à travers toutes les valeurs. La vue Carte se présentait ainsi :  
  
![Une carte choroplèthe des États-Unis.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/choropleth_maps8.png)  

Toutefois, si vous décidez de répartir les valeurs sur cinq couleurs (couleur échelonnée, dans Tableau), la vue Carte peut se présenter ainsi :  
  
![Une carte choroplèthe des États-Unis.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/choropleth_maps8.png)  

Ou vous souhaiterez peut-être voir des quartiles. Si vous utilisez des centiles dans vos données, puis des couleurs échelonnées pour quatre étapes, chaque étape contiendra 25 % des données et se présentera comme suit :  
  
![Une carte choroplèthe des États-Unis.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/choropleth_maps9.png)  

Vous remarquez comme le taux d’obésité élevé dans le Sud est plus visible lorsque vous utilisez des quartiles ?

La répartition des couleurs que vous choisissez dépend des informations que vous essayez de montrer.

Par exemple, si vous souhaitiez montrer que le taux d’obésité est plus élevé au Sud, vous pouvez choisir l’exemple de quartile. Toutefois, si vous souhaitez montrer que le taux d’obésité est plus élevé aux États-Unis en général, vous pouvez choisir le premier exemple, où la couleur était répartie de manière homogène. Aucune de ces cartes n’est correcte ou incorrecte, elles racontent seulement des histoires différentes.

### Remarque sur le niveau de détail

Le niveau de détail que vous spécifiez dans une carte choroplèthe détermine les modèles que vous voyez dans les données. Si vous souhaitez voir un modèle simplifié, envisagez d’agréger à un niveau de détail supérieur. Si vous souhaitez explorer et repérer des tendances plus fines, envisagez d’agréger à un niveau de détail inférieur.

Par exemple, la vue Carte que vous avez créée dans la section [Créer la carte](#Build) était agrégée au niveau de détail Comté. Le niveau de détail Comté était le niveau de détail le plus bas dans la source de données. Si cela est adapté à votre ensemble de données, vous pouvez agréger à un niveau de détail supérieur, tel que l’État.

## Voir également :

[Concepts de cartographie dans Tableau](https://help.tableau.com/current/pro/desktop/fr-fr/maps_build.htm)

[Affecter des rôles géographiques](https://help.tableau.com/current/pro/desktop/fr-fr/maps_geographicroles.htm)

[Créer des cartes qui affichent des valeurs quantitatives dans Tableau](https://help.tableau.com/current/pro/desktop/fr-fr/maps_howto_symbol.htm)

[Créer des territoires sur une carte](https://help.tableau.com/current/pro/desktop/fr-fr/maps_custom_territories.htm)