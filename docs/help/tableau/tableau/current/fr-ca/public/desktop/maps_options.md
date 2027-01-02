---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f1f810f7cad93fb2721a1b1d253eb2d36a11e17d9c26b2e6af7da444e89b504f
title: Personnaliser l’aspect de votre carte
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/maps_options.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/maps_options.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f19a63ef1ce82edd3e0713b5d27b42390e03b6a7e3dc5f64ebc516f43a4e0ca8
description: Customize map appearance using map layers, styles, and U.S. demographic data.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Personnaliser l’aspect de votre carte

Cet article décrit comment personnaliser l’aspect d’une vue de carte dans Tableau.

**Remarque :** un grand nombre des tâches décrites dans cet article utilise le volet **Couches de carte**. Pour ouvrir ce volet, sélectionnez **Carte** > **Couches de carte**. Dans des versions plus anciennes de Tableau, sélectionnez Carte \> **Options de carte**.

## Sélectionner un style de carte d’arrière-plan Tableau

Lorsque vous êtes connecté à la carte d’arrière-plan Tableau, vous pouvez choisir entre six styles de cartes d’arrière-plan intégrées : Normal, Clair, Foncé, Rues, Extérieur et Satellite. Vos pouvez voir ces styles ci-dessous :

<table><tbody><tr><td><span class="uicontrol">Normal</span></td><td><span class="uicontrol">Clair</span></td><td><span class="uicontrol">Foncé</span></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/map_options_normal.png" alt="Une carte utilisant le style de carte d’arrière-plan Normal dans Tableau."></td><td><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/map_options_grey.png" alt="Une carte utilisant le style de carte d’arrière-plan Clair dans Tableau."></td><td><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/map_options_dark.png" alt="Une carte utilisant le style de carte d’arrière-plan Foncé dans Tableau."></td></tr><tr><td><span class="uicontrol">Rues</span></td><td><span class="uicontrol">Extérieur</span></td><td><span class="uicontrol">Satellite</span></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/map_options_streets.png" alt="Une carte utilisant le style de carte d’arrière-plan Rues dans Tableau, avec les rues de la zone géographique."></td><td><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/map_options_outdoors.png" alt="Une carte utilisant le style de carte d’arrière-plan Extérieur dans Tableau, avec la topographie de la zone géographique."></td><td><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/map_options_satellite.png" alt="Une carte utilisant le style de carte d’arrière-plan Satellite dans Tableau, avec la vue Satellite de la zone géographique."></td></tr></tbody></table>

**Pour sélectionner un style de carte d’arrière-plan Tableau :**

1. Sélectionnez Carte \> Couches de carte.
2. Dans le volet Couches de carte sur le côté gauche de l’espace de travail, sous Arrière-plan, cliquez sur le menu déroulant Style puis sélectionnez un style de carte d’arrière-plan.

![Un volet Couches de carte avec des options permettant de configurer le style d’arrière-plan et les couches affichées.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/layers2.png)

