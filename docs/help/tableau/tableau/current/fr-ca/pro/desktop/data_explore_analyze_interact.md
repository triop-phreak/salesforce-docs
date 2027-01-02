---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dde1701fe65311a8c4efc055e919d97f08a133976dc6fb4552cf652407df38f8
title: Explorer et inspecter les données dans une vue
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/data_explore_analyze_interact.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/data_explore_analyze_interact.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 813b8c96b99ccde7744476df28b82a5a218c54ef1ac109f7d426ff31746d1d88
description: Explore and inspect data in a view using mark selection, tooltips, and analytics objects.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Explorer et inspecter les données dans une vue

Lorsque vous êtes prêt à explorer et à analyser les données, Tableau propose une sélection d’outils d’inspection dynamique des données qui vous aident à identifier les données intéressantes. Par exemple, si vous disposez d’une vue de données dense, vous pouvez centrer sur une région spécifique, sélectionner un groupe de données atypiques et afficher les lignes de la source de données sous-jacente pour chaque repère.

## Sélectionner des repères pour mettre en surbrillance des points de données dans la vue

Le meilleur moyen d’ajouter une mise en surbrillance à une vue est de sélectionner les repères à mettre en surbrillance. Lorsque vous sélectionnez manuellement un repère dans la vue, tous les autres repères sont estompés afin d’attirer l’attention sur la sélection. Votre sélection est enregistrée avec le classeur.

