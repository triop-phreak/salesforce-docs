---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 82e3ef5239751f8ea35f02909174f596ffaa518ba0de6b7617602594c9f958f1
title: Cartes montrant la densité ou les tendances
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/maps_howto_heatmap.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/maps_howto_heatmap.htm
source_site: help.tableau.com
content_type: documentation
content_hash: aa15ff8bc17999c39acd792c4a4a0217f194aad51e3fa1b92fe0a96cfe2ee303
description: Create density maps (heatmaps) that reveal concentration of overlapping marks.
---
[Passer au contenu principal](#main-content)

# Créer des cartes de chaleur montrant les tendances ou la densité dans Tableau

Vous pouvez créer des cartes dans Tableau pour révéler les tendances ou les concentrations relatives qui pourraient sinon être masquées en raison d’un chevauchement de repères sur une carte. Un type de carte courant pour cela est une carte de densité, également appelée carte de chaleur. Tableau crée une carte de chaleur en regroupant des repères qui se chevauchent et en leur attribuant des codes de couleur basés sur le nombre de repères dans le groupe.

Les cartes de densité vous aident à identifier les lieux avec des nombres plus élevés ou plus faibles de points de données. Elles sont particulièrement efficaces lorsque vous travaillez avec un ensemble de données contenant de nombreux points de données où il existe un chevauchement important entre les repères sur la carte.

## Votre source de données

Pour créer une carte de densité, votre source de données doit contenir une géométrie de point, des coordonnées de latitude et de longitude ou des noms de lieu (s’ils sont reconnus comme noms de lieu par Tableau).

Tableau peut reconnaître les noms des lieux et créer une carte de densité en utilisant les localisations de points attribués par les localisations de géocodage Tableau. Par contre les cartes de densité sont plus efficaces lorsque les données de lieux sont très précises, par exemple les coordonnées de lieux dans un espace limité. Les repères de densité fonctionnent de manière optimale là où les localisations spécifiques changent de manière continue et fluide dans l’espace, plutôt que des valeurs limitées à des emplacements discrets tels qu’un district ou un quartier.

## Blocs de création de cartes de base :

<table style="margin-left: 0;margin-right: auto; background-color: #ebebeb"><colgroup><col><col></colgroup><tbody><tr><td><b>Étagère Colonnes</b>&nbsp;:</td><td><i>Longitude</i> (dimension continue, rôle géographique Longitude attribué)</td></tr><tr><td><b>Étagère Lignes&nbsp;</b>:</td><td><i>Latitude</i> (dimension continue, rôle géographique Latitude attribué)</td></tr><tr><td><b>Détails :</b></td><td>Un ou plusieurs champs avec de nombreux points de données sous-jacents</td></tr><tr><td><b>Type de repère&nbsp;</b>:</td><td><i>Densité</i></td></tr></tbody></table>

## Créer la carte

Vous pouvez choisir Densité dans le menu déroulant Type de repère, et Tableau calculera une surface de densité sur votre vue. La surface de densité est recalculée à mesure que vous effectuez un zoom ou que vous filtrez les données sur les repères restants. Si vous utilisez la vue Pages ou une vue en série de petits graphiques, la densité est calculée pour le domaine entier de données à des fins d’analyse comparative.

Pour suivre cet exemple, téléchargez [Exemple de classeur avec création de cartes de chaleur dans Tableau](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/heatmap_taxi_howto/TaxiPickups) (cliquez sur Télécharger dans le coin supérieur droit), et ouvrez-le dans Tableau Desktop.

1. Ouvrez une nouvelle feuille de calcul et connectez-vous à votre source de données.
    
    Dans la source de données, ces champs sont appelés« Pickup Latitude » (Latitude du lieu de prise en charge) et « Pickup Longitude » (Longitude du lieu de prise en charge). Vérifiez que le rôle géographique Pickup Latitude est affecté au champ Latitude, et le rôle géographique Pickup Longitude au champ Longitude.
    
    Pour plus d’informations, consultez [Attribuer un rôle géographique à un champ](https://help.tableau.com/current/pro/desktop/fr-fr/maps_geographicroles.htm#AssignRole).
2. Dans le volet Données, sélectionnez Pickup Latitude and Pickup Longitude et faites-les glisser sur l’espace de travail.
    
    Les champs Latitude et Longitude sont ajoutés aux étagères Colonnes et Lignes, et une carte comportant un point de données est créée.
    
    ![Un petit point de données bleu sur New York City. Zoom arrière sur la carte pour montrer plusieurs États de la côte Est.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/maps_density_avg.png)
3. Ajoutons maintenant des repères distincts à la vue. Cliquez avec le bouton droit (Contrôle-clic sur Mac) sur ID et faites-le glisser sur Détails sur la fiche Repères. Étant donné que chaque lieu de prise en charge a son propre ID, les repères sont divisés et chaque lieu de prise en charge se différencie d’un autre sur notre carte.
    
    Un avertissement vous informe que le champ ajouté peut contenir plus du maximum recommandé de 1000. Sélectionnez Ajouter tous les membres.
    
    ![Une carte de densité.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/density_ID.png)
    
    La carte est mise à jour de manière à afficher les repères pour chaque lieu de prise en charge dans votre source de données. Étant donné que tous les lieux se trouvent dans Manhattan, la carte effectue un zoom pour se centrer sur Manhattan, New York City.
    
    **Remarque** : vous devrez peut-être filtrer certains points de données dans votre vue pour créer le niveau de zoom souhaité.
4. Sur la fiche Repères, modifiez le type de repère sur Densité en sélectionnant le menu déroulant à droite de l’option Automatique et sélectionnez Densité.  
    ![Liste déroulante des types de repères affichant une table des types de repères, des options automatiques jusqu’aux options spécialisées telles que la barre, la ligne, l’aire, etc.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/marktypes_3.png)
5. Votre carte de densité de base est créée.  
    ![Carte de densité bleue des prises en charge des taxis à Manhattan.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/maps_density_density.png)  
    Vous pouvez voir que le centre-ville est le lieu le plus populaire pour les prises en charge des taxis en octobre, même si vous pouvez ajuster le focus plus précisément à l’aide de l’outil de zoom. La densité est recalculée à chaque fois que vous effectuez un zoom avant ou arrière.
    
    Vous pouvez sélectionner un point de données individuel n’importe où dans votre carte de densité. La taille (10 pixels) et la couleur (bleu) sont appliquées par défaut à ces repères. La taille et la couleur ne sont ajustables dans le cas des repères sous-jacents.  
    ![Une carte de Manhattan affichant une carte de densité des stations de taxis.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/maps_density_identifyPoint.png)
    
    Zoomez sur la carte pour analyser vos données. Sélection, infobulles, étiquettes et survol de tout le travail en fonction des repères dans le zoom de la vue. Les cartes de densité n’ont pas d’affichage fixe ou constant, et sont toujours recalculées lorsque vous faites un zoom.

## Ajuster l’apparence  

Vous pouvez ajuster la couleur, l’intensité et la taille de vos marques pour vous aider à analyser les données sur votre carte de densité.  

**Couleur** : ajustez les couleurs de votre carte de densité en sélectionnant Couleur dans la fiche Repères. Choisissez parmi dix palettes de couleurs de densité ou toute palette de couleurs existante. Les palettes de couleurs de densité sont conçues pour travailler sur des cartes de base claires ou sombres.

![Liste déroulante de la palette de couleurs affichant les palettes de couleurs de densité.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/maps_density_color.png)

**Remarque :** si votre source de données contient des valeurs négatives, ces dernières apparaîtront également lorsqu’un champ de mesure est ajouté à Couleur. Utilisez une palette de couleurs divergentes pour créer une distinction claire entre les valeurs positives et négatives.

Intensité : Dans le menu Couleur, utilisez le curseur Intensité pour augmenter ou diminuer l’intensité de votre carte. Par exemple, augmenter l’intensité, ou l’éclat, diminue les points de « chaleur max » dans vos données, si bien que davantage de points s’affichent.

Dans l’image suivante, la carte de faible intensité est définie à 50 % et la carte de haute intensité à 75 %.  
![Deux cartes de densité côte à côte : une à faible intensité et une à forte intensité.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/maps_density_intensity.png)  

**Taille** : vous pouvez utiliser l’étagère Taille pour ajuster la taille des repères de densité. Cliquez sur le repère Taille pour afficher le curseur de taille. Utilisez le curseur pour augmenter ou diminuer la taille en fonction de la taille du groupe Repères constituant votre carte de chaleur.