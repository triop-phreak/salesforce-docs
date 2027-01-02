---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fb2916d49936f9f7816b2548f89c250a03244a48ec9e9f13b0b71cda51082806
title: Zoom et panoramique sur des vues, et sélection de repères
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/inspectdata_pan_zoom.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/inspectdata_pan_zoom.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dade5406a6a21221bd9b6409130a8736ad070f67a0915008848658186ff642b6
description: Zoom, pan, and select marks in a view using the view toolbar.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Zoom et panoramique sur des vues, et sélection de repères

Dans le coin supérieur gauche d’une vue, la barre d’outils d’affichage vous permet d’effectuer un zoom avant ou arrière, ou un panoramique, sur la vue, et de sélectionner des repères de données.

![La barre d’outils d’affichage.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/viewtools_main.png)

## Afficher ou masquer la barre d’outils d’affichage

**Conseil :** si vous ne voyez pas la barre d’outils d’affichage dans Tableau Cloud ou Tableau Server, demandez au propriétaire du contenu de l’afficher à l’aide de ces instructions. Sinon [utilisez des raccourcis clavier](https://help.tableau.com/current/public/desktop/fr-ca/shortcut.htm#Shortcuts_marks) pour effectuer un zoom, effectuer un panoramique et sélectionner des repères.

Lorsque vous survolez une vue de carte, la barre d’outils d’affichage apparaît par défaut, mais vous pouvez modifier ce comportement. Pour plus d’informations, consultez [Personnaliser le mode d’interaction des utilisateurs avec votre carte](https://help.tableau.com/current/public/desktop/fr-ca/maps_customize_interaction.htm). Vous pouvez également afficher la barre d’outils dans d’autres types de vues, par exemple des nuage de points ou des boîtes à moustaches.

1. Si vous travaillez avec un tableau de bord, sélectionnez la zone sur laquelle vous souhaitez afficher ou masquer la barre d’outils.
2. Dans le menu supérieur, sélectionnez Feuille de calcul > Afficher la barre d’outils d’affichage. Sélectionnez ensuite l’une des options suivantes :
    
    - Automatique : La barre d’outils s’affiche uniquement lorsque vous survolez une vue de carte.
    - Afficher au survol : La barre d’outils s’affiche lorsque vous survolez un type de vue.
    - Masquer n’affiche pas la barre d’outils sur la vue sélectionnée. (Pour améliorer la facilité d’utilisation sur les appareils mobiles, une barre d’outils de la vue apparaît en cas d’interaction avec des vues déroulantes ou plusieurs sélections.)

**Conseil :** Dans Tableau Desktop, vous pouvez rapidement activer ou désactiver la barre d’outils. Cliquez à droite n’importe où dans une vue, et sélectionnez Afficher la barre d’outils d’affichage ou Masquer la barre d’outils d’affichage.

## Zoom et panoramique

La barre d’outils d’affichage fournit des commandes de zoom et un outil Panoramique permettant de visualiser différentes zones d’une vue zoomée.

### Zoom avant et arrière

Dans la barre d’outils d’affichage, cliquez sur le bouton Zoom avant ![Le bouton Effectuer un zoom avant.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/viewtools_zoomin.png) pour faire un zoom avant et sur le bouton Zoom arrière ![Le bouton Effectuer un zoom arrière.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/viewtools_zoomout.png) pour faire un zoom arrière.

Si la barre d’outils d’affichage est masquée, double-cliquez sur la vue pour effectuer un zoom avant et pour effectuer un zoom arrière, double-cliquez sur la vue en maintenant la touche Maj enfoncée.

### Zoom sur une zone spécifique

Pour faire un zoom sur une zone spécifique de la vue, cliquez sur le bouton Zone de zoom ![Le bouton de l’outil Zone de zoom.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/viewtools_zoomarea.png) dans la barre d’outils d’affichage, puis faites glisser dans la vue.

Si la barre d’outils d’affichage est masquée, maintenez enfoncées les touches Ctrl+Maj (Windows) ou Commande+Maj (macOS) pour utiliser l’outil Zone de zoom.

### Réinitialiser la vue

Après que vous avez effectué un zoom avant ou arrière, les axes de la vue sont fixés sur une plage spécifique. Pour réinitialiser rapidement les axes de manière à effectuer un zoom automatiquement sur toutes les données de la vue, effectuez l’une des procédures suivantes :

- Dans Tableau Desktop, cliquez sur le bouton de réinitialisation ![Le bouton de réinitialisation.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/viewtools_reset.png) dans la barre d’outils d’affichage.
- Dans Tableau Server ou Tableau Cloud, cliquez sur le bouton d’accueil du zoom ![Le bouton d’accueil du zoom.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/viewtools_reset_web.png) dans la barre d’outils d’affichage.

### Effectuer un panoramique sur une vue

Pour effectuer un panoramique, effectuez l’une des actions suivantes :

- Maintenez la touche Maj enfoncée, puis faites glisser vers la vue.
- Sur la barre d’outils d’affichage, survolez la flèche, sélectionnez l’outil Panoramique ![Le bouton de l’outil Panoramique.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/viewtools_pan2.png) puis faites glisser sur la vue.

## Sélectionner des repères

Sélectionnez des repères pour voir des informations les concernant dans les infobulles qui s’affichent. Vous pouvez également afficher rapidement les données sous-jacentes ou filtrer les repères sélectionnés dans une vue. Pour plus d’informations, consultez [Infobulles](https://help.tableau.com/current/public/desktop/fr-ca/view_parts.htm#Tooltips).

Lorsque vous sélectionnez manuellement des repères dans la vue, tous les autres repères sont estompés afin d’attirer l’attention sur la sélection. Votre sélection est enregistrée avec le classeur.

![Repères sélectionnés dans une vue avec d’autres repères sur la visualisation grisés.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/highlightaction3.png)

### Sélectionner des repères individuels ou multiples

Pour sélectionner un repère individuel, cliquez dessus. Pour ajouter plus de repères individuels à une sélection, maintenez la touche Ctrl (Windows) ou la touche Commande (macOS) enfoncée.

Pour sélectionner plusieurs repères à la fois, faites glisser sur la vue tout en utilisant les outils Sélection rectangulaire, Radial et Lasso dans la barre d’outils d’affichage.

### Faire des sélections rectangulaires

L’outil Sélection rectangulaire sélectionne les repères dans une forme rectangulaire. Pour utiliser l’outil Sélection rectangulaire, survolez la flèche dans la barre d’outils d’affichage, cliquez sur le bouton de l’outil Sélection rectangulaire ![Le bouton Outil Sélection rectangulaire.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/viewtools_rectanglebutton.png), puis faites glisser dans la vue.

**Remarque :** L’outil Sélection rectangulaire est l’outil par défaut activé dans la plupart des vues et il peut ne pas figurer dans la barre d’outils d’affichage. Dans ce cas, vous pouvez simplement faire glisser sur la vue pour utiliser l’outil de Sélection rectangulaire.

![La barre d’outils d’affichage mettant en surbrillance le bouton Outil Sélection rectangulaire.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/viewtools_rectangle.png)

### Faire des sélections radiales

L’outil Sélection radiale sélectionne les repères dans une zone circulaire. Pour utiliser l’outil Sélection radiale, survolez la flèche dans la barre d’outils d’affichage, cliquez sur le bouton de l’outil Sélection radiale ![Le bouton Outil Sélection radiale.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/viewtools_radialbutton.png), puis faites glisser dans la vue.

![La barre d’outils d’affichage mettant en surbrillance le bouton Outil Sélection radiale.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/viewtools_radial.png)

Vous pouvez également mesurer la distance dans une vue de carte à l’aide de l’outil Sélection radiale. Pour plus d’informations, consultez [Mesurer des distances entre des points de données et des lieux sur une carte](https://help.tableau.com/current/public/desktop/fr-ca/maps_measure_distance.htm).

### Faire des sélections au lasso

Avec l’outil Lasso, vous pouvez sélectionner plusieurs repères en dessinant leur contour à main levée. Cet outil est utile lorsque vous souhaitez inclure certains repères uniquement et en exclure d’autres autour.

Pour utiliser l’outil Lasso, survolez la flèche dans la barre d’outils d’affichage, cliquez sur le bouton de l’outil Lasso ![La barre d’outils d’affichage mettant en surbrillance le bouton Outil Lasso.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/viewtools_lassobutton.png), puis dessinez le contour à main levée autour des repères que vous souhaitez sélectionner.

![Le bouton Outil Lasso.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/viewtools_lasso.png)