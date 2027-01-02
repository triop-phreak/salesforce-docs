---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8218a5218f4508e6ff14a1cffe5862415ad8ab1e82f95edcabbcfb3388b727e4
title: Descendre ou monter dans une hiérarchie de source de données multidimensionnelle
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/buildmanual_multidimensional_drilldown.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/buildmanual_multidimensional_drilldown.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2adfd4025aee8551adb6c90fa7a3954569ea31f1b1a1f3bb5a80ea3d21bfcb4d
description: Drill up and down through cube data source hierarchies to navigate levels of detail.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Descendre ou monter dans une hiérarchie de source de données multidimensionnelle

**Remarque :** ce qui suit ne s’applique qu’à certaines sources de données multidimensionnelles.

Les source de données multidimensionnelles contiennent des hiérarchies. Descendre ou monter dans les hiérarchies est l’une des façons les plus utiles de naviguer dans ces dernières. Par exemple, si vous examinez le total des ventes pour différentes années, vous pouvez alors descendre dans la hiérarchie et observer les ventes pour tous les mois d’une année. Ou, si vous examinez le total des ventes pour tous les mois, vous pouvez alors monter dans la hiérarchie et afficher les ventes pour chaque année.

## Hiérarchies dans les sources de données multidimensionnelles

**Lorsque vous êtes connecté à des sources de données multidimensionnelles, vous ne pouvez pas créer ni personnaliser des hiérarchies dans Tableau**. Les hiérarchies doivent être créées dans le cube (multidimensionnel) **avant** que vous vous y connectiez dans Tableau.

Les hiérarchies apparaissent avec l’icône suivante dans le volet Données : ![cube\_hierarchy1.png](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/cube_hierarchy1.png)

Vous pouvez voir un exemple d’une hiérarchie ci-dessous :

![Hiérarchie des catégories de produits agrandie avec les catégories de produits, les sous-catégories et les noms de produits.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/cube_hierarchy2.1.png)

**Remarque :** vous pouvez uniquement monter ou descendre dans des champs qui font partie d’une hiérarchie.

## Zoom arrière ou zoom avant sur **tous** les membres de dimension d’une hiérarchie

Pour effectuer un zoom avant ou un zoom arrière sur tous les membres de dimension d’une hiérarchie :

- Dans l’étagère Colonnes ou Lignes, ou dans la fiche Repères, cliquez sur le signe Plus (+) sur un champ pour un zoom avant, ou sur le signe Moins (-) pour un zoom arrière.
    
    ![ Montée et descente dans la hiérarchie de tous les membres de dimension d’une hiérarchie.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/cube_hierarchy5.gif)

## Zoom arrière ou zoom avant sur des membres de dimension **individuels** d’une hiérarchie

Pour effectuer un zoom avant ou un zoom arrière sur des membres de dimension individuels d’une hiérarchie :

- Faites un clic droit sur un en-tête de table et sélectionnez Descendre dans la hiérarchie ou Monter dans la hiérarchie .
    
    ![Montée et descente dans la hiérarchie des membres de dimension individuels d’une hiérarchie.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/cube_hierarchy6.gif)
    
    Cette technique, appelée le zoom avant non uniforme, vous permet d’afficher uniquement les membres d’intérêt et non tous les membres d’un niveau donné.
    
    Par exemple, vous pouvez voir la différence entre un zoom avant pour tous les membres de dimension et un zoom avant pour les membres de dimension individuels ci-dessous.
    
    **Membres de dimension individuels : Vélos**
    
    ![Une table affichant les montants des ventes classés par catégories et par sous-catégories de produits.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/cube_hierarchy3.png)
    
    **Tous les membres de dimension**
    
    ![Une table montrant les montants des ventes classés par sous-catégories de produits.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/cube_hierarchy4.png)

Il est intéressant d’utiliser un zoom avant non uniforme lorsque la hiérarchie de votre source de données est décalée (disposition asymétrique). Vous pouvez également afficher les enfants des membres d’intérêt uniquement.

**Remarque :** le zoom avant et le zoom arrière entraînent un filtrage des données.