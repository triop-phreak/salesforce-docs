---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b0d0e35ee448a7a4e72a9524561e9474dd401db10b8d3f2407275126faa199b5
title: Volet Analytique
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/environ_workspace_analytics_pane.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/environ_workspace_analytics_pane.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ad1d20b4a5f09639c38bcf748a5a482d8c16eae0633edf73c2f1a30e79ce1430
description: Use the Analytics pane to add reference lines, trend lines, forecasts, and box plots to a view.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Appliquer une analyse avancée à une vue (volet Analytique)

Faites glisser des lignes de référence, des boîtes à moustaches, des courbes de tendance, des prévisions et d’autres éléments vers votre vue, depuis le volet Analytique.Basculez entre le volet Données et le volet Analytique en cliquant sur les onglets en haut de la barre latérale gauche.

![Volet Analytique affichant les options permettant d’ajouter des objets d’analyse à la vue.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/environ_analytics_pane.png)

Volet Analytique de Tableau Desktop

Dans Tableau Desktop, les options d’ajout d’objets d’analyse à la vue sont disponibles dans le volet Analytique ou le menu, ou dans le contexte de la vue.Par exemple, les lignes de référence et les bandes sont disponibles lorsque vous modifiez un axe. Les courbes de tendance et les prévisions sont quant à elles disponibles depuis le menu Analyse.

Le volet Analytique fournit un accès en glisser-déposer pour les différentes options.

Sur le Web, la plupart des objets d’analyse sont disponibles dans le volet Analytique.

## Ajouter un objet d’analyse à la vue

Pour ajouter un objet à partir du volet Analytique, faites-le glisser sur la vue.Lorsque vous déplacez un objet depuis le volet Analytique, Tableau affiche les destinations possibles pour cet objet.Les choix disponibles varient selon le type de l’objet et la vue active.

Par exemple, la zone de dépôt vous propose les trois options suivantes :

![Visualisation avec une pile Médiane avec quartiles glissée sur la feuille.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/analytics_drop_options_simple.png)

Les termes Table, Volet et Cellule définissent la portée de l’objet :

![Trois graphiques à barres comparant les ventes de trois régions en 2009 et 2010, avec les ventes moyennes pour l’ensemble de la table, par volet et par cellule.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/reflines_scope1.png)

Dans une vue plus complexe, par exemple une vue contenant des axes doubles, Tableau affiche une zone de dépôt cible de ce type :

![Ajouter une médiane avec les options de quartiles affichées pour la table, le volet et la cellule.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/analytics_drop_options.png)

Si vous avez déposé l’objet dans l’une des trois grandes zones situées en haut de la zone de dépôt cible (par exemple la zone Table), une médiane distincte avec quartiles est ajoutée pour chaque axe :

![Un graphique en courbes illustre visuellement la corrélation entre le profit et les ventes au fil du temps.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/analytics_drop_table_result_497x310.png)

Mais si vous déposez l’objet dans l’une des six zones inférieures situées dans l’alignement d’une mesure spécifique, la médiane avec quartiles n’est ajouté que sur l’axe correspondant, avec la portée spécifiée.

## Supprimer un objet d’analyse de la vue

Vous pouvez supprimer un objet d’analyse de la vue en cliquant sur Annuler, ou faire glisser l’objet hors de la vue pour le supprimer.

Vous pouvez également cliquer sur un objet et sélectionner Supprimer dans l’infobulle.

**Remarque** : certains éléments du volet Analyses (Médiane avec quartiles et Moyenne avec 95 % IC) ajoutent tous les deux une ligne de référence et une distribution de référence.À moins d’utiliser la commande Annuler, vous devez supprimer ces objets séparément.

## Modifier un objet d’analyse dans la vue

Pour modifier un objet que vous avez ajouté à partir du volet Analytique, cliquez sur l’objet et sélectionnez Modifier dans l’infobulle.Pour des options de modification supplémentaires, consultez la section relative à un type d’élément spécifique sous Définitions des objets d’analyse, ci-après.

## Définitions d’objets d’analyse

Vous pouvez faire glisser les objets suivants du volet Analytique et les déposer dans la vue.Si un objet d’analyse ne peut pas être appliqué à une configuration actuelle de champs dans la vue, il n’est pas disponible.

### Courbe de constante

Ajoute une ou plusieurs courbes de constante à la vue.Vous pouvez ajouter une courbe de constante pour une mesure spécifique, pour toutes les mesures, ou pour des dimensions de date.Lorsque vous ajoutez une courbe de constante, Tableau affiche une invite Valeur où vous spécifiez la valeur pour la constante :

![Champ de valeur avec une date saisie manuellement dans le champ.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/analytics_drop_constant.png)

