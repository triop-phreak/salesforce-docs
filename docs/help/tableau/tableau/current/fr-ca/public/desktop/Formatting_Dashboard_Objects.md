---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a6a64cd4fdf27eb63d9b41a29ba05de9f2d314a382672a336470de0c4bc35135
title: Mettre en forme les objets de tableau de bord
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/Formatting_Dashboard_Objects.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/Formatting_Dashboard_Objects.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a5e163229fb9bb5539a0fa087d7ec4132634d90c84727158fa7a540387f65fc8
description: Format dashboard objects with padding, borders, background shading, and rounded corners.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Mettre en forme les objets de tableau de bord

Vous pouvez mettre en forme vos objets de tableau de bord afin de donner un aspect moderne et épuré à vos tableaux de bord. Utilisez une marge pour ajouter des espaces blancs à l’intérieur et autour de vos objets de tableau de bord. Utilisez des bordures et des trames de fond pour différencier et regrouper les éléments connexes, ce qui facilite la navigation dans votre tableau de bord. À partir de Tableau 2026.1, vous pouvez utiliser le paramètre Rayon des coins pour appliquer des angles arrondis à des éléments individuels, comme les feuilles de calcul, les zones de texte et les images.

![Un objet de tableau de bord auquel sont appliqués des coins arrondis. A : Le rayon des coins supérieur gauche et supérieur droit est défini sur 12 et le rayon des coins inférieur gauche et inférieur droit est défini sur 0. B : Tous les coins égaux et définis sur 12. C : Tous les coins égaux et définis sur 300.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/formatting_roundedcorners.png)  
Un objet de tableau de bord auquel sont appliqués des coins arrondis.  
**A :** Le rayon des coins supérieur gauche et supérieur droit est défini sur 12 et le rayon des coins inférieur gauche et inférieur droit est défini sur 0. **B** : Tous les coins égaux et définis sur 12. **C** : Tous les coins égaux et définis sur 300.

![Remplissage, bordures et couleurs d’arrière-plan autour des conteneurs du tableau de bord.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/dashboard_spacing_concepts.png)  
Un objet de tableau de bord avec une bordure et un remplissage.  
**A** : Remplissage externe, **B** : Bordure bleue, **C** : Remplissage interne avec arrière-plan (ombrage) bleu clair appliqué.  

## Arrondir les angles d’un élément de tableau de bord

1. Ouvrez un tableau de bord dans Tableau. Si vous utilisez Tableau Desktop, assurez-vous d’utiliser la version 2026.1 de Tableau, ou une version ultérieure.
2. Sélectionnez l’objet de tableau de bord que vous souhaitez mettre en forme.
3. Dans le volet Disposition, repérez les paramètres de Rayon d’angle.

Développez le menu déroulant et entrez une valeur de rayon d’angle ou utilisez les flèches pour augmenter ou diminuer les valeurs.

- Pour arrondir également tous les coins, sélectionnez Tous les coins égaux.
- Pour spécifier des valeurs différentes pour chaque coin, désélectionnez l’option Tous les coins égaux et saisissez des valeurs individuelles pour les coins supérieur gauche, supérieur droit, inférieur gauche et inférieur droit.  
      
    ![Le menu déroulant Rayon d’angle avec des options permettant de modifier les valeurs en haut à gauche, en haut à droite, en bas à gauche, en bas à droite ou de garder tous les coins égaux.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/formatting_cornerradiusmenu.png)
    
    Tableau découpe le contenu de l’objet afin qu’il apparaisse à l’intérieur des coins arrondis, garantissant ainsi une apparence soignée.

### Conseils de conception pour les coins arrondis

- **Privilégiez la simplicité** : pour la plupart des tableaux de bord, il est préférable d’utiliser le même rayon d’angle modéré pour tous les objets.
- **Vérifiez vos conteneurs** : les éléments situés à l’intérieur de conteneurs verticaux ou horizontaux ne sont pas coupés par les coins arrondis du conteneur. Appliquez l’arrondi directement aux éléments individuels situés à l’intérieur du conteneur.
- **Ajoutez une marge interne au contenu découpé** : si les coins arrondis entraînent le rognage d’une trop grande partie du contenu, vous pouvez ajouter une marge interne pour récupérer de l’espace.
- **Privilégiez le style au niveau du tableau de bord :** utilisez le menu de mise en forme du tableau de bord plutôt que le style au niveau de l’objet. Cette approche offre une présentation plus nette et plus unifiée sur l’intégralité de votre modèle.
- **Vérifiez vos exportations** : lorsque vous exportez votre tableau de bord au format PDF ou sous forme d’image, vérifiez que les coins arrondis correspondent à ce qui apparaît dans le navigateur ou sur le bureau.

