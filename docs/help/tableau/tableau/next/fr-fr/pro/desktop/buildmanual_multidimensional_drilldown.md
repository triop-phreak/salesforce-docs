---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c4dcfec5689d44fdb61c1dc99d02095ba98ac933ba9b9d3b8fa2637ce777bf68
title: Descendre ou monter dans une hiérarchie de source de données de type cube
collection: tableau
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/next/fr-fr/pro/desktop/buildmanual_multidimensional_drilldown.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/fr-fr/buildmanual_multidimensional_drilldown.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c398d325487b2fd83346f0e5d341b38b2f4bea96143e269b8022ec8be8c8a769
description: Drill up and down through cube data source hierarchies to navigate levels of detail.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Descendre ou monter dans une hiérarchie de source de données de type cube

**Remarque** : ce qui suit ne s’applique qu’à certaines sources de données de type cube.

Les source de données (cube ) multidimensionnelles contiennent des hiérarchies. Descendre ou monter dans les hiérarchies est l’une des façons les plus utiles de naviguer dans ces dernières. Par exemple, si vous examinez le total des ventes pour différentes années, vous pouvez alors descendre dans la hiérarchie et observer les ventes pour tous les mois d’une année. Ou, si vous examinez le total des ventes pour tous les mois, vous pouvez alors monter dans la hiérarchie et afficher les ventes pour chaque année.

## Hiérarchies dans les sources de données de type cube

**Lorsque vous êtes connecté à des sources de données de type cube, vous ne pouvez pas créer ni personnaliser des hiérarchies dans Tableau**. Les hiérarchies doivent être créées dans le cube **avant** que vous vous y connectiez dans Tableau.

Les hiérarchies apparaissent avec l’icône suivante dans le volet Données : ![cube\_hierarchy1.png](/tableau/next/fr-fr/pro/desktop/fr-fr/Img/cube_hierarchy1.png)

Vous pouvez voir un exemple d’une hiérarchie ci-dessous :

![Hiérarchie des catégories de produits développée avec catégories de produits, sous-catégories et noms de produits.](/tableau/next/fr-fr/pro/desktop/fr-fr/Img/cube_hierarchy2.1.png)

**Remarque** : vous pouvez uniquement monter ou descendre dans des champs qui font partie d’une hiérarchie.

## Zoom arrière ou zoom avant sur **tous** les membres de dimension d’une hiérarchie

Pour effectuer un zoom avant ou un zoom arrière sur tous les membres de dimension d’une hiérarchie :

- Dans l’étagère Colonnes ou Lignes, ou dans la fiche Repères, cliquez sur le signe Plus (+) sur un champ pour un zoom avant, ou sur le signe Moins (-) pour un zoom arrière.
    
    ![ Zoom arrière ou zoom avant sur tous les membres de dimension dans une hiérarchie.](/tableau/next/fr-fr/pro/desktop/fr-fr/Img/cube_hierarchy5.gif)

## Zoom arrière ou zoom avant sur des membres de dimension **individuels** d’une hiérarchie

Pour effectuer un zoom avant ou un zoom arrière sur des membres de dimension individuels d’une hiérarchie :

- Faites un clic droit sur un en-tête de table et sélectionnez Descendre dans la hiérarchie ou Monter dans la hiérarchie .
    
    ![Zoom avant ou zoom arrière sur des membres de dimension individuels dans une hiérarchie.](/tableau/next/fr-fr/pro/desktop/fr-fr/Img/cube_hierarchy6.gif)
    
    Cette technique, appelée le zoom avant non uniforme, vous permet d’afficher uniquement les membres d’intérêt et non tous les membres d’un niveau donné.
    
    Par exemple, vous pouvez voir la différence entre un zoom avant pour tous les membres de dimension et un zoom avant pour les membres de dimension individuels ci-dessous.
    
    **Membres de dimension individuels : Vélos**
    
    ![Une table affichant les montants des ventes classés par catégories et sous-catégories de produits.](/tableau/next/fr-fr/pro/desktop/fr-fr/Img/cube_hierarchy3.png)
    
    **Tous les membres de dimension**
    
    ![Une table affichant les montants des ventes classés par sous-catégories de produits.](/tableau/next/fr-fr/pro/desktop/fr-fr/Img/cube_hierarchy4.png)

Il est intéressant d’utiliser un zoom avant non uniforme lorsque la hiérarchie de votre source de données est décalée (disposition asymétrique). Vous pouvez également afficher les enfants des membres d’intérêt uniquement.

**Remarque** : le zoom avant et le zoom arrière entraîne un filtrage des données.