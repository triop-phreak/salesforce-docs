---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 311d60d052d2db750402fbacb31cf344f51ffbe85e04e6e08dce57a074b52135
title: Créer des cartes qui affichent des valeurs quantitatives dans Tableau
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/maps_howto_symbol.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/maps_howto_symbol.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8be96b22b9341cfe52b3f81e124e91f3a704ad5b0fc728e4aea2f9627b9fb169
description: Create proportional symbol maps that show quantitative values for locations.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Créer des cartes qui affichent des valeurs quantitatives dans Tableau

Vous pouvez créer des cartes dans Tableau Desktop qui affichent des valeurs quantitatives. Ces types de cartes sont appelés des cartes avec symboles proportionnels.

Les cartes avec symboles proportionnels sont très adaptées lorsqu’il s’agit d’afficher des données quantitatives pour des emplacements individuels. Elles peuvent afficher une ou deux valeurs quantitatives par emplacement (une valeur encodée avec la taille, et si nécessaire, une autre encodée avec la couleur). Par exemple, vous pouvez tracer les tremblements de terre dans le monde entre 1981 et 2014 et les dimensionner en fonction de leur magnitude. Vous pouvez également colorer les points de données par magnitude pour ajouter des détails visuels.

![Une carte qui affiche les épicentres de séismes et les limites des plaques tectoniques.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/maps_symbol6.png)

Cette rubrique montre comment créer une carte avec symboles proportionnels à l’aide d’un exemple. Suivez l’exemple pour apprendre comment configurer votre source de données et créer la vue adaptée à une carte avec symboles proportionnels.

## Votre source de données

Pour créer une carte avec symboles proportionnels, votre source de données doit inclure les types d’informations suivants :

- Valeurs quantitatives
- Coordonnées de latitude et de longitude ou noms de lieux (si reconnus par Tableau)

Il est également recommandé que vos données contiennent une grande variation de données; sinon vos symboles seront à peu près de la même taille dans la vue.

Le tableau suivant est un snippet de la source de données Earthquake, qui est incluse dans l’[Exemple de classeur Créer des cartes avec symboles proportionnels dans Tableau](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateProportionalSymbolMapsinTableauExampleWorkbook/Map) sur Tableau Public. Il contient des colonnes pour la magnitude des tremblements de terre et une magnitude jusqu’à la puissance dix, et des colonnes pour les valeurs de latitude et de longitude. Il contient également une colonne pour la date et l’ID du tremblement de terre afin d’améliorer la clarté et l’organisation.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Date et heure du tremblement de terre</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>ID</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Magnitude</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Magnitude^10</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Latitude</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Longitude</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1/1/73</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">centennial19730101114235</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">6,00000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">17&nbsp;488&nbsp;747,04</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">-35,570</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-15,427</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1/2/73</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">pde19730102005320300_66</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">5,50000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">25&nbsp;329&nbsp;516,21</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">-9,854</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">117,427</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1/3/73</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">pde19730103022942800_33</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4,80000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">6&nbsp;492&nbsp;506,21</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1,548</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">126,305</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1/4/73</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">pde19730104003142000_33</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4,50000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3&nbsp;405&nbsp;062,89</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">41,305</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-29,272</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1/5/73</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">pde19730105003948200_36</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4,70000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">5&nbsp;259&nbsp;913,22</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">0,683</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-80,018</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">1/6/73</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">pde19730106061852300_83</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">4,90000</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">7&nbsp;979&nbsp;226,63</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">-22,354</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">-69,310</td></tr></tbody></table>

## Blocs de création de cartes de base :

<table style="margin-left: 0;margin-right: auto; background-color: #ebebeb"><colgroup><col><col></colgroup><tbody><tr><td><b>Étagère Colonnes&nbsp;:</b></td><td><i>Longitude</i> (mesure continue, rôle géographique longitude attribué)</td></tr><tr><td><b>Étagère Lignes&nbsp;:</b></td><td><i>Latitude</i> (mesure continue, rôle géographique latitude attribué)</td></tr><tr><td><b>Détails&nbsp;:</b></td><td>Un ou plusieurs champs de dimension</td></tr><tr><td><b>Taille&nbsp;:</b></td><td>Un champ de mesure (agrégé)</td></tr><tr><td><b>Type de repère&nbsp;:</b></td><td><i>Automatique</i></td></tr></tbody></table>

## Créer la vue de carte

Pour suivre cet exemple, téléchargez l’[Exemple de classeur Créer des cartes avec symboles proportionnels dans Tableau](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateProportionalSymbolMapsinTableauExampleWorkbook/Map) depuis Tableau Public, et ouvrez-le dans Tableau Desktop.

1. Ouvrez une nouvelle feuille de calcul.
2. Dans le volet Données, double-cliquez sur **Latitude** puis **Longitude**.
    
    La latitude est ajoutée à l’étagère Lignes, et la longitude est ajoutée à l’étagère Colonnes. Une vue de carte comportant un point de données est créée.
