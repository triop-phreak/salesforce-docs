---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b8384ad519bee573b03531fae327343f58b4427e38a78651a94e693f9a59174d
title: Descendre ou monter dans une hiérarchie de source de données multidimensionnelle
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/pro/desktop/buildmanual_multidimensional_drilldown.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/fr-ca/buildmanual_multidimensional_drilldown.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fd9f66f665c2e351cc8c2468e0557c931a9bd6232af6598024597b480e5fe5c9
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

Les hiérarchies apparaissent avec l’icône suivante dans le volet Données : ![cube\_hierarchy1.png](/tableau/next/fr-ca/pro/desktop/fr-ca/Img/cube_hierarchy1.png)

Vous pouvez voir un exemple d’une hiérarchie ci-dessous :

![Hiérarchie des catégories de produits agrandie avec les catégories de produits, les sous-catégories et les noms de produits.](/tableau/next/fr-ca/pro/desktop/fr-ca/Img/cube_hierarchy2.1.png)

**Remarque :** vous pouvez uniquement monter ou descendre dans des champs qui font partie d’une hiérarchie.

## Zoom arrière ou zoom avant sur **tous** les membres de dimension d’une hiérarchie

Pour effectuer un zoom avant ou un zoom arrière sur tous les membres de dimension d’une hiérarchie :

- Dans l’étagère Colonnes ou Lignes, ou dans la fiche Repères, cliquez sur le signe Plus (+) sur un champ pour un zoom avant, ou sur le signe Moins (-) pour un zoom arrière.
    
    ![ Montée et descente dans la hiérarchie de tous les membres de dimension d’une hiérarchie.](/tableau/next/fr-ca/pro/desktop/fr-ca/Img/cube_hierarchy5.gif)

## Zoom arrière ou zoom avant sur des membres de dimension **individuels** d’une hiérarchie

Pour effectuer un zoom avant ou un zoom arrière sur des membres de dimension individuels d’une hiérarchie :

- Faites un clic droit sur un en-tête de table et sélectionnez Descendre dans la hiérarchie ou Monter dans la hiérarchie .
    
    ![Montée et descente dans la hiérarchie des membres de dimension individuels d’une hiérarchie.](/tableau/next/fr-ca/pro/desktop/fr-ca/Img/cube_hierarchy6.gif)
    
    Cette technique, appelée le zoom avant non uniforme, vous permet d’afficher uniquement les membres d’intérêt et non tous les membres d’un niveau donné.
    
    Par exemple, vous pouvez voir la différence entre un zoom avant pour tous les membres de dimension et un zoom avant pour les membres de dimension individuels ci-dessous.
    
    **Membres de dimension individuels : Vélos**
    
    ![Une table affichant les montants des ventes classés par catégories et par sous-catégories de produits.](/tableau/next/fr-ca/pro/desktop/fr-ca/Img/cube_hierarchy3.png)
    
    **Tous les membres de dimension**
    
    ![Une table montrant les montants des ventes classés par sous-catégories de produits.](/tableau/next/fr-ca/pro/desktop/fr-ca/Img/cube_hierarchy4.png)

Il est intéressant d’utiliser un zoom avant non uniforme lorsque la hiérarchie de votre source de données est décalée (disposition asymétrique). Vous pouvez également afficher les enfants des membres d’intérêt uniquement.

**Remarque :** le zoom avant et le zoom arrière entraînent un filtrage des données.