---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b45f7059e2802f4d0be7f6a4181096409e0a2ea6c0314c96c0738153cab1ba89
title: Obtenir des détails sur les champs et les feuilles d’un classeur
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/inspectdata_describe.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/inspectdata_describe.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 79e6dc412fb1a22a02093efc9bb7ba59668f19b60e4c65362355e238e27a2824
description: Get details about fields and sheets in a workbook using Describe Sheet and Describe.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Obtenir des détails sur les champs et les feuilles d’un classeur

Lorsque vous souhaitez afficher des détails sur les éléments utilisés dans une visualisation, sélectionnez le menu **Feuille de calcul**, puis cliquez sur **Décrire la feuille**.

Pour plus d’informations sur un champ (tel que type de données, domaine, agrégation, formule de calcul), cliquez sur **Décrire** dans le menu contextuel d’un champ dans le volet **Données**. Vous pouvez ensuite partager ces détails avec un autre utilisateur en copiant ce texte résumé.

**Remarque :** pour obtenir des informations connexes, consultez ces billets de blogue des visionnaires Tableau Ryan Sleeper (PlayfairData) et Bridget Cogley (TableauFit) : [3 Ways the Describe Feature Can Help You Use Tableau](https://playfairdata.com/3-ways-describe-feature-can-help-use-tableau/) et [10 Intro Tips to Tableau When You’re Handed Someone Else’s Workbooks](https://www.tableaufit.com/10-intro-tips-tableau-youre-handed-someone-elses-workbooks/).

## Afficher les détails de la feuille

Cliquez sur Feuille de calcul > Décrire la feuille lors de la modification d’une visualisation pour afficher une description du classeur, de la source de données, des champs et de la disposition de la feuille de calcul actuelle. Ce résumé affiche la légende sur la première ligne, mais fournit également d’autres informations récapitulatives importantes. Vous pouvez ensuite copier et coller ces informations dans d’autres applications.

![Décrire une feuille de calcul via l’onglet feuille de calcul.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/describesheet.gif)

**Remarque :** Si les courbes de tendance sont activées, la boîte de dialogue Décrire la feuille comporte des informations concernant le modèle de courbe de tendance. Pour plus d’informations, consultez [Évaluation de la pertinence des courbes de tendance](https://help.tableau.com/current/public/desktop/fr-ca/trendlines_add.htm#significance). Si l’option Prévisions est activée, la boîte de dialogue Décrire la feuille affiche des informations sur les données estimées. Pour plus d’informations, consultez [Descriptions des prévisions](https://help.tableau.com/current/public/desktop/fr-ca/forecast_describe.htm).

## Afficher les détails du champ

Lorsque vous cliquez sur Décrire dans le menu contextuel d’un champ dans le volet Données, vous affichez une description du classeur, de la source de données, des champs et de la disposition de la feuille de calcul actuelle. Ce résumé affiche la légende sur la première ligne, mais fournit également d’autres informations récapitulatives importantes. Vous pouvez ensuite copier et coller ces informations dans d’autres applications.

![Décrire un champ dans le volet Données.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/describefield.gif)

## Trouver un champ dans le volet Données

À partir d’un champ dans la vue, vous pouvez facilement localiser ce même champ dans le volet Données. Cette fonction peut être utile lorsque vous devez travailler avec un champ spécifique dans une longue liste de champs, ou lorsque les champs ont des noms similaires.

Pour trouver un champ dans le volet Données :

1. Faites un clic droit sur la pile dans la vue pour ouvrir le menu déroulant
2. Sélectionner **Rechercher dans le volet Données**

Le champ dans le volet Données est mis en surbrillance, comme lorsque vous cliquez dessus.

![le menu déroulant du champ Genre et le même champ mis en surbrillance dans le volet Données](/tableau/current/fr-ca/public/desktop/fr-ca/Img/inspectdata_find-in-data-pane.png)