3. Depuis le volet Données, faites glisser **ID** vers Détals sur la fiche Repères. Si une boîte de dialogue d’avertissement s’affiche, cliquez sur Ajouter tous les membres.
    
    Un niveau de détail plus faible est ajouté à la vue.
    
    ![Une carte du monde affichant les lieux de tremblements de terre.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/maps_symbol1.png)
4. Depuis le volet Données, faites glisser **Magnitude^10** vers Taille sur la fiche Repères.
    
    Notez que le champ Magnitude^10 est utilisé pour encoder la taille au lieu du champ Magnitude. En effet, Magnitude^10 contient une plage plus étendue de valeurs, si bien que les différences entre les valeurs sont bien visibles.
    
    ![Une carte à points des États-Unis.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/maps_symbol4.png)
    
    Vous avez maintenant une carte avec des symboles proportionnels. Les points de données de plus grande taille représentent les tremblements de terre à magnitude plus forte, et les points de données de plus petite taille représentent les tremblements de terre à magnitude plus faible.
    
    Dans la plupart des cas, voici tout ce que vous avez besoin de faire pour afficher des valeurs quantitatives concernant des emplacements uniques. Par contre, dans ce cas, comme la vue comporte de nombreux points de données, vous devez utiliser davantage de détails visuels pour mieux différencier les différentes magnitudes de tremblement de terre et mieux repérer les tendances.
5. Depuis le volet Données, faites glisser **Magnitud** vers Couleur sur la fiche Repères.
6. Sur la fiche Repères, cliquez sur Couleur \> Modifier les couleurs.
7. Dans la boîte de dialogue Modifier les couleurs, suivez la procédure suivante :

- Cliquez sur le menu déroulant des couleurs et sélectionnez la palette Orange-bleu divergent dans la liste.
- Sélectionnez Couleur échelonnée, puis entrez 8.
    
    Huit couleurs sont alors créées : quatre nuances d’orange et quatre nuances de bleu.
- Sélectionnez Inversé.
    
    Cette option inverse la palette si bien que l’orange représente une plus magnitude plus forte que le bleu.
- Cliquez sur Avancé, sélectionnez Justifié, puis entrez **7**.
    
    La palette de couleurs est décalée, de sorte que tous les tremblements de terre d’une magnitude supérieure à 7.0 apparaîtront en orange, et que tous les tremblements de terre d’une magnitude inférieure à 7.0 apparaîtront en bleu.
- Cliquez sur OK.

9. Sur la fiche Repères, cliquez à nouveau sur Couleur puis procédez comme suit :

- Dans le champ **Opacité**, tapez **70 %.**
- Sous Effets, cliquez sur le menu déroulant **Bordure** et sélectionnez une couleur de bordure bleu foncé.

La vue de carte est mise à jour avec les nouvelles couleurs. Les points de données orange foncé représentent les tremblements de terre de magnitude supérieure, tandis que les points de données bleu foncé représentent les tremblements de terre de magnitude inférieure. L’opacité des repères est de 70%, si bien que vous pouvez voir là où les points de données se chevauchent.

![Une carte du monde avec des repères codées par taille et par couleur pour montrer les magnitudes des tremblements de terre.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/maps_symbol2.png)

13. Dans la fiche Repères, cliquez avec le bouton droit de la souris sur le champ **ID** et sélectionnez Trier.
14. Dans la boîte de dialogue Trier, procédez comme suit :

- Dans Trier par, sélectionnez Champ, puis cliquez sur le menu déroulant et sélectionnez **Magnitude**.
- Pour Ordre de tri, sélectionnez Ordre décroissant.
- Cliquez sur OK.

Cette opération trie les points de données dans la vue de manière à ce que les magnitudes supérieures apparaissent en haut.

Votre carte avec symboles proportionnels est désormais terminée.

![Une carte du monde avec des repères codées par taille et par couleur pour montrer les magnitudes des tremblements de terre.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/maps_symbol3.png)

## Emplacement des points et signification des attributs

Il est important de noter que les symboles sur une carte peuvent parfois être incorrectement interprétés comme représentant la surface au sol réelle. Par exemple, si une vue de carte représente les cratères d’impact au sol à travers l’Amérique du Nord et dimensionne chaque symbole en fonction du diamètre (en kilomètres) de la zone d’impact, votre vue de carte pourrait se présenter ainsi :

![Une carte à points des États-Unis avec des repères codés par taille.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/maps_symbol5.png)

Dans ce cas particulier, il pourrait être très simple d’interpréter la taille de ces points de données comme représentant la surface au sol réelle des cratères. Votre auditoire pourrait supposer que la majeure partie du sud-ouest du Montana, un État des États-Unis, a été détruite par un cratère, ce qui n’est pas exact. En réalité, le cratère du Montana était simplement l’un des cratères les plus vastes de la source de données, et a été dimensionné en conséquence.

Pour éviter les erreurs d’interprétation, il peut être utile d’inclure des annotations ou des explications sur ce que la taille représente réellement. Même si cela paraît évident.

## Voir aussi :

[Concepts de cartographie dans Tableau](https://help.tableau.com/current/public/desktop/fr-ca/maps_build.htm)

[Affecter des rôles géographiques](https://help.tableau.com/current/public/desktop/fr-ca/maps_geographicroles.htm)