Dans Tableau Desktop, pour une valeur de date, l’invite Valeur est une commande de calendrier :

![Champ de valeur avec un calendrier pour sélectionner une valeur de date constante.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/analytics_drop_constant_date.png)

Vous pouvez cliquer sur une courbe de constante résultante et sélectionner Modifier ou Supprimer.Tableau Desktop propose une troisième option : Mettre en forme.Si vous sélectionnez Modifier, la boîte de dialogue Modifier la ligne de référence s’ouvre.Pour plus d’informations, consultez [Modifier des lignes de référence, des bandes et des distributions](https://help.tableau.com/current/public/desktop/fr-fr/reference_lines.htm#Edit_Existing_Reference_Lines_and_Bands) dans l’article **Lignes, bandes, distributions et boîtes de référence**.Pour modifier une ligne dans Tableau Desktop, vous pouvez également cliquer avec le bouton droit de la souris (ou cliquer en appuyant sur la touche Ctrl sur Mac) sur l’axe concerné et sélectionner Modifier la ligne de référence.

### Courbe de moyenne

Ajoute une ou plusieurs courbes de moyenne à la vue.Vous pouvez ajouter une courbe de moyenne pour une mesure spécifique ou pour toutes les mesures.

Vous pouvez cliquer sur une ligne de moyenne résultante et sélectionner une agrégation différente, telle que Total ou Somme.Vous pouvez également sélectionner Modifier ou Supprimer.Tableau Desktop propose une troisième option : Mettre en forme.Si vous sélectionnez Modifier, la boîte de dialogue Modifier la ligne de référence s’ouvre.Pour plus d’informations, consultez [Modifier des lignes de référence, des bandes et des distributions](https://help.tableau.com/current/public/desktop/fr-fr/reference_lines.htm#Edit_Existing_Reference_Lines_and_Bands) dans l’article **Lignes, bandes, distributions et boîtes de référence**.Pour modifier une ligne dans Tableau Desktop, vous pouvez également cliquer avec le bouton droit de la souris (ou cliquer en appuyant sur la touche Ctrl sur Mac) sur l’axe concerné et sélectionner Modifier la ligne de référence.

### Médiane avec quartiles

Ajoute une ou plusieurs courbes de médiane et bandes de distribution à la vue.Vous pouvez ajouter une médiane avec quartiles pour une mesure spécifique ou pour toutes les mesures.

Les bandes de distribution sont calculées en tant que quartiles ; les deux quartiles intermédiaires sont grisés.

Vous pouvez cliquer sur une courbe de médiane ou une distribution résultante et sélectionner Modifier ou Supprimer.Tableau Desktop propose une troisième option : Mettre en forme.Les courbes de médiane et les distributions doivent être modifiées, mises en forme ou supprimées séparément.Si vous sélectionnez Modifier, la boîte de dialogue Modifier la ligne de référence s’ouvre.Pour voir les options, vous devez cliquer sur le bord extérieur d’une bande de distribution. Cliquer au milieu de la bande n’a aucun effet.Pour plus d’informations, consultez [Modifier des lignes de référence, des bandes et des distributions](https://help.tableau.com/current/public/desktop/fr-fr/reference_lines.htm#Edit_Existing_Reference_Lines_and_Bands) dans l’article **Lignes, bandes, distributions et boîtes de référence**.Pour modifier une ligne ou une distribution dans Tableau Desktop, vous pouvez également cliquer avec le bouton droit de la souris (ou cliquer en appuyant sur la touche Ctrl sur Mac) sur l’axe concerné et sélectionner Modifier la ligne de référence.Un sous-menu vous propose alors deux choix : Quartiles et Médiane.

Pour des informations sur les types de distribution, y compris les quartiles, consultez [Ajouter des distributions de référence](https://help.tableau.com/current/public/desktop/fr-fr/reference_lines.htm#Add_Reference_Distributions) dans l’article **Lignes, bandes, distributions et boîtes de référence**.

### Boîte à moustaches

Ajoute une ou plusieurs boîtes à moustaches à la vue.Vous pouvez ajouter une boîte à moustaches pour une mesure spécifique ou pour toutes les mesures.La portée de la boîte à moustaches est toujours Cellulle (et jamais Table ou Volet).

Pour afficher des informations statistiques sur les moustaches, les quartiles et la médiane, cliquez sur l’une des lignes horizontales dans la boîte à moustaches.

Vous pouvez également sélectionner Modifier ou Supprimer lorsque vous cliquez sur une ligne.Tableau Desktop propose une troisième option : Mettre en forme.Si vous sélectionnez Modifier, la boîte de dialogue Modifier la ligne de référence s’ouvre.Pour modifier une boîte à moustaches dans Tableau Desktop, vous pouvez également cliquer avec le bouton droit de la souris (ou cliquer en appuyant sur la touche Ctrl sur Mac) sur l’axe concerné et sélectionner Modifier la ligne de référence.

**Remarque** : dans Tableau Desktop, le volet Analytique comporte deux éléments appelés Boîte à moustaches.Pour l’objet Boîte à moustaches dans la section Résumer, Tableau ajoute automatiquement une boîte à moustaches pour la cible spécifiée.Pour l’objet Boîte à moustaches dans la section Personnaliser, Tableau ouvre la boîte de dialogue Modifier une ligne de référence, une bande ou une zone après avoir spécifié une cible.

### Totaux

Ajoute des totaux à la vue.Lorsque vous ajoutez des totaux, les options disponibles sont Sous-totaux, Totaux généraux des colonnes et Totaux généraux des lignes.

Pour plus d’informations, consultez [Afficher les totaux dans une visualisation](https://help.tableau.com/current/public/desktop/fr-fr/calculations_totals_grandtotal_turnon.htm).

Pour supprimer les totaux, cliquez sur l’en-tête de colonne ou ligne concerné et sélectionnez Supprimer.

Dans Tableau Desktop, vous pouvez également cliquer sur un en-tête de colonne ou de ligne de totaux, après avoir ajouté des totaux et défini l’agrégation dans l’infobulle :

![menu déroulant développé pour afficher les options Automatique, Somme, Moyenne, Minimum et Maximum.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/analytics_pane_configure_totals.png)

### Moyenne avec 95 % IC

Ajoute un ou plusieurs ensembles de lignes moyennes avec les bandes de distribution ; les bandes de distribution sont configurées à un intervalle de confiance de 95 %.Vous pouvez ajouter ces objets pour une mesure spécifique ou l’ensemble d’entre elles.

Les bandes de distribution avec intervalle de confiance appliquent une couleur sur la région où la moyenne de la population coïncide 95 % du temps.

Vous pouvez cliquer sur une courbe moyenne ou une distribution résultante et sélectionner Modifier ou Supprimer.Tableau Desktop propose une troisième option : Mettre en forme.Si vous sélectionnez Modifier, la boîte de dialogue Modifier la ligne de référence s’ouvre.Les courbes de moyenne et distributions doivent être modifiées, mises en forme ou supprimées séparément.Pour voir les options, vous devez cliquer sur le bord extérieur d’une bande de distribution. Cliquer au milieu de la bande n’a aucun effet.Pour modifier une ligne ou une distribution dans Tableau Desktop, vous pouvez également cliquer avec le bouton droit de la souris (ou cliquer en appuyant sur la touche Ctrl sur Mac) sur l’axe concerné et sélectionner Modifier la ligne de référence.Un sous-menu vous propose alors deux choix : Moyenne et Intervalle de confiance de 95 %.

Vous pouvez également supprimer les courbes et les bandes en les faisant glisser hors de la vue.

### Médiane avec 95 % IC

Ajoute un ou plusieurs ensembles de lignes médianes avec les bandes de distribution ; les bandes de distribution sont configurées à un intervalle de confiance de 95 %.Vous pouvez ajouter ces objets pour une mesure spécifique ou l’ensemble d’entre elles.

Les bandes de distribution avec intervalle de confiance appliquent une couleur sur la région où la médiane de population coïncide 95 % du temps.

Vous pouvez cliquer sur une courbe de médiane ou une distribution résultante et sélectionner Modifier, Mettre en forme ou Supprimer.Tableau Desktop propose une troisième option : Mettre en forme.Si vous sélectionnez Modifier, la boîte de dialogue Modifier la ligne de référence s’ouvre.Les courbes de médiane et distributions doivent être modifiées, mises en forme ou supprimées séparément.Pour voir les options, vous devez cliquer sur le bord extérieur d’une bande de distribution. Cliquer au milieu de la bande n’a aucun effet.Pour modifier une ligne ou une distribution dans Tableau Desktop, vous pouvez également cliquer avec le bouton droit de la souris (ou cliquer en appuyant sur la touche Ctrl sur Mac) sur l’axe concerné et sélectionner Modifier la ligne de référence.Un sous-menu vous propose alors deux choix : Médiane et Intervalle de confiance de 95 %.

Vous pouvez également supprimer les courbes et les bandes en les faisant glisser hors de la vue.

### Courbe de tendance

Ajoute une ou plusieurs courbes de tendance à la vue.Lorsque vous ajoutez des courbes de tendance, les options identifient les types de modèles de courbes de tendance disponibles dans Tableau : Linéaire, Logarithmique, Exponentiel et Polynomial.Pour certaines vues, seul un sous-ensemble de ces options est disponible.

Pour plus d’informations, consultez [Types de modèles de courbes de tendance](https://help.tableau.com/current/public/desktop/fr-fr/trendlines_add.htm#modeltype).

Cliquez sur une courbe de tendance pour la supprimer, la modifier ou afficher une définition statistique.Vous pouvez également supprimer une courbe de tendance en la faisant glisser hors de la vue.

### Prévision

Ajoute une prévision à la vue.Cette option est uniquement disponible dans Tableau Desktop, et non lorsque vous modifiez une vue sur le Web.La prévision est uniquement possible lorsque que la vue contient au moins une mesure.

La prévision n’est pas prise en charge pour les vues sur les bases de données multidimensionnelles.En outre, la vue ne peut pas contenir les éléments suivants :

- Calculs de table
- Mesures désagrégées
- Calculs de pourcentages
- Totaux généraux ou sous-totaux
- Valeurs de date avec agrégation définie sur Date exacte

Une série de temps contenant des valeurs nulles impose également des contraintes.

Pour plus de détails, voir [Prévisions](https://help.tableau.com/current/public/desktop/fr-fr/forecasting.htm).

Pour supprimer, modifier ou lire une description de la prévision active, accédez au menu Analyse et sélectionnez Prévision.

### Ligne de référence personnalisée

Vous pouvez ajouter des lignes de référence pour une mesure spécifique ou pour toutes les mesures de la vue.

Après que vous avez déplacé une ligne de référence du volet Analytique et l’avez déposée sur une cible, Tableau ouvre automatiquement la boîte de dialogue Modifier.Consultez [Ajouter une ligne de référence](https://help.tableau.com/current/public/desktop/fr-fr/reference_lines.htm#Add_a_Reference_Line) dans l’article **Lignes, bandes, distributions et boîtes de référence** pour des informations sur les options disponibles.Pour revenir à cette boîte de dialogue ultérieurement, cliquez sur la ligne et sélectionnez Modifier.

### Bande de référence personnalisée

Vous pouvez ajouter des bandes de référence pour une mesure spécifique ou pour toutes les mesures de la vue.

Après que vous avez déplacé une ligne de référence du volet Analytique et l’avez déposée sur une cible, Tableau ouvre automatiquement la boîte de dialogue.Consultez [Ajouter des bandes de référence](https://help.tableau.com/current/public/desktop/fr-fr/reference_lines.htm#Add_Reference_Bands) dans l’article **Lignes, bandes, distributions et boîtes de référence** pour des informations sur les options disponibles.Pour revenir à cette boîte de dialogue ultérieurement, cliquez sur la bande et sélectionnez Modifier.Pour voir les options, cliquez sur le bord extérieur d’une bande de référence. Cliquer au milieu de la bande n’a aucun effet.

### Bande de distribution personnalisée

Vous pouvez ajouter des distributions de référence pour une mesure spécifique ou pour toutes les mesures de la vue.

Après que vous avez déplacé une distribution de référence du volet Analytique et l’avez déposée sur une cible, Tableau ouvre automatiquement la boîte de dialogue.Consultez [Ajouter des distributions de référence](https://help.tableau.com/current/public/desktop/fr-fr/reference_lines.htm#Add_Reference_Distributions) dans l’article **Lignes, bandes, distributions et boîtes de référence** pour des informations sur les options disponibles.Pour revenir à cette boîte de dialogue ultérieurement, cliquez sur la bande et sélectionnez Modifier.Pour voir les options, cliquez sur le bord extérieur d’une bande de distribution. Cliquer au milieu de la bande n’a aucun effet.

### Boîte à moustaches personnalisée

Dans Tableau Desktop (mais pas lorsque vous modifiez une vue sur le Web), vous pouvez faire glisser une boîte à moustaches depuis le volet Analytique et la déposer sur une cible.(Gardez toutefois à l’esprit que, sur le Web, vous pouvez ajouter une boîte à moustaches depuis la section Résumer dans le volet Analytique.)Après que vous avez déplacé une boîte à moustaches depuis la section personnalisée, Tableau ouvre automatiquement la boîte de dialogue Modifier la ligne, bande ou boîte de référence.Voyez [Ajouter une boîte à moustaches](https://help.tableau.com/current/public/desktop/fr-fr/reference_lines.htm#Add_a_Box_Plot) dans l’article **Lignes, bandes, distributions et boîtes de référence** pour des informations sur les options disponibles.La portée de la boîte à moustaches est toujours Cellulle (et jamais Table ou Volet).

Pour afficher des informations statistiques sur les moustaches, les quartiles et la médiane, cliquez sur n’importe quelle ligne horizontale de la boîte à moustaches.

Pour revenir à cette boîte de dialogue ultérieurement, cliquez sur la bande et sélectionnez Modifier.