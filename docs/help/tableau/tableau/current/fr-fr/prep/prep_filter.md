---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b5175414e041e5fa2641245375780a1cc3e6ee4a12558a86bcb9769d683ca071
title: Filtrer vos données
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/prep/prep_filter.md
canonical_url: https://help.tableau.com/current/prep/fr-fr/prep_filter.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1febd6328a2f922fd661f41a1963133e12a14834dafa32e370d67721894b56f5
description: Filter and hide fields and values in a Tableau Prep flow.
products:
  - Tableau Prep
---
[Passer au contenu principal](#main-content)

# Filtrer vos données

**Remarque** : depuis la version 2020.4.1, vous pouvez désormais créer et modifier des flux dans Tableau Server et Tableau Cloud. Le contenu de cette rubrique s’applique à toutes les plates-formes, sauf mention spécifique. Pour plus d’informations sur la création de flux sur le Web, consultez **Tableau Prep sur le Web** dans l’aide de [Tableau Server](https://help.tableau.com/current/server/fr-fr/prep_web_auth.htm) et [Tableau Cloud](https://help.tableau.com/current/online/fr-fr/prep_web_auth.htm).

Tableau Prep fournit diverses options que vous pouvez utiliser pour filtrer vos données. Par exemple, utilisez Conserver uniquement ou Exclure pour effectuer un filtrage en un clic sur une valeur spécifique pour un champ d’une fiche Profil, d’une grille de données ou d’une fiche de résultats, ou sélectionnez parmi diverses options de filtrage pour des besoins de filtrage plus complexes. Vous pouvez également conserver ou supprimer des champs entiers.

Vous pouvez filtrer les données à toute étape du flux. Si vous souhaitez simplement modifier une valeur spécifique, vous pouvez sélectionner Modifier la valeur pour modifier la valeur en ligne ou remplacer la valeur par une valeur Null. Pour plus d’informations sur la modification des valeurs de champ, voir [Modifier des valeurs de champ](https://help.tableau.com/current/prep/fr-fr/prep_clean.htm#editvalues).

![L’option de menu contextuel sur une valeur de champ affichant l’option de menu Exclure.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_filter_values.png)

## Conserver ou supprimer des champs

Au fur et à mesure que vous travaillez avec vos données dans votre flux, vous voudrez peut-être supprimer les champs inutiles. Dans le volet Profil ou dans la grille de données de toute étape de nettoyage ou d’action, sélectionnez un ou plusieurs champs et faites un clic droit ou Ctrl-clic (MacOS) et sélectionnez Supprimer pour supprimer les champs sélectionnés, ou sélectionnez Conserver uniquement (Tableau Prep Builder à partir de la version 2019.2.2 et sur le Web) pour ne conserver que les champs sélectionnés et supprimer tous les champs non sélectionnés.

![Une table de données avec des options de tri par date de commande, zone géographique et date d’expédition.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_keep_only_fields.png)

## Masquer des champs

_Pris en charge dans Tableau Prep Builder à partir de la version 2021.1.4 et dans Tableau Server ou Tableau Cloud à partir de la version 2021.1._

Si votre flux comporte des champs qui n’ont pas besoin d’être nettoyés, mais que vous souhaitez malgré tout les inclure dans votre flux, vous pouvez masquer les champs au lieu de les supprimer. Les données de ces champs ne seront pas chargées tant que vous n’aurez pas affiché les champs ou exécuté votre flux pour générer votre sortie.

Lorsque vous masquez des champs, une nouvelle fiche Profil appelée Champs masqués est automatiquement ajoutée au volet Profil, ce qui vous permet d’afficher facilement les champs de la liste lorsque vous en avez besoin.

Vous pouvez inclure des champs masqués dans la plupart des opérations, mais dans le cas des jointures, des agrégations et des permutations, le champ doit être affiché pour être utilisé dans l’un de ces types d’étape. Si vous masquez le champ après qu’il a été utilisé dans l’une de ces opérations, le champ s’affichera comme masqué et l’opération ne sera pas affectée.

Tous les champs masqués sont signalés par une icône d’œil ![Une icône en forme d’œil traversée par une ligne diagonale.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_hide_fields_icon.png).

![Une table de données avec un curseur survolant un champ masqué.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_hide_fields_output.png)

### Masquer ou afficher des champs

Pour masquer ou afficher des champs, vous devez être dans une étape des données entrantes ou dans une étape de nettoyage. Dans l’étape de nettoyage, vous pouvez masquer ou afficher les champs du volet Profil, d’une grille de données et d’une liste.

**Depuis l’étape des données entrantes**

1. Connectez-vous à vos données.
2. Dans l’étape des données entrantes, sélectionnez le champ à masquer ou à afficher.
3. Cliquez sur l’icône d’œil ![Une icône en forme d’œil traversée par une ligne diagonale.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_hide_fields_icon.png) pour masquer ou afficher le champ.
    
    La sélection de plusieurs champs dans l’étape des données entrantes est prise en charge à compter de la version 2023.1.
    
    ![Une table de données avec un curseur survolant une icône de champ masqué.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_hide_fields_input.png)

**Depuis le volet Profil**

1. Sélectionnez les champs à masquer.
2. Cliquez avec le bouton droit, Ctrl-clic (MacOS), dans le menu Options supplémentaires![Le menu Options supplémentaires représenté par 3 points.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_moreoptions_icon.png) ou dans le menu de la barre d’outils, sélectionnez Masquer le champ ou Masquer les champs.
    
    ![Une colonne de table de données sélectionnée et « Masquer les champs » sélectionné.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_hide_fields.png)
3. Une nouvelle fiche Profil est générée et affiche vos champs masqués.
    
    ![Une fiche Profil dans un flux Tableau Prep affichant des champs masqués, désignés par une icône représentant un œil traversé par une ligne.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_hide_fields_card.png)
4. Pour afficher les champs, dans la fiche Profil Champs masqués, sélectionnez un ou plusieurs champs, puis cliquez sur l’icône d’œil ![Une icône en forme d’œil traversée par une ligne diagonale.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_hide_fields_icon.png), faites un clic droit ou Ctrl-clic (MacOS) et sélectionnez Afficher les champs dans le menu.

**Depuis la liste**

1. Dans une étape de nettoyage, dans la barre d’outils, cliquez sur l’icône Liste ![Icône Liste permettant de modifier le volet Profil de fiches en une liste de champs.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_list_view_icon.png) pour passer à la liste.
2. Sélectionnez un ou plusieurs champs à masquer ou à afficher.
3. Cliquez sur l’icône d’œil ![Une icône en forme d’œil traversée par une ligne diagonale.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_hide_fields_icon.png) pour masquer ou afficher les champs.
    
    ![Une table de données avec un curseur survolant une icône de champ affiché.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_hide_fields_list.png)

## Filtres disponibles pour chaque type de données

<table class="simple-table"><tbody><tr><td><span class="uicontrol">Type de données</span></td><td><span class="uicontrol">Filtres disponibles</span></td></tr><tr><td>Chaîne</td><td>Calcul, correspondance de caractères génériques, valeurs nulles, valeurs sélectionnées</td></tr><tr><td>Nombre</td><td>Calcul, plage de valeurs, valeurs null, valeurs sélectionnées</td></tr><tr><td>Date et Date et Heure</td><td>Calcul, plage de dates, date relative, valeurs nulles, valeurs sélectionnées</td></tr></tbody></table>

## Où sont mes options de filtrage ?

Pour voir les différentes options de filtrage disponibles pour vos champs, sur la fiche Profil, dans la grille de données ou dans le volet de résultats, cliquez sur le menu Options supplémentaires![Le menu Options supplémentaires représenté par 3 points.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_moreoptions_icon.png). Pour voir le menu sur la grille de données, vous devez d’abord cliquer sur le bouton Masquer le volet Profil![Une icône représentant un rectangle avec deux rectangles plus petits au-dessus.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_hide_show_profileicon.png), puis sur Options supplémentaires![Le menu Options supplémentaires représenté par 3 points.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_moreoptions_icon.png).

<table><tbody><tr><td><img src="https://help.tableau.com/current/prep/fr-fr/Img/prep_filter_context2.png" alt="Le menu Options supplémentaires - Filtres pour un champ de date."></td><td><img src="https://help.tableau.com/current/prep/fr-fr/Img/prep_filterdatagrid2.png" alt="Le menu Filtres - Options supplémentaires pour un champ de texte."></td></tr></tbody></table>

## Filtre de calcul

Lorsque vous sélectionnez Calcul, la boîte de dialogue Ajouter un filtre s’ouvre. Entrez le calcul, vérifiez qu’il est valide et cliquez sur Enregistrer. Depuis la version 2021.4.1, vous pouvez également inclure des paramètres dans les filtres de calcul. Pour plus d’informations, consultez [Appliquer des paramètres utilisateur aux calculs de filtre](https://help.tableau.com/current/prep/fr-fr/prep_parameters.htm#filter_parameters).

**Remarque :** dans l’étape des données entrantes, c’est le seul type de filtre disponible. Tous les autres types de filtres sont disponibles dans les fiches Profil, la grille de données ou le volet de résultats.

![L’éditeur de calcul montrant comment ajouter un filtre avec un champ calculé.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_filter_calc.png)

## Filtre Valeurs sélectionnées

Dans Tableau Prep Builder à partir de la version 2019.2.3 et sur le Web, pouvez maintenant utiliser le filtre Valeurs sélectionnées pour sélectionner les valeurs que vous voulez conserver ou exclure pour un champ, même les valeurs qui ne sont pas dans votre échantillon. Dans le volet de droite, cliquez sur l’onglet Conserver seulement ou Exclure pour sélectionner votre action. Entrez les termes de recherche pour rechercher des valeurs ou cliquez sur Ajouter une valeur ![Un bouton avec un signe Plus.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_addicon.png) pour ajouter des valeurs qui sont dans votre ensemble de données mais qui ne sont pas incluses dans votre échantillon. Cliquez sur Terminé pour appliquer votre filtre.

**Remarque :** ce filtre n’est pas disponible pour les types d’étape Agrégation ou Permutation.

![Valeurs sélectionnées pour un filtre.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_select_filter2.png)

## Filtre Plage de valeurs

Filtrez les valeurs qui se situent à l’intérieur d’une plage spécifique. Lorsque vous sélectionnez Plage de valeurs, vous pouvez spécifier une plage ou définir des valeurs minimum ou maximum.

![La boîte de dialogue du filtre pour une plage de dates, affichant l’onglet Plage.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_filter_range.png)

## Filtre Plage de dates

Filtrez les valeurs qui se situent à l’intérieur d’une plage de dates spécifique. Lorsque vous sélectionnez Plage de dates, vous pouvez spécifier une plage de dates ou définir une date minimum ou maximum.

![La boîte de dialogue du filtre pour la plage de dates, affichant l’onglet Minimum.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_filter_date_range.png)

## Filtre de dates relatives

Utilisez le filtre Dates relatives pour spécifier l’intervalle exact d’années, de trimestres, de mois, de semaines ou de jours que vous voulez voir dans vos données. Vous pouvez également configurer un ancrage relatif à une date spécifique et inclure les valeurs null.

**Remarque :** les périodes de dates « Dernier » incluent l’unité de temps actuelle complète, même si certaines dates n’ont pas encore eu lieu. Par exemple, si vous sélectionnez le mois dernier et que la date actuelle est le 7 janvier, Tableau affiche les dates allant du 1er janvier au 31 janvier.

![La boîte de dialogue du filtre de dates relatives.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_filter_date.png)

## Filtre Correspondance avec des caractères génériques

Lorsque vous sélectionnez Correspondance avec des caractères génériques, vous pouvez filtrer les valeurs de champ de manière à conserver ou exclure les valeurs correspondant à une tendance. Dans l’éditeur de filtres, sélectionnez l’onglet Conserver uniquement ou Exclure, entrez une valeur de correspondance, puis définissez les critères Options de correspondance pour renvoyer les valeurs que vous recherchez.

Les résultats filtrés s’affichent dans le volet gauche de l’éditeur de filtre afin que vous puissiez les consulter et expérimenter avec les résultats. Une fois que vous avez obtenu les résultats souhaités, cliquez sur Terminé pour appliquer votre modification.

![Un filtre permettant aux utilisateurs d’inclure ou d’exclure des produits correspondant à une chaîne de texte générique.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_filter_wcmatch.png)

## Filtre Valeurs null

Lorsque vous sélectionnez Valeurs null, vous pouvez filtrer les valeurs du champ sélectionné de manière à afficher uniquement les valeurs null ou exclure toutes les valeurs null.

![La boîte de dialogue du filtre pour les valeurs null.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_filter_null.png)