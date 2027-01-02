---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 579c5869dede472104f6b0e7eccc28daa109fbc3fca5d713a856f2e86d1038fe
title: Afficher ou masquer des valeurs manquantes ou des lignes et des colonnes vides
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/missing_values.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/missing_values.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 35392325bb37a4dc12163729d7ae53f2fa8dacf360bad44bf6e3bdb2983125c0
description: Show or hide missing values, empty rows, and empty columns in a view.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Afficher ou masquer des valeurs manquantes ou des lignes et des colonnes vides

Lorsque vous utilisez des dates ou des classes numériques, Tableau affiche uniquement les valeurs représentées dans vos données. Si vos données ne contiennent pas la totalité de la plage de valeurs, les valeurs manquantes ne sont pas affichées.

Examinez l’ensemble de données suivant. Il contient une colonne pour **Mois** et une colonne pour **Taille**. Il existe des lignes pour janvier à mai et pour septembre à décembre, et aucune donnée n’a été enregistrée pour juin, juillet ou août. Si vous créez un graphique en courbes dans Tableau, les mois manquants ne seront pas affichés. Vous pouvez afficher les mois manquants pour montrer qu’aucune donnée n’a été enregistrée pendant cette période.

![](/tableau/current/fr-ca/public/desktop/fr-ca/Img/missing_values_0.png "un petit ensemble de données sans aucune ligne pour juin, juillet ou août")

## Afficher les valeurs manquantes à partir d’une plage connue

Tableau peut trouver les mois manquants de juin, juillet et août à partir de cet exemple d’ensemble de données, car il existe un domaine possible clairement défini, par exemple pour les dates ou les classes numériques. Si vos données contiennent lundi, mardi, mercredi, samedi et dimanche, Tableau peut compléter les valeurs manquantes par jeudi et vendredi. Cependant, si votre ensemble de données est une liste de couleurs telles que turquoise, vert, bleu et jaune, Tableau ne pourra pas trouver les valeurs manquantes, car il n’existe aucun véritable moyen de savoir quelles devraient être les autres valeurs.

Si vous ne voyez pas s’afficher l’option Afficher les valeurs manquantes, vos données ne remplissent pas les conditions permettant à Tableau de déterminer les valeurs manquantes.

### Changer les valeurs manquantes

Par défaut, les valeurs d’en-tête manquantes d’une plage de dates ou de classes numériques ne sont pas affichées. Dans cet exemple, l’axe des x va de mai à septembre.

![Un graphique en courbes qui affiche les données de vente de janvier à décembre.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/missing_values1.png)

Vous pouvez afficher les valeurs d’en-tête manquantes pour indiquer des données incomplètes.

- Faites un clic droit (Ctrl+clic sur Mac) sur les en-têtes de date ou de classe et cochez Afficher les valeurs manquantes.

![Un menu avec l’option permettant d’afficher les valeurs manquantes.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/missing_values3.png)

Dans cet exemple, l’axe des x est mis à jour pour inclure les en-têtes de juin, juillet et août.

![Un graphique en courbes montrant les tendances des ventes sur 12 mois, avec des valeurs manquantes au milieu.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/missing_values2.png)

Pour rétablir le comportement par défaut, vous pouvez désactiver l’option Afficher les valeurs manquantes.

- Faites un clic droit (Ctrl+clic sur Mac) sur les en-têtes de date ou de classe et décochez Afficher les valeurs manquantes.

## Valeur Null c. manquante

Il existe une différence entre les valeurs d’en-tête manquantes et les données nulles. Dans l’exemple des mois manquants, les lignes de juin, juillet et août sont complètement absentes de l’ensemble de données. Mars est présent comme ligne dans les données, mais la valeur de la colonne Taille pour Mars est manquante. Il s’agit d’une valeur Null.

![](/tableau/current/fr-ca/public/desktop/fr-ca/Img/missing_vs_null.png "un petit ensemble de données avec une cellule vide pour février et aucune ligne pour juin, juillet ou août")

