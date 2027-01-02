---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4d5448e09552d531c783008ad24dd608b024188e141c18ca1ee279556ec483ee
title: Utiliser la visibilité dynamique de zone
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/dynamic_zone_visibility.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/dynamic_zone_visibility.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 438670472f2437edfe2a407ef2f9dcd70ab5662345a8b351d058ddbda5e6c8e0
description: Use Dynamic Zone Visibility to show or hide dashboard zones based on a field or parameter value.
products:
  - Tableau Cloud
  - Tableau Server
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Utiliser la visibilité dynamique de zone

L’espace du tableau de bord est précieux, en particulier lorsque vous souhaitez révéler progressivement des informations sur les données. Avec la fonctionnalité Visibilité dynamique de zone, vous pouvez masquer ou afficher des zones (éléments de tableau de bord en sections ou flottants) en fonction de la valeur d’un champ ou d’un paramètre. Au fur et à mesure que vous interagissez, des zones de votre tableau de bord apparaissent ou disparaissent. Le résultat est un tableau de bord dynamique qui ne compromet pas la mise en page souhaitée.

Si vous pouvez [afficher ou masquer des objets en cliquant sur un bouton sur un tableau de bord](https://help.tableau.com/current/pro/desktop/fr-fr/dashboards_create.htm#Show), la visibilité dynamique de zone vous permet d’afficher et de masquer automatiquement des objets. Cette fonctionnalité convient particulièrement pour les tableaux de bord utilisés par différents groupes d’utilisateurs. Par exemple, vous souhaiterez peut-être montrer différentes zones à différents groupes d’utilisateurs lorsqu’ils consultent votre tableau de bord.

Vous pouvez également utiliser la Visibilité dynamique de zone avec des [Actions de paramètres](https://help.tableau.com/current/pro/desktop/fr-fr/actions_parameters.htm). Par exemple, lorsqu’un utilisateur clique sur un repère sur une visualisation, une zone précédemment masquée apparaît. Cette fonctionnalité est particulièment conseillée pour les tableaux de bord complexes car elle vous permet de choisir dans quels cas des niveaux de données plus profonds sont révélés.

## Types de champ pris en charge

Pour être utilisé dans le cadre de la Visibilité de zone dynamique, un champ ou un paramètre doit être :

- Booléen.
- À valeur unique.
- Indépendant de la visualisation, ce qui signifie que le champ renvoie une valeur constante indépendante de la structure de la visualisation, telle qu’un calcul de niveau de détail (LOD) fixe.

## Configurer une zone de tableau de bord dynamique

L’exemple suivant présente deux feuilles utilisant des [données Superstore](https://help.tableau.com/current/guides/get-started-tutorial/fr-fr/get-started-tutorial-connect.htm) : la première feuille a un graphique à barres avec Ventes comme catégorie, et la deuxième feuille a un graphique à barres avec Ventes en sous-catégorie. Si vous utilisez la Visibilité de zone dynamique, la deuxième feuille n’est visible qu’après que vous avez cliqué sur un repère dans la zone Ventes par catégorie. Cet exemple repose sur un champ calculé booléen, qui est utilisé comme champ source pour une action de paramètre. Pour que le calcul soit utilisé comme champ source pour l’action de paramètre, le calcul doit être ajouté à la fiche Repères.

1. Dans la feuille Ventes par catégorie, [créez un paramètre](https://help.tableau.com/current/pro/desktop/fr-fr/parameters_create.htm). Dans cet exemple, le paramètre Type de données doit être défini sur Booléen.
2. Dans la feuille Ventes par catégorie, [créez un champ calculé](https://help.tableau.com/current/pro/desktop//fr-fr/calculations_calculatedfields_formulas.htm). Cet exemple utilise le calcul suivant : `True`
3. Sur la feuille Ventes par catégorie, faites glisser le calcul que vous avez créé vers Détails sur la fiche Repères.
4. Créez un tableau de bord.
5. Faites glisser la feuille dont vous souhaitez qu’elle soit toujours visible sur votre tableau de bord. Dans notre exemple, nous voulons que Ventes par catégorie soit visible.
6. Depuis votre tableau de bord, cliquez sur la zone Ventes par catégorie (objet de tableau de bord). Ensuite, depuis le menu Feuille de calcul de votre tableau de bord, [créez une action de paramètre](https://help.tableau.com/current/pro/desktop/fr-fr/actions_parameters.htm). Cet exemple utilise l’action Modifier le paramètre suivante :  
    La feuille source est configurée pour utiliser le tableau de bord que vous avez créé et la feuille Ventes par catégorie.  
    Le Paramètre cible est le paramètre que vous avez créé.  
    Le Champ source est le calcul que vous avez créé.  
    ![Une action de paramètre configurée comme décrit dans le texte précédant cette image](/tableau/current/fr-fr/public/desktop/fr-fr/Img/dynamic_zone_action.png)
7. Faites glisser la feuille de calcul Ventes par sous-catégorie sur votre tableau de bord.
8. Cliquez sur la zone Ventes par catégorie. Dans le coin supérieur droit, cliquez sur la flèche déroulante et sélectionnez Utiliser comme filtre.
9. Cliquez sur la zone Ventes par sous-catégorie, puis cliquez sur l’onglet Disposition.
10. Cochez la case Contrôler la visibilité à l’aide de la valeur.
11. Dans la liste déroulante, choisissez le paramètre que vous avez créé pour contrôler la visibilité de la zone.

**Remarque :** si l’option Contrôler la visibilité à l’aide de valeur ne contient pas le champ que vous souhaitez utiliser, vérifiez que le type de champ est bien pris en charge.

![La case « Contrôler la visibilité à l’aide de valeur » est cochée, et un paramètre appelé « Masquer la zone avec paramètre » est sélectionné](/tableau/current/fr-fr/public/desktop/fr-fr/Img/dynamic_zone_visibility.png)

Désormais, lorsque vous cliquez sur un repère de catégorie dans la zone Ventes par catégorie, la zone Ventes par sous-catégorie apparaît dans votre tableau de bord.

![Une animation de clic sur un repère sur un tableau de bord qui fait apparaître un autre graphique grâce à la Visibilité de zone dynamique.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/dynamic_zone_demo.gif)

## Comprendre les limitations et les cas extrêmes

La fonctionnalité Visibilité de la zone dynamique ne fonctionne pas lors de l’utilisation de la feuille de calcul dans les [histoires](https://help.tableau.com/current/pro/desktop/fr-fr/stories.htm) (une séquence de visualisations qui fonctionnent ensemble pour transmettre des informations).