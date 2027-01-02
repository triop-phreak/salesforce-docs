---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3e184a887121e37117e29dbd41bf2321b4b5729f83ad4a227a16e3c4783cc21f
title: Ajout d’annotations
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/annotations_annotations_add.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/annotations_annotations_add.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c7d6381dbc1a2c5ffed809d1a2003f106d2f9bc2a6b30599b64b980ea9b7005b
description: Add, edit, and format annotations to call out specific marks, points, or areas in a visualization.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Ajout d’annotations

Vous pouvez ajouter des annotations à une visualisation pour appeler un repère spécifique, un point spécifique, par exemple un emplacement sur une carte, ou une zone, par exemple un groupement de repères en points.

**Remarque :** dans la création Web, vous pouvez créer et supprimer des annotations en faisant un clic droit sur la vue (dans une feuille de calcul ou un tableau de bord), puis en sélectionnant un point ou une annotation de repère. Faites un nouveau clic droit sur l’annotation pour modifier ou supprimer l’annotation. La mise en forme et le déplacement d’annotations ne sont pas pris en charge actuellement en ligne.

Pour ajouter et formater d’autres éléments de texte sur une visualisation, consultez [Mettre en forme des parties individuelles de la vue](https://help.tableau.com/current/public/desktop/fr-ca/formatting_specific_titlecaption.htm).

## Ajouter une annotation

Pour ajouter une annotation à votre visualisation :

1. Dans une feuille de calcul, faites un clic droit (contrôle+clic sur un Mac) sur un point de données ou un emplacement sur une visualisation là où vous souhaitez ajouter une annotation et sélectionnez Annoter, puis sélectionnez le type d’annotation que vous souhaitez ajouter.
    
    Il existe trois types d’annotations dans Tableau :
    
    - Repère : sélectionnez cette option pour ajouter une annotation associée au repère sélectionné. Cette option est disponible uniquement si un point de données (repère) est sélectionné.
    - Point : sélectionnez cette option pour annoter un point spécifique de la vue.
    - Zone : sélectionnez cette option pour annoter une zone de la visualisation telle qu’un groupement de valeurs atypiques ou une région ciblée.
2. Dans la boîte de dialogue Modifier l’annotation qui s’ouvre, saisissez le texte que vous souhaitez afficher dans l’annotation.  
      
    Utilisez le menu Insérer pour insérer des variables dynamiques dans le texte de l’annotation. Par exemple, l’annotation peut afficher des valeurs de données qui sont mises à jour au fur et à mesure que les données sous-jacentes sont modifiées. Les variables dynamiques disponibles dépendent de l’élément annoté (un repère, un point ou une zone).
3. Lorsque vous avez terminé, cliquez sur OK.
    
    La visualisation se met à jour avec votre annotation.
    
    ![Le processus d’annotation d’un repère.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/annotate1.gif)

## Modifier une annotation

Pour modifier une annotation :

1. Faites un clic droit (contrôle+clic sur un Mac) sur l’annotation dans la visualisation, puis sélectionnez Modifier.
2. Dans la boîte de dialogue Modifier l’annotation qui s’ouvre, modifiez le texte de l’annotation, puis cliquez sur **OK**.
    
    ![Le processus de modification de l’annotation d’un repère.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/annotate2.gif)

## Réarranger une annotation

Après avoir ajouté une annotation, vous pouvez la déplacer, la redimensionner, ajuster la ligne et déplacer le texte. Chaque type d’annotation peut être réorganisé et modifié de différentes façons. Cette section traite de la manière de réorganiser, redimensionner et modifier chaque type d’annotation.

Annotations de repères

Lorsque vous sélectionnez une annotation de repère, le corps et la ligne sont sélectionnés et plusieurs poignées de redimensionnement apparaissent. Utilisez ces poignées pour redimensionner le corps et la ligne.

![Repère de redimensionnement sur l’encadré sélectionné.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/resize_mark1.png)

#### Pour repositionner le corps

- Cliquez sur le corps de l’annotation sélectionnée et faites-le glisser vers son nouvel emplacement.
    
    ![Repère de redimensionnement sur l’encadré sélectionné.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/resize_mark2.png)

#### Pour redimensionner le corps

- Cliquez sur la poignée de redimensionnement du corps et faites-la glisser vers la gauche et la droite. Le texte et la hauteur sont automatiquement ajustés pour s’adapter à la largeur du corps.
    
    ![Icône de la poignée de redimensionnement de l’encadré sur l’encadré sélectionné, avec l’option de redimensionnement de l’encadré vers la gauche ou la droite.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/resize_mark4.png)

#### Pour redimensionner la ligne

- Cliquez sur la poignée de redimensionnement de la ligne et faites-la glisser ![Icône de poignée du texte.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/resize_mark5.png)
    
    ![Une encadré sélectionné en cours de redimensionnement.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/resize_mark6.png)

Annotations de points

Une annotation de point marque un point spécifique de la vue comme une ligne de référence ou une valeur de l’axe. Les annotations de points s’affichent sous la forme d’un texte avec une ligne. Lorsque vous sélectionnez une annotation de point, plusieurs poignées de redimensionnement apparaissent. Utilisez ces poignées pour repositionner et redimensionner le corps et la ligne.

![Une visualisation avec un encadré d’annotation de points.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/resize_point1.png)

#### Pour repositionner le corps :

- Cliquez sur le corps de l’annotation sélectionnée et faites-le glisser vers son nouvel emplacement. Tandis que vous déplacez le corps, la ligne est automatiquement redimensionnée de manière à continuer de pointer vers le point spécifique que vous avez sélectionné.
    
    ![Icônes repositionnant le corps d’un encadré.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/resize_point2.png)

#### Pour redimensionner le corps :

- Cliquez sur les poignées de redimensionnement du corps ![Icône de poignée de redimensionnement de l’encadré.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/resize_mark3.png) et faites-les glisser vers la gauche et la droite. Le texte et la hauteur sont automatiquement ajustés pour s’adapter à la largeur du corps.
    
    ![Une zone de texte dont le corps est redimensionné.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/resize_point3.png)

#### Pour déplacer la limite de la ligne :

- Cliquez et faites glisser l’extrémité de la ligne ![Icône de poignée de redimensionnement de l’encadré.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/resize_mark3.png) afin qu’elle pointe vers un nouvel emplacement.
    
    ![Une zone de texte redimensionnée avec le point de fin de ligne. ](/tableau/current/fr-ca/public/desktop/fr-ca/Img/resize_point4.png)

Annotations de zones

Une annotation de zone permet de mettre en évidence une zone de la vue ou d’attirer l’attention sur elle. Les annotations de zones ne sont pas associées à un repère en particulier. En réalité, ces annotations sont généralement utilisées pour attirer l’attention sur plusieurs repères. Lorsque vous sélectionnez une annotation de zone, plusieurs poignées de redimensionnement et deux poignées de texte apparaissent. Utilisez ces poignées pour repositionner et redimensionner l’encadré et le texte qu’il contient.

![Un nuage de points avec un encadré rouge qui met en surbrillance un groupement de points de données.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/resize_area1.png)

#### Pour repositionner l’encadré

- Cliquez sur l’encadré de l’annotation sélectionnée et faites-le glisser vers son nouvel emplacement.

![Un diagramme d’une annotation de zone mettant en surbrillance un groupement de points de données.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/resize_area2.png)

#### Pour redimensionner l’encadré

- Cliquez sur l’une des poignées de redimensionnement de l’encadré et faites-la glisser ![Icône de poignée de redimensionnement de l’encadré.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/resize_mark3.png)

![Un nuage de points avec un encadré rouge qui met en surbrillance un groupement de points de données, et l’encadré redimensionné dans le coin inférieur droit.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/resize_area3.png)

#### Pour repositionner le texte

- Cliquez sur la poignée pour centrer le texte ![Icône de poignée du texte.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/resize_mark5.png) et faites-le glisser vers un nouvel emplacement.

![Un nuage de points avec un encadré rouge qui met en surbrillance un groupement de points de données, avec des points sur l’encadré montrant où vous pouvez faire glisser pour redimensionner.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/resize_area4.png)

#### Pour modifier la largeur du texte

- Cliquez sur la poignée de texte de droite ![Icône de poignée du texte.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/resize_mark5.png) et faites-la glisser vers la gauche et la droite. La hauteur du texte est automatiquement ajustée pour s’adapter à la largeur.

![Un nuage de points avec un encadré rouge qui met en surbrillance un groupement de points de données et un encadré de titre qui est déplacé vers la droite pour être redimensionné.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/resize_area5.png)

## Mettre en forme les annotations

Vous pouvez modifier le texte, le corps et la ligne d’une annotation. Par exemple, vous pouvez indiquer si le corps doit s’afficher sous la forme d’un encadré, d’un bord ou s’il ne doit pas s’afficher pas du tout. Vous pouvez également indiquer si les lignes des annotations de point ou de repère se terminent par une flèche, un point ou une simple ligne.

**Pour mettre en forme les annotations :**

1. Sélectionnez une ou plusieurs annotations, cliquez avec le bouton droit de la souris (Contrôle+clic sur Mac) sur l’une des annotations sélectionnées, puis choisissez Mettre en forme.
    
    Le volet de mise en forme s’ouvre sur le côté gauche de l’espace de travail, au-dessus du volet **Données**.
2. Dans le volet de mise en forme, utilisez les menus déroulants pour définir les propriétés de la police, l’alignement du texte, le style de ligne et la trame de fond.
    
    ![Le processus de modification de l’annotation d’un repère.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/annotate3.gif)

## Supprimer une annotation

Pour supprimer des annotations de la visualisation :

1. Sélectionnez une ou plusieurs annotations dans la visualisation.
2. Faites un clic droit (Contrôle+clic sur Mac) sur l’une des annotations sélectionnées et choisissez Supprimer.

## Voir également

[Afficher, masquer et formater les étiquettes de repère](https://help.tableau.com/current/public/desktop/fr-ca/annotations_marklabels_showhideworksheet.htm)