Pour plus d’informations sur les cartes d’arrière-plan intégrées de Tableau, consultez [Sélectionner des cartes d’arrière-plan](https://help.tableau.com/current/public/desktop/fr-ca/maps_mapsources.htm).

## Importer votre propre carte d’arrière-plan

Si les styles de cartes d’arrière-plan intégrées de Tableau ne répondent pas à vos besoins, vous pouvez importer votre propre carte d’arrière-plan depuis un serveur Web Map Service (WMS) ou une carte Mapbox.

Pour importer votre propre carte d’arrière-plan :

1. Sélectionnez Carte \> Cartes d’arrière-plan > Services de cartes.
2. Dans la boîte de dialogue Services de cartes, cliquez sur Ajouter, puis choisissez d’ajouter des serveurs WMS ou des cartes Mapbox.
3. Suivez les invites pour connecter Tableau au service de carte de votre choix.
    
    Pour plus d’informations, consultez [Utiliser les serveurs WMS (Web Map Service)](https://help.tableau.com/current/public/desktop/fr-ca/maps_mapsources_wms.htm) ou [Utiliser des cartes Mapbox](https://help.tableau.com/current/public/desktop/fr-ca/maps_mapsources_mapbox.htm).
4. Une fois que vous avez fini, cliquez sur **Fermer**.
5. Sélectionnez Carte \> Cartes d’arrière-plan, puis sélectionnez la carte d’arrière-plan que vous souhaitez utiliser.
    
    La carte est mise à jour de manière à inclure la carte d’arrière-plan que vous choisissez.

## Ajouter une image d’arrière-plan statique

Outre l’importation de votre propre carte d’arrière-plan, vous pouvez ajouter une image d’arrière-plan statique à votre classeur et tracer vos données dessus. Par exemple, vous pouvez prendre une image de Google Maps et tracer vos données dessus.

Pour plus d’informations, consultez les rubriques suivantes :

- [Utiliser des images d’arrière-plan dans vos vues](https://help.tableau.com/current/public/desktop/fr-ca/bkimages.htm)
- [Ajouter des images de Google Maps et OpenStreetMap comme images d’arrière-plan dans Tableau](https://help.tableau.com/current/public/desktop/fr-ca/bkimages_maps.htm)
- [Détecter les coordonnées d’image d’arrière-plan](https://help.tableau.com/current/public/desktop/fr-ca/bkimages_coordinates.htm)

## Afficher ou masquer les couches de carte

Si vous utilisez une carte d’arrière-plan Tableau, ou bien une carte WMS ou Mapbox qui contient des couches personnalisées, vous pouvez afficher ou masquer des couches sur votre carte d’arrière-plan afin de personnaliser les éléments d’arrière-plan structurant vos données géospatiales. Par exemple, superposez les rues et les autoroutes, ou encore les frontières des comtés sur la carte pour fournir du contexte à vos données.

**Pour ajouter ou supprimer des couches de carte :**

1. Sélectionnez Carte > Couches de carte.
2. Dans le volet Couches de carte, sous la section Couches de carte, sélectionnez une ou plusieurs couches de carte.
    
    **Remarque :** Certaines couches de carte sont visibles à des niveaux de zoom spécifiques uniquement. Si une couche de carte n’est pas disponible à votre niveau de zoom actuel, elle apparaîtra en grisé.  
      
    Pour utiliser des couches qui ne sont pas disponibles, continuez à zoomer dans la vue.

![Volet Couches de carte avec Base, Couverture terrestre, Frontières des pays/régions, Noms des pays/régions, Frontières des États/provinces et Noms des États/provinces sélectionnés.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/buildmap2.png)

Certaines couches de carte sont conçues pour fonctionner avec certains styles. Vous trouverez ci-après une description des différentes couches de carte disponibles. Certaines de ces couches ne sont disponibles que pour certains styles de cartes.

<table class="table--plain"><colgroup><col><col><col></colgroup><thead><tr class="Head-Header1"><th>Nom de la couche</th><th>Description</th><th>présent dans le style de la carte</th></tr></thead><tbody><tr class="Body-Body1"><td>Base</td><td>Affiche la carte de base, y compris les zones immergées et émergées.</td><td>Tout</td></tr><tr class="Body-Body2"><td>Couverture terrestre</td><td>Applique une couleur sur les zones naturelles et les parcs pour apporter plus de profondeur à la carte.</td><td>Tout sauf satellite</td></tr><tr class="Body-Body2"><td>Relief</td><td>Affiche un relief des changements d’élévation verticale.</td><td>Tout sauf satellite</td></tr><tr class="Body-Body1"><td>Littoraux</td><td>Affiche les littoraux.</td><td>Clair, Foncé, Normal</td></tr><tr class="Body-Body2"><td>Rues, autoroutes, routes</td><td>Marque les autoroutes ainsi que les petites rues des villes. Cette couche inclut également les noms des rues et des autoroutes.</td><td>Tout</td></tr><tr class="Body-Body1"><td>Frontières claires des pays/régions</td><td>Affiche le contour des frontières et noms des pays/régions en gris clair.</td><td>Clair, Foncé, Normal</td></tr><tr class="Body-Body2"><td>Noms clairs des pays/régions</td><td>Affiche les noms des régions et des pays en gris clair.</td><td>Clair, Foncé, Normal</td></tr><tr class="Body-Body1"><td>Frontières des pays/régions</td><td>Met en évidence les frontières des pays et des régions en gris plus foncé.</td><td>Tout</td></tr><tr class="Body-Body2"><td>Noms des pays/régions</td><td>Met en évidence les noms des pays et des régions en gris plus foncé.</td><td>Tout</td></tr><tr class="Body-Body1"><td>Frontières claires des États/provinces</td><td>Affiche le contour des frontières et noms d’États en gris clair.</td><td>Clair, Foncé, Normal</td></tr><tr class="Body-Body2"><td>Noms clairs des États/provinces</td><td>Affiche les noms d’États et de provinces en gris clair.</td><td>Clair, Foncé, Normal</td></tr><tr class="Body-Body1"><td>Frontières des États/provinces</td><td>Met en évidence les frontières des États et des provinces en gris plus foncé.</td><td>Tout</td></tr><tr class="Body-Body2"><td>Noms des États/provinces</td><td>Met en évidence les noms des États et des provinces en gris plus foncé.</td><td>Tout</td></tr><tr class="Body-Body1"><td>Frontières des comtés</td><td>Met en évidence les frontières administratives de deuxième niveau et les frontières des comtés américains.</td><td>Clair, Foncé, Normal</td></tr><tr class="Body-Body2"><td>Noms des comtés</td><td>Met en évidence les noms d’administration de deuxième niveau et les noms de comtés américains.</td><td>Clair, Foncé, Normal</td></tr><tr class="Body-Body1"><td>Limites de codes postaux</td><td><p>Repère les frontières des codes postaux pour les États-Unis et certains pays. Pour visualiser cette couche, vous devez effectuer un zoom avant.</p></td><td>Clair, Foncé, Normal</td></tr><tr class="Body-Body2"><td>Étiquettes des codes postaux</td><td>Affiche les étiquettes des frontières des codes postaux pour les États-Unis et certains pays. Pour visualiser cette couche, vous devez effectuer un zoom avant.</td><td>Clair, Foncé, Normal</td></tr><tr class="Body-Body1"><td>Limites des indicatifs régionaux</td><td>Repère les frontières des indicatifs régionaux des États-Unis. Pour visualiser cette couche, vous devez effectuer un zoom avant.</td><td>Clair, Foncé, Normal</td></tr><tr class="Body-Body2"><td>Étiquettes des indicatifs régionaux</td><td>Affiche les étiquettes des indicatifs régionaux des États-Unis. Pour visualiser cette couche, vous devez effectuer un zoom avant.</td><td>Clair, Foncé, Normal</td></tr><tr class="Body-Body1"><td>Frontières métropolitaines des États-Unis (CBSA)</td><td>Repère les régions statistiques métropolitaines et les frontières des régions «&nbsp;micropolitaines&nbsp;» des États-Unis.</td><td>Clair, Foncé, Normal</td></tr><tr class="Body-Body2"><td>Étiquettes des zones métropolitaines des États-Unis (CBSA)</td><td>Affiche les étiquettes des régions statistiques métropolitaines et des régions «&nbsp;micropolitaines&nbsp;» des États-Unis.</td><td>Clair, Foncé, Normal</td></tr><tr class="Body-Body2"><td>Étiquettes des plans d’eau</td><td>Affiche les étiquettes des plans d’eau.</td><td>Tout</td></tr><tr class="Body-Body2"><td>Villes</td><td>Affiche les étiquettes des villes.</td><td>Tout</td></tr><tr class="Body-Body2"><td>Points d’intérêt</td><td>Affiche des étiquettes pour les points d’intérêt comme les écoles, les parcs, les cimetières, les entreprises et les bâtiments importants. Cette couche dépend du niveau de zoom.</td><td>Tout</td></tr><tr class="Body-Body2"><td>Quartiers</td><td>Affiche des étiquettes pour les quartiers des villes. Pour visualiser cette couche, vous devez effectuer un zoom avant.</td><td>Tout</td></tr><tr class="Body-Body2"><td>Stations de métro et gares</td><td>Affiche les noms des stations de métro et des gares. Pour visualiser cette couche, vous devez effectuer un zoom avant.</td><td>Tout sauf satellite</td></tr><tr class="Body-Body1"><td>Empreinte du bâti</td><td>Affiche le contour des bâtiments, le cas échéant. Pour visualiser cette couche, vous devez effectuer un zoom avant.</td><td>Satellite, Rues, Extérieur</td></tr><tr class="Body-Body1"><td>Numéro des habitations</td><td>Affiche les numéro des habitations des bâtiments, avec et sans empreinte du bâti. Pour visualiser cette couche, vous devez effectuer un zoom avant.</td><td>Rues, Extérieur</td></tr><tr class="Body-Body1"><td>Lignes de contour</td><td>Affiche les lignes indiquant le changement d’élévation verticale en mètres. Cette couche dépend du niveau de zoom.</td><td>Extérieur</td></tr></tbody></table>

## Ajout de couches pour les données démographiques américaines

Si vous utilisez la carte d’arrière-plan Tableau, vous pouvez activer plusieurs couches de données prédéfinies affichant des informations de recensement pour les États-Unis. Les données de ces couches sont des données démographiques recueillies dans le cadre du recensement de l’AEC aux États-Unis.

**Remarque :** les couches de données de carte sont uniquement disponibles pour les emplacements situés aux États-Unis.  
  
Pour ajouter des couches de données pour des emplacements en-dehors des États-Unis, vous pouvez vous connecter à un serveur WMS contenant les informations démographiques souhaitées. Pour plus d’informations, consultez [Utiliser les serveurs WMS (Web Map Service)](https://help.tableau.com/current/public/desktop/fr-ca/maps_mapsources_wms.htm).

**Pour ajouter une couche de données américaines à votre vue de carte :**

1. Sélectionnez Carte > Couches de carte
2. Dans le volet Couches de carte, sous **Couche de données**, procédez comme suit :
    
    - Cliquez sur le menu déroulant **Couche** et sélectionnez une couche de données.
    - Cliquez sur le menu déroulant Par puis choisissez de superposer les données par **État**, **Comté**, **Code postal** ou **Pâté de maisons**.
    - Cliquez sur le menu déroulant À l’aide de pour sélectionner un thème de couleur.

![Une visualisation représentant une carte des États-Unis avec des points de données superposés, et le volet Couche de données en surbrillance pour montrer que les points de données sur la carte affichent la population par État à l’aide d’un spectre de couleurs bleu-vert.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/buildmap4.png)

Après que vous avez sélectionné une couche de données, elle est ajoutée sous la forme de trame de fond de carte et une légende s’affiche pour expliquer les couleurs. Pour masquer ou afficher cette légende à tout moment, sélectionnez Carte \> Légende de la carte.

## Modifier le type de repère

Par défaut, lorsque vous ajoutez un champ géographique à la vue, Tableau crée une carte à points. Vous pouvez la modifier en une carte de polygones (pleine), une carte à lignes ou une carte de densité (carte thermique).

**Remarque :** les cartes pleines ne sont pas disponibles au niveau de la ville ou du code postal.

Pour modifier une carte à points en une carte pleine ou à lignes :

- Sur la fiche Repères, cliquez sur le menu déroulant Type de repère et sélectionnez Carte.
    
    ![La liste déroulante de la fiche Repères avec le type de fiche Repères sélectionné.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/maps_marks.png)

Pour transformer une carte à points en une carte de densité (carte thermique) :

- Sur la fiche Repères, cliquez sur le menu déroulant Type de repère et sélectionnez Densité.
    
    ![La liste déroulante Type de repère avec le type de repère de densité en surbrillance.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/density_densitymark.png)

## Ajouter des niveaux de détail

Avec les cartes, plus vous ajoutez de niveau de détail, plus vos données deviennent granulaires. Par exemple, vous pouvez examiner les taux d’obésité au niveau d’un État, ou descendre dans la hiérarchie du niveau de comté, comme dans les exemples ci-dessous. L’ajout ou la soustraction de niveaux de détail modifie la constitution de votre carte.

![Une carte des États-Unis avec des États ombragés dans différentes teintes de vert et de jaune.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/maps_customize7.png) ![Une carte des États-Unis avec des États ombragés dans différentes teintes de vert et de jaune.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/maps_customize8.png)

Pour ajouter des niveaux de détail à la vue :

- Depuis Dimensions, faites glisser un champ géographique vers Détails sur la fiche Repères.

## Ajouter une couleur

Vous pouvez ajouter de la couleur à votre vue de carte de deux manières : vous pouvez colorer les emplacements de manière catégorielle ou de manière quantitative.

**Pour colorer les emplacements de manière catégorielle :**

- Depuis le volet **Données**, faites glisser une dimension vers Couleur sur la fiche Repères.
    
    L’image ci-dessous montre chaque État américain coloré par région : Ouest, Central, Sud et Est. La dimension, Région, est sur Couleur dans la fiche Repères.
    
    ![Une carte des États-Unis, segmentée par zone géographique.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/maps_customize3.png)

Pour colorer chaque emplacement de votre carte de manière quantitative :

- Depuis le volet **Données**, faites glisser une mesure vers Couleur sur la fiche Repères.
    
    L’image ci-dessous montre chaque État américain coloré en fonction des montants de ventes réalisés. La mesure, Ventes, est sur Couleur dans la fiche Repères.
    
    ![Une carte pleine des États-Unis.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/maps_customize2.png)

Pour plus d’informations sur la couleur, consultez [Palettes de couleurs et effets](https://help.tableau.com/current/public/desktop/fr-ca/viewparts_marks_markproperties_color.htm).

## Ajouter des étiquettes

Vous pouvez ajouter des étiquettes à vos emplacements afin de fournir davantage de contexte. Par exemple, vous pouvez ajouter des étiquettes pour les noms des emplacements et les ventes.

Pour ajouter des étiquettes à vos données, depuis le volet **Données**, faites glisser une dimension ou une mesure vers Étiquette sur la fiche Repères.

Une étiquette apparaît au centre de l’emplacement (s’il s’agit d’un polygone), ou sur le côté de l’emplacement (s’il s’agit d’un point de données).

Vous pouvez ajouter plusieurs étiquettes.

![Une carte sur laquelle des pays sont marqués pour indiquer le nom du pays et le pourcentage des ventes.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/maps_customize10.png)

## Ajuster la taille de vos points de données

Vous pouvez ajuster la taille de vos points de données afin de les comparer ou de faire ressortir les contrastes, ou encore rendre plus visibles les points de données de plus petite taille.

Pour ajuster uniformément la taille de vos point de données :

- Sur la fiche Repères, cliquez sur Taille, et déplacez le curseur vers la gauche ou la droite.
    
    ![Barre de défilement de la taille du repère.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/maps_customize5.png)

Pour dimensionner vos point de données de manière quantitative :

- Depuis Mesures, faites glisser un champ Taille sur la fiche Repères.
    
    ![Une carte à points du Midwest des États-Unis représentant les zones urbaines.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/maps_customize4.png)

## Créer des infobulles personnalisées

Vous pouvez créer des infobulles personnalisées afin d’afficher des renseignements supplémentaires à propos de vos emplacements lorsque votre public les survole ou clique dessus. Vous pouvez saisir vos propres données pour qu’elles apparaissent pour tous les repères, ou ajouter un champ qui sera mis à jour avec les renseignements spécifiques à chaque repère.

![Carte des États-Unis avec une infobulle affichée pour le comté de Colfaax, Nouveau-Mexique.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/maps_customize6.png)

**Pour ajouter un champ à une infobulle :**

- Depuis le volet Données, faites glisser le champ vers Infobulle sur la fiche Repères.

**Pour modifier une infobulle :**

1. Sur la fiche Repères, cliquez sur Infobulle.
2. Dans la boîte de dialogue Créer une infobulle, mettez en forme l’infobulle en fonction de l’aspect recherché.

Pour plus d’informations sur la personnalisation des infobulles, consultez [Mettre en forme les infobulles](https://help.tableau.com/current/public/desktop/fr-ca/formatting_specific_titlecaption.htm#Format_tooltips) et [Ajouter des infobulles aux repères](https://help.tableau.com/current/public/desktop/fr-ca/viewparts_marks_markproperties.htm#TooltipProp).

## Voir également :

[Concepts de cartographie dans Tableau](https://help.tableau.com/current/public/desktop/fr-ca/maps_build.htm)

[Utiliser les serveurs WMS (Web Map Service)](https://help.tableau.com/current/public/desktop/fr-ca/maps_mapsources_wms.htm)

[Utiliser des cartes Mapbox](https://help.tableau.com/current/public/desktop/fr-ca/maps_mapsources_mapbox.htm)

[Sélectionner des cartes d’arrière-plan](https://help.tableau.com/current/public/desktop/fr-ca/maps_mapsources.htm)