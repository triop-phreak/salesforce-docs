---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 12530d7074d3f90389425623b3168c016434e908b07366110ffc09a0d90407d3
title: Obtenir des détails sur les champs et les feuilles d’un classeur
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/inspectdata_describe.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/inspectdata_describe.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f59ec483a4e39208ee27a3540ea0dcecb4ccde240b92a7c0fc1866e6149d712d
description: Get details about fields and sheets in a workbook using Describe Sheet and Describe.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Obtenir des détails sur les champs et les feuilles d’un classeur

Lorsque vous souhaitez afficher des détails sur les éléments utilisés dans une visualisation, sélectionnez le menu **Feuille de calcul**, puis cliquez sur **Décrire la feuille**.

Pour plus d’informations sur un champ (tel que type de données, domaine, agrégation, formule de calcul), cliquez sur **Décrire** dans le menu contextuel d’un champ dans le volet **Données**. Vous pouvez ensuite partager ces détails avec un autre uitlisateur en copiant ce texte résumé.

**Remarque :** pour obtenir des informations connexes, consultez les billets de blog des Tableau Zen Masters Ryan Sleeper (PlayfairData) et Bridget Cogley (TableauFit) : [3 manières dont la fonctionnalité Décrire vous aide à utiliser Tableau](https://playfairdata.com/3-ways-describe-feature-can-help-use-tableau/) et [Que faire des classeurs transmis par une autre personne ? 10 conseils d’introduction à Tableau](https://www.tableaufit.com/10-intro-tips-tableau-youre-handed-someone-elses-workbooks/).

## Afficher les détails de la feuille

Lorsque vous modifiez une visualisation, cliquez sur Feuille de calcul > Décrire la feuille pour afficher une description du classeur, de la source de données, des champs et de la disposition de la feuille de calcul actuelle. Ce résumé affiche la légende sur la première ligne, mais fournit également d’autres informations récapitulatives importantes. Vous pouvez ensuite copier et coller ces informations dans d’autres applications.

![Décrivez une feuille de calcul via l’onglet Feuille de calcul.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/describesheet.gif)

**Remarque :** Si les courbes de tendance sont activées, la boîte de dialogue Décrire la feuille comporte des informations concernant le modèle de courbe de tendance. Pour plus d’informations, consultez [Évaluation de la pertinence des courbes de tendance](https://help.tableau.com/current/public/desktop/fr-fr/trendlines_add.htm#significance). Si l’option Prévision est activée, la boîte de dialogue Décrire la feuille affiche des informations sur les données estimées. Pour plus d’informations, consultez [Descriptions des prévisions](https://help.tableau.com/current/public/desktop/fr-fr/forecast_describe.htm).

## Afficher les détails du champ

Lorsque vous cliquez sur Décrire dans le menu contextuel d’un champ du volet Données, vous affichez une description du classeur, de la source de données, des champs et de la disposition de la feuille de calcul actuelle. Ce résumé affiche la légende sur la première ligne, mais fournit également d’autres informations récapitulatives importantes. Vous pouvez ensuite copier et coller ces informations dans d’autres applications.

![Décrivez un champ sur le volet Données.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/describefield.gif)

## Trouver un champ dans le volet Données

À partir d’un champ de la vue, vous pouvez facilement localiser ce même champ dans le volet Données. Cette fonction peut être utile lorsque vous recherchez un champ spécifique dans une longue liste de champs ou lorsque des champs portent des noms similaires.

Pour trouver un champ dans le volet Données :

1. Faites un clic droit sur la pile dans la vue pour ouvrir le menu déroulant.
2. Sélectionnez **Rechercher dans le volet Données**.

Le champ du volet Données est mis en surbrillance, tout comme si vous cliquiez dessus.

![Menu déroulant du champ Genre et ce même champ mis en surbrillance dans le volet Données](/tableau/current/fr-fr/public/desktop/fr-fr/Img/inspectdata_find-in-data-pane.png)