Pour plus d’informations sur l’utilisation des outils de sélection, consultez [Sélectionner des repères](https://help.tableau.com/current/pro/desktop/fr-ca/inspectdata_pan_zoom.htm#Select). Consultez également [Mise en surbrillance de la légende](https://help.tableau.com/current/pro/desktop/fr-ca/actions_highlight_colorlegend.htm), [Mettre en surbrillance des points de données en contexte](https://help.tableau.com/current/pro/desktop/fr-ca/actions_highlight_highlighter.htm), [Bouton de mise en surbrillance de la barre d’outils](https://help.tableau.com/current/pro/desktop/fr-ca/actions_highlight_toolbar.htm) et [Actions de mise en surbrillance](https://help.tableau.com/current/pro/desktop/fr-ca/actions_highlight.htm).

Vous pouvez sélectionner plusieurs repères en maintenant la touche Ctrl (touche Commande sur Mac) enfoncée et en sélectionnant chaque repère. Vous pouvez également utiliser l’un des outils de sélection avancés pour sélectionner des repères dans une forme spécifique.

![Exemple de sélection de plusieurs repères dans une vue](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/select_marks_highlight.gif)

Vous pouvez également sélectionner des repères et des en-têtes pour filtrer ce qui s’affiche dans la vue. Pour plus d’informations, consultez [Choisir de conserver ou d’exclure des points de données dans votre vue](https://help.tableau.com/current/pro/desktop/fr-ca/filtering.htm#SelectData) et [Sélectionner des en-têtes pour filtrer les données](https://help.tableau.com/current/pro/desktop/fr-ca/filtering.htm#SelectHeaders).

## Analyser les repères sélectionnés à l’aide d’infobulles

Lorsque vous sélectionnez un ou plusieurs repères dans une vue, puis que vous continuez à survoler le même emplacement, plusieurs options d’analyse de vos données sont disponibles dans une infobulle.

<table><tbody><tr><td><b>Version de <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></b></td><td><b>Version Web</b></td></tr><tr><td><p><img src="https://help.tableau.com/current/pro/desktop/fr-ca/Img/inspectdata_select_marks1.png" alt="Exemple d’infobulle pour Tableau Desktop"></p></td><td><p><img src="https://help.tableau.com/current/pro/desktop/fr-ca/Img/inspectdata_select_marks_web.png" alt="Exemple d’infobulle pour la création Web"></p></td></tr></tbody></table>

Les infobulles apportent des informations supplémentaires sur les repères dans votre vue et fournissent les options d’analyse de données suivantes :

- Conservez uniquement les repères sélectionnés dans la vue. ![Conserver uniquement](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/inspectdata_select_marks5.png)
    
    Pour plus d’informations, consultez [Choisir de conserver ou d’exclure des points de données dans votre vue](https://help.tableau.com/current/pro/desktop/fr-ca/filtering.htm#SelectData).
- Excluez de la vue les repères sélectionnés. ![Exclure](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/inspectdata_select_marks6.png)
    
    Pour plus d’informations, consultez [Choisir de conserver ou d’exclure des points de données dans votre vue](https://help.tableau.com/current/pro/desktop/fr-ca/filtering.htm#SelectData).
- Créez un groupe basé sur les repères sélectionnés. ![Icône de trombone](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/inspectdata_select_marks7.png) Pour plus d’informations, consultez [Corriger les erreurs de données ou regrouper des membres de dimension en réunissant vos données](https://help.tableau.com/current/pro/desktop/fr-ca/sortgroup_groups.htm).
- Créez un ensemble qui contient les repères sélectionnés (Tableau Desktop uniquement). ![Icône d’ensembles](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/inspectdata_select_marks8.png) Pour plus d’informations, consultez [Créer des ensembles](https://help.tableau.com/current/pro/desktop/fr-ca/sortgroup_sets_create.htm).
- Affichez les données sous-jacentes des repères sélectionnés.![Icône Afficher les données sous-jacentes](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/inspectdata_select_marks9.png) Pour plus d’informations, consultez [Afficher les données sous-jacentes](https://help.tableau.com/current/pro/desktop/fr-ca/inspectdata_viewdata.htm).

Pour des informations connexes sur les infobulles, consultez [Infobulles](https://help.tableau.com/current/pro/desktop/fr-ca/view_parts.htm#Tooltips).

Pour plus d’informations sur les outils d’analyses associés, consultez [Zoom et panoramique sur des vues, et sélection de repères](https://help.tableau.com/current/pro/desktop/fr-ca/inspectdata_pan_zoom.htm), [Annuler et rétablir](https://help.tableau.com/current/pro/desktop/fr-ca/inspectdata_undo.htm), et [Lignes verticales](https://help.tableau.com/current/pro/desktop/fr-ca/inspectdata_droplines.htm).

## Mettre en surbrillance des données par catégorie dans les infobulles

Si vous incluez des dimensions ou mesures discrètes (catégorielles) dans votre infobulle, vous pouvez les utiliser pour sélectionner, dans la vue, des repères qui ont les mêmes valeurs. Si la sélection d’infobulle est sélectionnée pour votre feuille de calcul, ces champs s’affichent sous forme de texte souligné lorsque vous passez votre souris dessus. Cliquez sur l’infobulle pour sélectionner tous les repères de la vue qui ont la même valeur.

Dans l’exemple ci-dessous, lorsque vous cliquez sur Bill Shonely (la valeur pour Customer Name) dans l’infobulle, tout repère de la vue incluant également Bill Shonely comme client est sélectionné, et tous les autres repères sont estompés.

![Exemple de filtre d’infobulle](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/tooltipselection2.png)

Pour activer ou désactiver cette fonctionnalité, sélectionnez la case à cocher Autoriser la sélection par catégorie dans la boîte de dialogue Modifier les infobulles. Pour plus d’informations sur la définition des propriétés des infobulles, consultez [Ajouter des infobulles aux repères](https://help.tableau.com/current/pro/desktop/fr-ca/viewparts_marks_markproperties.htm#TooltipProp).

## Explorer les données dans les cartes

Les cartes Tableau peuvent vous aider à rechercher rapidement des emplacements et analyser les données au niveau mondial. Vous disposez de nombreux moyens d’explorer les vues de carte et d’interagir avec elles. Vous pouvez effectuer un zoom avant et arrière, effectuer un panoramique et sélectionner des repères avec la barre d’outils d’affichage de la vue, et même rechercher des lieux dans le monde entier grâce à la recherche sur carte.

![Exemple de cartes Tableau](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/zoom_pan_maps_srvr.png)

Pour plus d’informations, consultez [Explorer les données dans les cartes](https://help.tableau.com/current/pro/desktop/fr-ca/maps_explore.htm), [Rechercher des emplacements dans votre carte](https://help.tableau.com/current/pro/desktop/fr-ca/maps_mapsearch.htm) et [Mesurer des distances entre des points de données et des lieux sur une carte](https://help.tableau.com/current/pro/desktop/fr-ca/maps_measure_distance.htm).

## Ajouter des objets d’analyses à la vue (courbes de tendance, prévisions, lignes de référence et bandes)

Faites glisser des lignes de référence, des boîtes à moustaches, des prévisions de courbe de tendance et d’autres éléments vers votre vue, depuis le volet Analyses qui apparaît à gauche de l’espace de travail. Basculez entre le volet Données et le volet Analyses en cliquant sur les onglets en haut de la barre latérale. Pour plus d’informations, consultez [Appliquer une analyse avancée à une vue (volet Analyses)](https://help.tableau.com/current/pro/desktop/fr-ca/environ_workspace_analytics_pane.htm).

![Volet Analyse](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/environ_analytics_pane.png)

Volet Analyses de Tableau Desktop

Dans Tableau Desktop, les options d’ajout d’objets d’analyses à la vue sont disponibles dans le volet Analyses ou le menu, ou dans le contexte de la vue. Par exemple, les lignes de référence et les bandes sont disponibles lorsque vous modifiez un axe. Les courbes de tendance et les prévisions sont quant à elles disponibles depuis le menu Analyses.

Le volet Analyses fournit un accès en glisser-déposer pour les différentes options.

Sur le Web, la plupart des objets d’analyses sont disponibles dans le volet Analyses.

## Comparer les données de repère avec des lignes recalculées

S’il existe un objet d’analyses dans votre vue, telle qu’une ligne moyenne, ligne constante, courbe de tendance, ligne de référence ou ligne ou bande de distribution, le fait de sélectionner un ou plusieurs repères dans la vue vous permet de comparer instantanément les données analytiques pour les repères sélectionnés à toutes les données dans la vue.

Par exemple, le fait de sélectionner les repères dans une vue qui contient une ligne de tendance crée une seconde ligne de tendance recalculée, dont la valeur est déterminée uniquement par les repères sélectionnés, pour que vous puissiez comparer cette tendance à la tendance globale.

![Comparaison de deux vues avec une courbe de tendance recalculée](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/inspectdata_select_marks2.png)

Les lignes recalculés s’affichent lorsque vous sélectionnez les repères dans une vue qui contient déjà des objets d’analyses. Dans Tableau Desktop, si vous ne souhaitez pas créer de lignes recalculées, vous pouvez les désactiver.

**Désactiver les lignes recalculées (Tableau Desktop uniquement) :**

1. Sélectionnez un objet d’analyses dans la vue, comme une courbe de tendance, puis cliquez sur Modifier.
2. Dans la boîte de dialogue **Modifier**, décochez Afficher la ligne recalculée pour les points de données sélectionnés ou mis en surbrillance.
    
    ![Sélection de la boîte de dialogue Modifier](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/inspectdata_select_marks3.png)

Vous pouvez également cliquer avec le bouton droit de la souris (ou cliquer en appuyant sur la touche Ctrl sur Mac) sur un objet d’analyses dans la vue et décochez Afficher la ligne recalculée.

Lorsque vous revenez à la vue et que vous sélectionnez ou mettez en surbrillance des repères, les lignes recalculées n’apparaissent pas. Pour plus d’informations, consultez [Actions de mise en surbrillance](https://help.tableau.com/current/pro/desktop/fr-ca/actions_highlight.htm).

### Lignes recalculées et actions de mise en surbrillance

Les lignes recalculées fonctionnent également avec des actions de mise en surbrillance, aussi bien dans les feuilles de calcul que dans les tableaux de bord.

Par exemple, si vous créez une action de mise en surbrillance dans un tableau de bord, le fait de sélectionner des repères dans une feuille mettra en surbrillance les repères dans les autres feuilles du tableau de bord. Si ces autres feuilles ont des courbes de tendance, des lignes de référence ou d’autres objets d’analyses, les lignes recalculées apparaîtront à mesure de la mise à jour des vues.

![Exemple de lignes recalculées et d’actions de surlignage](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/inspectdata_select_marks4.png)

## Utiliser Détails des données pour voir les informations sur la visualisation

À partir de la version 2019.3, Tableau Catalog est disponible dans le cadre de l’offre de Gestion des données pour Tableau Server et Tableau Cloud. Lorsque Tableau Catalog est activé dans votre environnement, vous pouvez utiliser le volet Détails de données pour voir les informations sur la visualisation. Pour plus d’informations sur Tableau Catalog, consultez « À propos de Tableau Catalog » dans l’aide de [Tableau Server](https://help.tableau.com/current/server/fr-ca/dm_catalog_overview.htm) ou [Tableau Cloud](https://help.tableau.com/current/online/fr-ca/dm_catalog_overview.htm).

Lorsque vous consultez une vue publiée et que Tableau Catalog est activé dans votre environnement, vous pouvez voir des informations sur les données utilisées dans la vue en sélectionnant Détails des données dans la barre d’outils au-dessus de la vue dans les classeurs et tableaux de bord. Les détails incluent :

- Un graphique sparkline qui indique le nombre de consultations d’une feuille ou d’un tableau de bord au cours des 12 dernières semaines.
- Des informations sur le classeur (nom, projet, auteur, date de modification, avertissements sur la qualité des données).
- Les sources de données utilisées dans la feuille ou le tableau de bord.
- Une liste des champs utilisés. Sélectionnez un champ pour voir les métadonnées du champ, comme une description ou un calcul.

![Exemple de volet de détails des données](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/dm_data_details_sparkline.png)

Les liens dans le volet Détails des données vous amènent à cet élément, qui s’ouvre dans une fenêtre séparée.

En cas d’avertissement sur la qualité des données dans le lignage des données utilisées dans une vue, un classeur ou un tableau de bord, l’onglet Détails des données affiche un cercle bleu entourant un point d’exclamation blanc. Cliquez sur l’onglet Détails des données, puis cliquez sur l’avertissement de qualité des données pour voir les détails de l’avertissement.

![Afficher les détails des avertissements sur la qualité des données](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/dm_data_details_dqw.png)

### Avertissements sur la qualité des données à haute visibilité

Lorsqu’un avertissement sur la qualité des données est balisé comme important, par exemple par le propriétaire des éléments de données ou un administrateur :

- Une notification s’affiche lorsqu’un utilisateur ouvre une vue publiée utilisant la ressource concernée, avec un lien vers le volet Détails des données :  
      
    ![Le message informatif d’avertissement sur la qualité des données apparaît sur la vue](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/dm_dqw_hv_alert.png)
- Dans le volet Détails des données (et ailleurs dans Tableau), la visibilité de l’avertissement est renforcée par un symbole d’avertissement jaune :  
      
    ![Avertissement sur la qualité des données à haute visibilité dans le volet Détails des données](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/dm_dqw_hv_datadet.png)

### Les champs peuvent afficher des descriptions en amont

Si un champ utilisé dans une vue n’a pas de description dans le classeur, Catalog peut, le cas échéant, hériter la description du champ ou de la colonne en amont, et l’afficher. Si une source de données publiée située en amont possède une description pour ce champ, le volet Détails des données affiche la description de ce champ. Dans le cas contraire, ce champ hérite de la description de la colonne à laquelle le champ fait référence dans la table en amont.

Lorsqu’un champ obtient sa description d’une source en amont, une icône d’information apparaît à côté de Description, indiquant la provenance de la description.

![Le texte de l’icône d’information décrit l’origine de la description](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/dm_data_details_description.png)

Certains champs, tels qu’un champ calculé, un champ de groupe ou un champ d’ensemble, ne permettent pas d’afficher d’une description à partir d’une source en amont. En outre, les classeurs et les sources de données ne prennent pas en charge l’affichage des descriptions de champs ou de colonnes en amont.

Pour plus d’informations sur l’ajout de descriptions, consultez « Ajouter ou modifier des descriptions » dans [Gérer le contenu Web](https://help.tableau.com/current/pro/desktop/fr-ca/qs_content_page.htm#add-or-edit-descriptions).

## Autres articles de cette section