Dans une visualisation, il existe un indicateur Null uniquement pour les valeurs Null, et non pour les lacunes dues à des valeurs d’en-tête manquantes.

![](/tableau/current/fr-ca/public/desktop/fr-ca/Img/missing_vs_null_2.png "Un graphique en courbes avec des lacunes dues à des valeurs Null et des valeurs manquantes")

Vous pouvez remplacer les valeurs Null par un champ calculé utilisant la fonction ZN(). ZN remplace les valeurs Null (mais pas les valeurs d’en-tête manquantes) par des zéros. La taille pour mars est Null, donc `ZN(Size)` mettrait un zéro pour mars. En revanche, il n’y a aucune ligne pour juin, juillet et août. ZN ne crée pas de lignes ni n’ajoute de zéros pour ces mois, car ils sont manquants plutôt que Null.

![](/tableau/current/fr-ca/public/desktop/fr-ca/Img/missing_vs_null_3.png "deux graphiques à barres avec des informations manquantes pour plusieurs mois. L’un d’eux contient également une valeur Null, et l’autre contient 0")

Consultez la section [Fonctions de nombre](https://help.tableau.com/current/public/desktop/fr-ca/functions_functions_number.htm) pour plus d’informations sur la fonction ZN, ou la section [Mettre en forme les valeurs nulles](https://help.tableau.com/current/public/desktop/fr-ca/formatting_specific_numbers.htm#Format_null_values) pour plus d’informations sur la gestion des valeurs Null.

**Remarque :** vous pouvez également effectuer des calculs sur les valeurs manquantes qui s’affichent dans la vue. Pour ce faire, ouvrez le menu Analyse en haut, puis sélectionnez Déduire les propriétés des valeurs manquantes. Pour un exemple, consultez [Modélisation prédictive avec des repères générés](https://help.tableau.com/current/public/desktop/fr-ca/predictions_generated_marks.htm).

## Afficher et masquer des lignes et des colonnes vides

Disponible dans Tableau Desktop uniquement.

Lorsque vous travaillez avec des champs qui ne sont ni des dates ni des classes numériques, Tableau masque par défaut les lignes et les colonnes vides.

Supposons, par exemple, que vous deviez examiner les clubs d’étudiants et les étudiants qui en font partie. S’il y a un étudiant qui n’est pas dans un club, son nom n’apparaîtra pas dans une visualisation qui ne contient que des dimensions de l’étudiant et du club. Il est possible d’afficher les lignes vides en sélectionnant Analyse > Disposition de la table \> Afficher les lignes vides.

<table class="table--plain"><colgroup><col style="width: 50%;"><col><col></colgroup><tbody><tr><td><p><b>Lignes vides masquées (par défaut)</b></p><p>Jay n’est dans aucun club, il n’y a donc pas de ligne pour l’étudiant Jay. Chaque ligne possède un repère d’espace réservé (Abc).</p></td><td><p><b>Lignes vides affichées</b></p><p>Jay n’est dans aucun club, mais des lignes vides sont affichées. Il y a donc une ligne pour Jay sans repère d’espace réservé (Abc).</p></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/missing_values5.png" alt="Un graphique à barres horizontales du total des heures travaillées par trois employés."></td><td><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/missing_values4.png" alt="Un graphique à barres horizontales du total des heures travaillées par quatre employés."></td></tr></tbody></table>

De la même manière, pour afficher les colonnes vides, sélectionnez Analyse > Disposition de la table \> Afficher les colonnes vides.

**Remarque** : Si vous travaillez avec des relations multi-faits dans des sources de données comportant plusieurs tables de base, il se peut qu’une logique plus complexe détermine l’apparition de valeurs Null dans les lignes vides. Pour plus d’informations, consultez [À propos des modèles de données avec relations multi-faits](https://help.tableau.com/current/public/desktop/fr-ca/datasource_mfr_multiple_base_tables.htm).