## Ajouter une marge à un élément de tableau de bord

La marge externe crée de l’espace entre les objets du tableau de bord pour séparer plus clairement vos visualisations et réduire l’encombrement du tableau de bord.

La marge interne crée un espace entre la bordure du conteneur et la visualisation, ce qui permet de s’assurer que les repères ne soient pas coupés ou masqués par la bordure.

1. Ouvrez un tableau de bord dans Tableau.
2. Sélectionnez l’objet de tableau de bord que vous souhaitez modifier.
3. Dans le volet Disposition, repérez les paramètres Marge externe et Marge interne.
4. Entrez une valeur pour la marge ou utilisez les flèches pour augmenter ou diminuer les valeurs.

- Pour définir la même marge de tous les côtés, développez le menu déroulant et sélectionnez Tous les côtés égaux.
- Pour spécifier des valeurs différentes pour chaque côté, désélectionnez Tous les côtés égaux et entrez des valeurs individuelles pour les côtés supérieur, inférieur, gauche et droit.  
    ![Un menu de remplissage externe avec une case à cocher Tous les côtés égaux et des champs de saisie numérique pour le remplissage supérieur, inférieur, gauche et droit.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/formatting_paddingsettings.png)

### Conseils de conception pour espacer les éléments de votre tableau de bord

- **Personnalisez le remplissage latéral pour plus de précision :** décochez la case Tous les côtés égaux pour ajuster le remplissage d’un seul côté, vous permettant d’aligner les objets avec une précision parfaite.
- **Éliminez les espaces pour les conceptions homogène** : réglez le remplissage externe sur zéro pour les éléments adjacents afin de créer un aspect unifié et continu entre les éléments de la disposition.

![](/tableau/current/fr-ca/public/desktop/fr-ca/Img/formatting_innerpadding0.png)  
Remplissage interne défini sur 0.  

![Objet de tableau de bord avec remplissage interne défini sur 50.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/formatting_innerpadding20_299x390.png)  
Remplissage interne défini sur 50.

![Objets de tableau de bord juxtaposés avec remplissage externe défini sur 0.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/formatting_outerpadding0.png)  
Remplissage externe défini sur 0 sur tous les côtés pour les deux objets de tableau de bord.

![Remplissage externe défini sur 20 sur tous les côtés pour les deux objets de tableau de bord.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/formatting_outerpadding20_-_Copy.png)  
Remplissage externe défini sur 20 sur tous les côtés pour les deux objets de tableau de bord.

## Ajouter des bordures et des trames de fond à un élément de tableau de bord

Un remplissage permet de disposer précisément les éléments sur le tableau de bord, tandis que les bordures et les couleurs d’arrière-plan aident à les faire ressortir.

**Remarque :** Si vous ne modifiez pas la bordure ou la couleur d’arrière-plan d’un élément de tableau de bord particulier, modifiez sa [mise en forme au niveau de la feuille de calcul](https://help.tableau.com/v0.0/pro/desktop/fr-ca/formatting_worksheet.htm).

1. Ouvrez un tableau de bord dans Tableau.
2. Sélectionnez l’objet de tableau de bord que vous souhaitez modifier.
3. Dans le volet Disposition, repérez les paramètres de bordure et d’arrière-plan.
    
    - Sélectionnez le style, l’épaisseur et la couleur de bordure souhaités.
    - Sélectionnez la couleur d’arrière-plan et l’opacité souhaitées.
    
    ![Option de mise en forme de la disposition du tableau de bord pour la bordure et l’arrière-plan.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/formatting_dashboard_border_background.png)
    
    Pour en savoir plus sur le dimensionnement de vos objets de tableau de bord et la création d’un tableau de bord soigné et professionnel, consultez [Dimensionner et organiser votre tableau de bord.](https://help.tableau.com/v0.0/pro/desktop/fr-ca/dashboards_organize_floatingandtiled.htm)