---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0b6b36a212db02cb216855d6dc9499c154eb553a17cf6b84e9eea472a2a9c169
title: Champs analysés dans Explique-moi les données
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/explain_data_lm_status.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/explain_data_lm_status.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d74625b7b4cb4e9ff4282e57c1a39d7e63516242fcb71e0f299107f1d64798be
description: View and change the fields Explain Data uses for its statistical analysis.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Champs analysés dans Explique-moi les données

Explique-moi les données exécute une analyse statistique sur un tableau de bord ou une feuille pour rechercher des repères correspondant à des valeurs atypiques, ou plus spécifiquement une analyse sur un repère que vous sélectionnez. L’analyse prend également en compte les points de données éventuellement liés de la source de données qui ne sont pas représentés dans la vue actuelle.

Explique-moi les données n’inclut pas nécessairement toutes les colonnes de la source de données dans l’analyse. Dans de nombreux cas, certains types de champs seront automatiquement exclus de l’analyse. Pour plus d’informations, consultez [Champs exclus par défaut](#DefaultExcFields).

![Champs analysés de la vue Explique-moi les données.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/explaindata_viewfields.gif)

**Remarque** : les dimensions contenant plus de 500 valeurs uniques ne seront pas prises en compte pour l’analyse (sauf autorisation de l’auteur dans les paramètres d’Explique-moi les données).

Tous les utilisateurs peuvent afficher des informations sur les champs inclus ou exclus dans l’analyse en cours. Les utilisateurs de type Creator et Explorer qui disposent d’autorisations de modification peuvent modifier les champs utilisés par Explique-moi les données à des fins d’analyse statistique.

## Afficher les champs analysés par Explique-moi les données

Lorsque vous développez une explication pour une mesure qui contribue à la valeur du repère, un lien indiquant le nombre de champs pris en compte dans l’analyse s’affiche en bas du volet Guide des données.

![Détails d’Explique-moi les données avec un lien pour afficher 14 des 23 champs pertinents pour la valeur de somme la plus élevée.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/explaindata_fieldslink.png)

Cliquez sur le lien pour voir la liste des champs inclus ou exclus de l’analyse statistique actuelle.

Lorsqu’une source de données contient plus de 1000 dimensions ou mesures non visualisées, il se peut qu’une alerte s’affiche et vous demande si vous souhaitez qu’Explique-moi les données prenne en compte davantage de champs. Cliquez sur Tout expliquer pour lancer une analyse englobant davantage de champs. L’analyse peut prendre plus de temps.

#### Pour afficher les champs utilisés par Explique-moi les données pour l’analyse statistique

1. [Exécuter Explique-moi les données sur un tableau de bord, une feuille ou un repère](https://help.tableau.com/current/public/desktop/fr-fr/explain_data_basics.htm#RunExD).
2. Dans le volet Guide des données, sous **Contribution à la valeur de**, cliquez sur un nom de mesure.  
      
    ![Détails d’Explique-moi les données pour un repère analysé, avec un texte en surbrillance qui décrit une valeur de somme des trajets supérieure à celle attendue de 8 800.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/explaindata_viewfields1.png)
3. Dans la partie inférieure de l’espace de travail, cliquez sur le lien _Nombre de champs_.  
      
    ![Détails d’Explique-moi les données pour un repère analysé, avec le texte en surbrillance indiquant « 14 champs sur 23 ».](/tableau/current/fr-fr/public/desktop/fr-fr/Img/explaindata_viewfields2.png)

## Modifier les champs utilisés pour l’analyse statistique

Les utilisateurs de type Creator et Explorer disposant d’autorisations de modification peuvent sélectionner des champs à inclure ou à exclure dans l’analyse statistique dans l’onglet Champs de la boîte de dialogue des Paramètres d’Explique-moi les données.

![Fenêtre de paramètres d’Explique-moi les données qui fournit des informations sur les paramètres de données, y compris les champs et les types de données.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/explaindata_settings.png)

Lorsqu’une source de données contient des dimensions avec un grand nombre de valeurs uniques (jusqu’à 500), ces champs ne sont pas pris en compte dans l’analyse.

#### Pour modifier les champs utilisés par Explique-moi les données pour l’analyse statistique

Les paramètres des champs analysés sont appliqués au niveau de la source de données.

1. Exécutez Expliquer les données sur un repère lors de la modification d’une vue.
2. Dans le volet Guide des données, cliquez sur l’icône Paramètres en bas du volet. Ou cliquez sur le bouton Modifier dans la vue Champs analysés ([Comment ouvrir les champs analysés](#ViewAnalyzed)).  
      
    ![Bouton Modifier dans le volet Champs analysés.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/explaindata_editfields.png)
3. Dans la boîte de dialogue Paramètres d’Explique-moi les données, cliquez sur l’onglet Champs.
4. Cliquez sur une flèche déroulante en regard d’un nom de champ, sélectionnez Automatique ou Ne jamais inclure, puis cliquez sur OK .  
      
    Notez que les champs doivent comporter moins de 500 valeurs uniques pour être inclus dans l’analyse.  
      
    ![Fenêtre de paramètres d’Explique-moi les données avec une mesure sélectionnée et le menu déroulant développé pour afficher les options d’inclusion ou d’exclusion de champ.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/explaindata_excludefield.png)

## Champs exclus par défaut

<table class="table--stripes" style="width: 100%; margin-left: 0; margin-right: auto;"><colgroup><col style="width: 45%;"><col style="width: 55%;"></colgroup><thead><tr><th>Champs exclus par défaut</th><th>Motifs d’exclusion</th></tr></thead><tbody><tr><td><p>Toutes les mesures non visualisées lorsque la source de données comporte plus de 1000 mesures.</p><p>Toutes les dimensions non visualisées lorsque la source de données comporte plus de 1000 dimensions.</p></td><td><p>Le calcul d’explications pour plus de 1000 mesures ou dimensions non visualisées peut prendre plus de temps, parfois plusieurs minutes. Ces champs sont exclus par défaut pour l’analyse initiale, mais vous pouvez choisir de les inclure pour une analyse plus approfondie.</p><p>Dans cette situation, une alerte peut s’afficher et vous demander si vous souhaitez que la fonctionnalité Explique-moi les données prenne en compte davantage de champs. Cliquez sur le lien d’alerte pour obtenir plus d’informations. Cliquez sur <span class="uicontrol">Tout expliquer </span>pour lancer une analyse englobant davantage de champs.</p></td></tr><tr><td>Champs qui utilisent la géométrie, la latitude ou la longitude</td><td>La géométrie, la latitude ou la longitude ne peuvent jamais être une explication en soi. Il est fort probable qu’une explication qui invoque la latitude ou la longitude comme explication soit due à une corrélation fallacieuse et non à une explication probable.</td></tr><tr><td>Dimensions à haute cardinalité (dimensions avec &gt; 500 membres)</td><td><p>Les dimensions de haute cardinalité sont plus longues à calculer. Les dimensions contenant plus de 500 valeurs uniques ne seront pas prises en compte pour l’analyse.</p></td></tr><tr><td>Groupes, compartiments ou ensembles</td><td>Non pris en charge actuellement.</td></tr><tr><td>Calculs de table</td><td>Les calculs de table ne peuvent pas être analysés lorsqu’ils sont à un niveau de détail différent de celui de la vue.</td></tr><tr><td>Des mesures non visualisées dont la moyenne ne peut pas être calculée</td><td>Les mesures non visualisées dont la moyenne ne peut pas être calculée comprennent les mesures qui sont des champs calculés où l’expression de calcul inclut des agrégations (affichage sous forme de champs AGG() lorsqu’ils sont ajoutés à la feuille).</td></tr><tr><td>Mesures discrètes et dimensions continues</td><td>Non pris en charge actuellement.</td></tr><tr><td>Champs masqués</td><td>Non disponible.</td></tr><tr><td>Champs calculés avec des erreurs</td><td>Pas de valeurs présentes à analyser.</td></tr></tbody></table>