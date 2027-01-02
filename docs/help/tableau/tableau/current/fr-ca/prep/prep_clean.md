---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0e8d4c1ad58446eade6ad88a11b336da1f99fd9c3e68a2a67185f73e0170c4e8
title: Nettoyer et organiser les données dans Tableau Prep
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/prep/prep_clean.md
canonical_url: https://help.tableau.com/current/prep/fr-ca/prep_clean.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1ee018f1fc8d107c8811205a97ee81ad2a1ce39d80e1739a789c00f0add7ef8a
description: Clean and shape data in Tableau Prep using cleaning operations including grouping, splitting, and field management.
---
[Passer au contenu principal](#main-content)

# Nettoyer et organiser les données

Tableau Prep propose diverses opérations de nettoyage que vous pouvez utiliser pour nettoyer et réorganiser vos données. Le nettoyage des données désordonnées facilite la combinaison et l’analyse de vos données ou permet à d’autres personnes de comprendre plus facilement vos données lorsque vous partagez vos ensembles de données.

Vous pouvez également nettoyer vos données à l’aide d’une étape de permutation ou une étape de script pour appliquer des scripts R ou Python à votre flux. Les étapes de script ne sont pas prises en charge dans Tableau Cloud. Pour plus d’informations, consultez [Permuter vos données](https://help.tableau.com/current/prep/fr-ca/prep_pivot.htm) ou [Utiliser des scripts R et Python dans votre flux](https://help.tableau.com/current/prep/fr-ca/prep_scripts.htm).

## À propos des opérations de nettoyage

Vous nettoyez les données en appliquant des opérations de nettoyage telles que le filtrage, l’ajout, le changement de nom, la scission, le regroupement ou la suppression de champs. Vous pouvez effectuer des opérations de nettoyage dans la plupart des étapes de votre flux. Vous pouvez également effectuer des opérations de nettoyage dans la grille de données lors d’une étape de nettoyage.

Vous pouvez appliquer des opérations de nettoyage limitées à l’étape de saisie et vous ne pouvez pas appliquer d’opérations de nettoyage à l’étape de sortie. Pour plus d’informations sur l’application d’opérations de nettoyage à l’étape de saisie, consultez [Appliquer des opérations de nettoyage à une étape de saisie](https://help.tableau.com/current/prep/fr-ca/prep_configure_dastaset.htm#clean_input).

**Remarque** : Depuis la version 2026.3, vous pouvez effectuer une recherche par mot clé à l’aide de la nouvelle option de recherche de la barre d’outils, afin de trouver rapidement dans votre flux une étape, un champ, un calcul spécifiques, etc., et accéder à cet emplacement pour effectuer des opérations de nettoyage. Pour plus d’informations, consultez [Rechercher dans votre flux](https://help.tableau.com/current/prep/fr-ca/prep_explore.htm#search-your-flow).

### Opérations de nettoyage disponibles

La table suivante montre les opérations de nettoyage disponibles dans chaque type d’étape :

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Entrée</b></td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Nettoyage</b></td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Agrégation</b></td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Permutation</b></td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Jointure</b></td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Union</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">Nouvelles lignes</span></td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Sortie</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Filtrer</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Regrouper les valeurs</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Nettoyer</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Convertir des dates</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Scinder les valeurs</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Renommer le champ</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Renommer les champs (en bloc)</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Dupliquer le champ</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Conserver uniquement le champ</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Supprimer le champ</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Créer un champ calculé</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Modifier la valeur</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Modifier le type de données</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyB-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyB-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyB-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyB-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyB-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyB-Column1-Body1">X</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="text-align: center;">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyA-Column1-Body1">&nbsp;</td></tr></tbody></table>

À mesure que vous modifiez vos données, des annotations sont ajoutées à l’étape correspondante dans le volet Flux et une entrée est ajoutée dans le volet Modifications pour enregistrer vos actions. Si vous apportez des modifications dans l’étape de saisie, l’annotation s’affiche à gauche de l’étape dans le volet Flux et s’affiche également dans le Profil de saisie de la liste des champs.

L’ordre d’application de vos modifications a une incidence. Les modifications apportées dans les types d’étape Agrégation, Permutation, Jointure et Union sont effectuées soit avant, soit après ces actions de nettoyage, selon l’emplacement du champ où vous effectuez la modification. L’emplacement où la modification a été effectuée s’affiche dans le volet Modifications de l’étape.

L’exemple suivant montre les modifications apportées à plusieurs champs dans une étape de jointure. La modification est effectuée avant l’action de jointure afin de générer des résultats corrigés.

![Un exemple Tableau Prep montrant les modifications apportées à plusieurs champs dans une étape de jointure. La modification est effectuée avant l’action de jointure afin de générer des résultats corrigés.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_orderops.png)

### Ordre des opérations

Les tableaux suivants montrent où l’action de nettoyage est effectuée dans les types d’étape Agrégation, Permutation, Jointure et Union, selon l’emplacement du champ dans l’étape.

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col><col><col><col><col><col><col><col></colgroup><tbody><tr><th><b>Action</b>/Type d’étape&nbsp;:</th><th>Agrégation</th><th>Agrégation</th><th>Permutation</th><th>Permutation</th><th>Jointure</th><th>Jointure</th><th>Union</th><th>Union</th><th>Nouvelles lignes</th></tr><tr><td><i>Emplacement du champ&nbsp;:</i></td><td style="font-style: italic;">Champs groupés</td><td style="font-style: italic;">Champs agrégés</td><td style="font-style: italic;">Pas en permutation</td><td style="font-style: italic;">Créé à partir d’une permutation</td><td style="font-style: italic;">Inclus dans un tableau*</td><td style="font-style: italic;">Inclus dans les deux tableaux*</td><td style="font-style: italic;">Champs incompatibles</td><td style="font-style: italic;">Champs combinés</td><td style="font-style: italic;">Champ utilisé pour générer des lignes</td></tr><tr><td><span class="uicontrol">Filtrer</span></td><td>Avant l’agrégation</td><td>Après l’agrégation</td><td>Avant la permutation</td><td>Après la permutation</td><td>Avant la jointure</td><td>Après la jointure</td><td>Avant l’union</td><td>Après l’union</td><td>Après les nouvelles lignes</td></tr><tr><td><span class="uicontrol">Regrouper les valeurs</span></td><td>S.O.</td><td>S.O.</td><td>Avant la permutation</td><td>Après la permutation</td><td>Avant la jointure</td><td>Après la jointure</td><td>Avant l’union</td><td>Après l’union</td><td>Après les nouvelles lignes</td></tr><tr><td><span class="uicontrol">Nettoyer</span></td><td>S.O.</td><td>S.O.</td><td>Avant la permutation</td><td>Après la permutation</td><td>Avant la jointure</td><td>Après la jointure</td><td>Avant l’union</td><td>Après l’union</td><td>Après les nouvelles lignes</td></tr><tr><td><span class="uicontrol">Convertir des dates</span></td><td>Avant l’agrégation</td><td>Après l’agrégation</td><td>Avant la permutation</td><td>Après la permutation</td><td>Avant la jointure</td><td>Après la jointure</td><td>Avant l’union</td><td>Après l’union</td><td>Après les nouvelles lignes</td></tr><tr><td><span class="uicontrol">Scinder les valeurs</span></td><td>S.O.</td><td>S.O.</td><td>Avant la permutation</td><td>Après la permutation</td><td>Avant la jointure</td><td>Après la jointure</td><td>Avant l’union</td><td>Après l’union</td><td>Après les nouvelles lignes</td></tr><tr><td><span class="uicontrol">Renommer le champ</span></td><td>S.O.</td><td>S.O.</td><td>Avant la permutation</td><td>Après la permutation</td><td>Avant la jointure</td><td>Après la jointure</td><td>Avant l’union</td><td>Après l’union</td><td>Avant les nouvelles lignes</td></tr><tr><td><span class="uicontrol">Dupliquer le champ</span></td><td>S.O.</td><td>S.O.</td><td>Avant la permutation</td><td>Après la permutation</td><td>Avant la jointure</td><td>Après la jointure</td><td>Avant l’union</td><td>Après l’union</td><td>Après les nouvelles lignes</td></tr><tr><td><span class="uicontrol">Conserver uniquement le champ</span></td><td>Après l’agrégation</td><td>Après l’agrégation</td><td>Avant la permutation</td><td>Après la permutation</td><td>Avant la jointure</td><td>Après la jointure</td><td>Avant l’union</td><td>Après l’union</td><td>Après les nouvelles lignes</td></tr><tr><td><span class="uicontrol">Supprimer le champ</span></td><td>Supprime de l’agrégation</td><td>Supprime de l’agrégation</td><td>Avant la permutation</td><td>Après la permutation</td><td>Avant la jointure</td><td>Après la jointure</td><td>Avant l’union</td><td>Après l’union</td><td>Après les nouvelles lignes</td></tr><tr><td><span class="uicontrol">Créer un champ calculé</span></td><td>S.O.</td><td>S.O.</td><td>Avant la permutation</td><td>Après la permutation</td><td>Après la jointure</td><td>Après la jointure</td><td>Avant l’union</td><td>Après l’union</td><td>Après les nouvelles lignes</td></tr><tr><td><span class="uicontrol">Modifier la valeur</span></td><td>S.O.</td><td>S.O.</td><td>Avant la permutation</td><td>Après la permutation</td><td>Avant la jointure</td><td>Après la jointure</td><td>Avant l’union</td><td>Après l’union</td><td>Après les nouvelles lignes</td></tr><tr><td><span class="uicontrol">Modifier le type de données</span></td><td>Avant l’agrégation</td><td>Après l’agrégation</td><td>Avant la permutation</td><td>Après la permutation</td><td>Avant la jointure</td><td>Avant la jointure</td><td>Avant l’union</td><td>Après l’union</td><td>Avant les nouvelles lignes</td></tr></tbody></table>

**Remarque :** pour les jointures, si le champ est un champ calculé créé à l’aide d’un champ issu d’une autre table, la modification est appliquée avant la jointure. Si le champ est créé avec des champs issus des deux tables, la modification est appliquée après la jointure.

## Appliquer des opérations de nettoyage

Pour appliquer des opérations de nettoyage à des champs, utilisez les options de la barre d’outils ou cliquez sur Options supplémentaires ![Le menu Plus d’options représenté par trois points.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_moreoptions_icon.png) dans la fiche Profil du champ, la grille de données ou le volet Résultats pour ouvrir le menu.

Dans les types d’étape Agrégation, Permutation, Jointure et Union, le menu Options supplémentaires ![Le menu Plus d’options représenté par trois points.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_moreoptions_icon.png) est disponible dans les fiches Profil du volet Résultats et la grille des données correspondante. Si vous effectuez les mêmes opérations de nettoyage ou actions à plusieurs reprises tout au long de votre flux, vous pouvez copier et coller vos étapes, actions ou même champs. Pour plus d’informations, consultez [Copier des étapes, des actions et des champs](https://help.tableau.com/current/prep/fr-ca/prep_copy_reuse_steps.htm).

<table><colgroup><col style="width: 474px;"><col></colgroup><tbody><tr><th>Barre d’outils du volet Profil</th><th>Menu déroulant</th></tr><tr><td><p><img src="https://help.tableau.com/current/prep/fr-ca/Img/prep_toolbar.png" alt="La barre d’outils de Tableau Prep."></p></td><td><p><img src="https://help.tableau.com/current/prep/fr-ca/Img/prep_title_case.png" alt=""></p></td></tr></tbody></table>

### Sélectionner votre vue

Vous pouvez effectuer des opérations de nettoyage en dehors des volets Profil ou Résultats dans la grille de données ou dans la vue Liste. Utilisez la barre d’outils d’affichage ![Une barre de recherche avec des icônes d’une feuille de calcul et d’une recherche.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_view_toolbar.png) pour modifier votre vue, puis cliquez sur Options supplémentaires![Le menu Plus d’options représenté par trois points.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_moreoptions_icon.png) sur un champ pour ouvrir le menu de nettoyage.

- Afficher le volet Profil ![Icône Afficher le volet Profil.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_show_profile_pane.png) : il s’agit de la vue par défaut. Sélectionnez ce bouton pour revenir à la vue du volet Profil ou du volet Résultats.
    
    ![Une séquence de graphiques à barres qui affichent les détails de chaque commande, tels que son identifiant, la date de la commande et la zone géographique vers laquelle elle a été expédiée, etc.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_profile_pane_view.png)
- Afficher la grille de données ![Icône Grille de données.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_show_datagrid.png) : Réduisez le volet Profil ou Résultats pour développer et afficher uniquement la grille de données. Cette vue fournit une vue plus détaillée de vos données et peut être utile lorsque vous devez travailler avec des valeurs de champ spécifiques. Une fois que vous avez sélectionné cette option, cet état de vue persiste à travers toutes les étapes de votre flux, mais vous pouvez le modifier à tout moment.
    
    **Remarque :** les opérations de nettoyage ne sont pas toutes disponibles dans la grille de données. Par exemple, si vous souhaitez modifier une valeur en ligne, vous devez utiliser le volet Profil.
    
    ![La grille de données s’affiche uniquement dans un flux Tableau Prep.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_datagrid_view.png)
- Afficher la vue Liste ![Icône Liste des champs.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_show_list.png) (Tableau Prep Builderen ligne) : Convertissez le volet Profil ou le volet Résultats en une liste. Une fois que vous avez sélectionné cette option, cet état de vue persiste à travers toutes les étapes de votre flux, mais vous pouvez le modifier à tout moment.
    
    Dans cette vue, vous pouvez :
    
    - Sélectionner et supprimer plusieurs lignes à l’aide de l’option X.
    - Sélectionner et masquer ou afficher plusieurs lignes à l’aide de l’option ![Une icône en forme d’œil traversée par une ligne diagonale.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_hide_fields_icon.png).
    - Renommer les champs en bloc.
    - Utilisez le menu Options supplémentaires![Le menu Plus d’options représenté par trois points.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_moreoptions_icon.png) pour appliquer des opérations aux champs sélectionnés.
        
        Si vous affectez un type de données au champ ou sélectionnez Filtrer, Regrouper les valeurs, Nettoyer ou Scinder les valeurs, vous êtes renvoyé à la vue Profil ou Résultats pour terminer ces actions. Toutes les autres options peuvent être exécutées dans la vue Liste.
        
        ![Les options de menu permettent de nettoyer un champ dans la vue Liste.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_list_view2.png)

### Suspendre les mises à jour des données pour améliorer les performances

Lorsque vous effectuez des opérations de nettoyage de vos données, Tableau Prep applique vos modifications au fur et à mesure pour vous présenter les résultats immédiatement. Pour gagner un temps de traitement précieux lorsque vous connaissez les modifications à apporter et que vous n’avez pas besoin de commentaires immédiats à chaque modification, vous pouvez améliorer les performances en interrompant les mises à jour de données.

Lorsque vous suspendez les mises à jour des données, vous pouvez effectuer toutes vos modifications en une seule fois, puis redémarrer les mises à jour pour voir vos résultats. Vous pouvez redémarrer les mises à jour des données et activer toutes les opérations disponibles à tout moment.

Besoin d’aide pour déboguer un flux lent? Essayez d’activer l’option Activer la journalisation des requêtes dans le menu Aide > Paramètres et performances. Pour plus d’informations, consultez [Activer la journalisation des requêtes](https://help.tableau.com/current/prep/fr-ca/prep_troubleshoot.htm#enable-query-logging).

**Remarque :** lorsque vous suspendez les mises à jour des données, toutes les opérations qui vous demandent de voir vos valeurs sont désactivées. Par exemple, si vous voulez appliquer un filtre aux valeurs sélectionnées, vous devez voir les valeurs que vous voulez exclure.

1. Dans le menu du haut, cliquez sur Suspendre les mises à jour de données pour suspendre les mises à jour.
    
    ![Le bouton Pause sur l’écran Tableau Prep Builder.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_pause_updates.png)
2. Tableau Prep convertit le volet Profil en une vue Liste. Dans la liste, utilisez le menu Options supplémentaires![Le menu Plus d’options représenté par trois points.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_moreoptions_icon.png) pour appliquer des opérations aux champs sélectionnés. Si l’opération nécessite que vous voyiez vos valeurs, elle est désactivée. Pour activer l’opération, vous devez redémarrer les mises à jour des données.
    
    Pour plus d’informations sur l’utilisation du mode vue Liste, consultez [Sélectionner votre vue](#select_view).
    
    ![Le menu Plus d’options (trois points) s’ouvre et un bouton Reprendre apparaît dans un menu déroulant.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_pause_updates2.png)
3. Pour voir les résultats de vos modifications ou activer une fonctionnalité désactivée, redémarrez les mises à jour des données. Cliquez sur le bouton Redémarrer les mises à jour des données, cliquez sur le bouton Reprendre dans la boîte de dialogue du menu ou dans la bannière de message en haut du volet Flux.
    
    **Remarque :** Tableau Prep Builder vous offre la possibilité de reprendre les mises à jour directement à partir du menu. Si vous modifiez des flux sur le Web, vous devrez reprendre les mises à jour à partir du menu du haut.
    
    ![L’écran de flux est interrompu. Le bouton Reprendre est mis en surbrillance en haut de la page.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_pause_resume_updates.png)

### Appliquer des opérations de nettoyage

Pour appliquer des opérations de nettoyage à un champ, procédez comme suit :

1. Dans le volet Profil, dans la grille de données, dans le volet Résultats ou dans la vue Liste, sélectionnez le champ auquel vous souhaitez apporter des modifications.
2. Dans la barre d’outils ou le menu Options supplémentaires ![Le menu Plus d’options représenté par trois points.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_moreoptions_icon.png) du champ, faites votre choix parmi les options suivantes :
    - Filtrer ou Filtrer les valeurs : sélectionnez l’une des options de filtre, faites un clic droit (ou Ctrl+clic sur MacOS) sur une valeur de champ pour conserver ou exclure des valeurs. Vous pouvez également utiliser le filtre Valeurs sélectionnées pour choisir et sélectionner les valeurs à filtrer, y compris les valeurs non comprises dans votre échantillon de flux. Pour plus d’informations sur les options de filtre, consultez [Filtrer vos données](https://help.tableau.com/current/prep/fr-ca/prep_filter.htm).
    - Regrouper les valeurs (Regrouper et remplacer dans les versions précédentes) : sélectionnez manuellement les valeurs ou utilisez le regroupement automatique. Vous pouvez aussi sélectionner plusieurs valeurs dans la fiche Profil et faire un clic droit (ou Ctrl+clic sur MacOS) pour regrouper ou dégrouper des valeurs ou encore modifier la valeur de regroupement. Pour plus d’informations sur l’utilisation de l’option Regrouper les valeurs, consultez [Associer automatiquement des valeurs à une valeur standard à l’aide de la correspondance approximative](#fuzzy_match).
    - Nettoyer : faites votre choix dans la liste d’opérations de nettoyage rapides à appliquer à toutes les valeurs du champ.
    - Convertir des dates : pour les champs affectés à un type de données Date ou Date et heure, faites votre choix dans la liste d’opérations de nettoyage rapide DATEPART pour convertir vos valeurs de champ de date en une valeur d’entier représentant une année, un trimestre, un mois, une semaine, un jour, ou une valeur de date et d’heure. Vous pouvez également choisir parmi deux opérations de nettoyage rapide DATENAME, jour de la semaine ou nom du mois, pour convertir les valeurs de votre champ de date.
        - Exercice financier personnalisé : si votre exercice financier ne commence pas en janvier, vous pouvez définir un mois fiscal personnalisé pour convertir la date en utilisant ce mois au lieu du mois de janvier par défaut.
        - Ce paramètre s’applique par champ individuel, donc si vous souhaitez appliquer un exercice financier personnalisé à d’autres champs, répétez cette même étape.
        - Pour ouvrir la boîte de dialogue, dans le menu Options supplémentaires![Le menu Plus d’options représenté par trois points.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_moreoptions_icon.png), sélectionnez Convertir les dates \> Exercice financier personnalisé.
            
            ![Un menu permettant de définir un exercice financier personnalisé sur un champ, avec des options pour la conversion de date, la sélection de date et la date de début.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_custom_fiscal_year.png)
    - Scinder les valeurs : Scindez les valeurs automatiquement en fonction d’un séparateur commun ou utilisez la scission personnalisée pour spécifier la façon dont vous souhaitez scinder les valeurs de champ. La scission automatique et la scission personnalisée fonctionnent de la même manière que dans Tableau Desktop. Pour plus d’informations, consultez [Fractionner un champ en champs multiples](https://help.tableau.com/current/pro/desktop/fr-ca/split.htm) dans l’aide de Tableau Desktop et l’aide de la création Web.
    - Renommer le champ : modifiez le nom du champ.
    - Dupliquer le champ : créez une copie de votre champ et de vos valeurs.
    - Conserver uniquement le champ : conservez uniquement le champ sélectionné et excluez tous les autres champs de l’étape.
    - Créer un champ calculé : écrivez un calcul personnalisé dans l’éditeur de calcul ou utilisez l’éditeur de calcul visuel pour créer des calculs de niveau de détail, de classement ou de nombre de lignes. Pour plus d’informations, consultez [Créer des calculs de niveau de détail, de classement et de section](https://help.tableau.com/current/prep/fr-ca/prep_calculations.htm).
    - Publier en tant que rôle de données : créez des rôles de données personnalisés que vous pouvez ensuite appliquer à vos champs pour valider les valeurs des champs lors du nettoyage des données. Pour plus d’informations sur cette option, consultez [Créer des rôles de données personnalisés](https://help.tableau.com/current/prep/fr-ca/prep_validate_data.htm#custom_data_roles).
    - Masquer le champ : si vous souhaitez conserver des champs dans votre flux mais que vous n’avez pas besoin de les nettoyer, vous pouvez les masquer au lieu de les supprimer. Pour plus d’informations, consultez [Masquer des champs](https://help.tableau.com/current/prep/fr-ca/prep_filter.htm#hide_fields).
    - Supprimer : Supprimez le champ du flux.
3. Pour modifier une valeur, faites un clic droit ou Ctrl+clic (MacOS) sur une ou plusieurs valeurs, et sélectionnez Modifier la valeur puis entrez une nouvelle valeur. Vous pouvez également sélectionner Remplacer par une valeur nulle pour remplacer les valeurs par une valeur nulle ou double-cliquer sur un champ pour le modifier directement. Pour plus d’informations sur la modification des valeurs de champ, consultez [Modifier des valeurs de champ](#editvalues).
4. Vérifiez le résultat de ces opérations dans le volet Profil, les volets Résumé ou la grille de données.

### Renommer les champs en bloc

_Pris en charge dans Tableau Prep Builder à partir de la version 2021.2.1. Pris en charge dans Tableau Prep sur le Web et dans Tableau Server et Tableau Cloud version 2021.2 et versions ultérieures._

Utilisez l’option Renommer les champs pour renommer plusieurs champs en bloc. Recherchez des parties d’un nom de champ pour le remplacer ou le supprimer, ou ajoutez des préfixes ou des suffixes à tous les champs ou à certains champs de votre ensemble de données.

Vous pouvez également appliquer automatiquement la même modification à tous les champs ajoutés par la suite qui correspondent à vos critères en cochant la case Renommer automatiquement les nouveaux champs lors de vos modifications.

**Remarque :** cette option n’est disponible que dans un type d’étape Nettoyage.

1. Dans une étape de Nettoyage, dans la barre d’outils, sélectionnez Renommer les champs.
    
    ![Bouton Renommer les champs dans la barre d’outils.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_rename_fields_toolbar.png)
    
    Votre vue est automatiquement convertie en vue Liste et affiche tous les champs de votre flux. Vous pouvez utiliser l’option Rechercher dans la barre d’outils pour affiner vos résultats.
    
    ![Option permettant de remplacer le texte de chaque champ lors du changement de nom des champs.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_rename_fields.png)
    
    Tous les champs sont sélectionnés par défaut. Désélectionnez la case supérieure pour effacer la sélection de tous les champs et sélectionner manuellement uniquement les champs que vous souhaitez modifier.
2. Dans le volet Renommer les champs, vous avez le choix entre les options suivantes :
    - Remplacer le texte : dans le champ Trouver le texte, recherchez le texte correspondant à l’aide des Options de recherche, puis saisissez le texte de remplacement dans le champ Remplacer par. Pour rechercher des espaces vides, appuyez sur la barre d’espace dans le champ Trouver le texte.
        
        **Remarque :** le fait de renommer des champs ne peut pas résulter en des noms de champs vides ou en double.
        
        ![Options de recherche pour rechercher du texte qui contient, commence par et se termine par.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_rename_fields_search_options.png)
    - Ajouter un préfixe : ajoutez un texte au début de tous les noms de champs sélectionnés.
    - Ajouter un suffixe : ajoutez un texte à la fin de tous les noms de champs sélectionnés.
        
        Au fur et à mesure que vous effectuez vos entrées, vos résultats s’affichent dans le volet vue Liste.
        
        ![Option pour renommer les champs en ajoutant un suffixe à chaque champ.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_rename_fields_suffix.png)
3. (facultatif) Sélectionnez Renommer automatiquement les nouveaux champs pour appliquer automatiquement ces mêmes modifications aux nouveaux champs qui correspondent à vos critères de remplacement lorsque vos données sont actualisées.
4. Cliquez sur Renommer pour Appliquer les modifications et fermer le volet. Le bouton Renommer affiche le nombre de champs affectés par vos modifications.
    
    ![Bouton Renommer les champs.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_rename_fields_button.png)

## Afficher vos modifications

Les différents types d’opérations de nettoyage sont représentés par des icônes à travers les différentes étapes de votre flux. Si plus de quatre types d’opérations sont appliqués à une étape, trois points de suspension apparaissent sur l’étape. Survolez ces icônes pour voir les annotations indiquant les opérations appliquées, ainsi que leur ordre d’exécution.

Dans Tableau Prep Builder à partir de la version 2019.1.3 et en ligne, vous pouvez cliquer sur une annotation sur l’icône de modification dans une étape du volet Flux ou sur une fiche Profil dans le volet Profil ou Résultats. La modification et le champ affecté seront mis en évidence dans le volet Modifications ainsi que dans le volet Profil ou Résultats.

<table style="width: 100%;"><colgroup><col style="width: 509px;"><col></colgroup><tbody><tr><td><img src="https://help.tableau.com/current/prep/fr-ca/Img/prep_focus_annotations.png" alt="Un diagramme de flux de données qui montre le processus de nettoyage des dates dans la source de données avec des calculs. "></td><td><img src="https://help.tableau.com/current/prep/fr-ca/Img/prep_focus_annotations1.png" alt="Une table de données qui montre la corrélation entre les jours d’expédition et l’année de vente des articles retournés."></td></tr></tbody></table>

Vous pouvez également sélectionner une étape, puis développer le volet Modifications pour consulter les détails de chaque modification, éditer ou supprimer vos modifications, ou faire glisser des modifications vers le haut ou vers le bas pour changer leur ordre d’application. Vous pouvez aussi ajouter une description pour fournir un contexte aux autres utilisateurs. Pour plus d’informations sur l’ajout de descriptions à vos modifications, consultez [Ajouter des descriptions aux étapes du flux et aux actions de nettoyage](https://help.tableau.com/current/prep/fr-ca/prep_build_flow.htm#descriptions).

<table><colgroup><col style="width: 365px;"><col></colgroup><tbody><tr><th>Annotation sur le nettoyage</th><th>Volet Modifications</th></tr><tr><td><p><img src="https://help.tableau.com/current/prep/fr-ca/Img/prep_cleantooltip.png" alt="Une étape de nettoyage dans un flux Tableau Prep avec l’infobulle d’annotations et la liste des actions de nettoyage appliquées à cette étape."></p></td><td><img src="https://help.tableau.com/current/prep/fr-ca/Img/prep_changespane2.png" alt="Le volet Modifications affichant une liste de toutes les modifications apportées dans une étape de flux Tableau Prep."></td></tr></tbody></table>

Lorsque vous affichez les modifications pour une étape Agrégation, Permutation, Jointure ou Union, l’ordre dans lequel la modification est appliquée s’affiche avant ou après l’action de réorganisation. L’ordre de ces modifications est appliqué par le système et ne peut pas être modifié. Vous pouvez éditer et supprimer la modification.

![Liste des modifications appliquées par Tableau Prep.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_orderops2.png)

## Fusionner des champs

Si des champs contiennent les mêmes valeurs mais ont un nom différent, vous pouvez facilement les fusionner en un seul champ pour les combiner en faisant glisser un champ sur un autre. Lorsque vous fusionnez des champs, le champ cible devient le champ principal et le nom du champ cible persiste. Le champ que vous fusionnez sur le champ cible est supprimé.

**Exemple :**

<table><tbody><tr><td>L’union d’entrée donne 3&nbsp;champs avec les mêmes valeurs</td><td>Fusionner 3 champs en 1</td></tr><tr><td><img src="https://help.tableau.com/current/prep/fr-ca/Img/prep_merge_before2.png" alt="Trois graphiques à barres horizontales suivies de l’option «&nbsp;Données incertaines&nbsp;/&nbsp;Aucune donnée&nbsp;»."></td><td><img src="https://help.tableau.com/current/prep/fr-ca/Img/prep_merge_after.png" alt="Un graphique à barres horizontales avec l’option «&nbsp;Données incertaines ou Aucune donnée&nbsp;»."></td></tr></tbody></table>

Lorsque vous fusionnez des champs, Tableau Prep conserve tous les champs du champ cible et remplace toutes les valeurs nulles de ce champ par les valeurs issues des champs source que vous fusionnez avec le champ cible. Les champs source sont supprimés.

**Exemple**

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col><col><col></colgroup><tbody><tr><td style="font-weight: bold;">Nom</td><td style="font-weight: bold;">Téléphone_Contact</td><td style="font-weight: bold;">Téléphone_Professionnel</td><td style="font-weight: bold;">Téléphone_Mobile</td><td style="font-weight: bold;">Téléphone_Domicile</td></tr><tr><td style="font-weight: bold;">Bob</td><td>123-4567</td><td>123-4567</td><td>null</td><td>null</td></tr><tr><td style="font-weight: bold;">Sally</td><td>null</td><td>null</td><td>456-7890</td><td>789-0123</td></tr><tr><td style="font-weight: bold;">Fred</td><td>null</td><td>null</td><td>null</td><td>567-8901</td></tr><tr><td style="font-weight: bold;">Emma</td><td>null</td><td>234-5678</td><td>345-6789</td><td>null</td></tr></tbody></table>

Si vous fusionnez **Téléphone\_Professionnel**, **Téléphone\_Mobile** et **Téléphone\_Domicile** avec le champ **Téléphone\_Contact**, les autres champs sont supprimés et le résultat se présente ainsi :

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><td style="font-weight: bold;">Nom</td><td style="font-weight: bold;">Téléphone_Contact</td></tr><tr><td style="font-weight: bold;">Bob</td><td>123-4567</td></tr><tr><td style="font-weight: bold;">Sally</td><td>456-7890</td></tr><tr><td style="font-weight: bold;">Fred</td><td>567-8901</td></tr><tr><td style="font-weight: bold;">Emma</td><td>234-5678</td></tr></tbody></table>

Pour fusionner des champs, procédez comme suit :

- Faites glisser et déposez un champ sur un autre. Un indicateur Déposer pour fusionner les champs s’affiche.
- Sélectionnez plusieurs champs et faites un clic droit dans la sélection pour ouvrir le menu contextuel, puis cliquez sur Fusionner les champs.
- Sélectionnez plusieurs champs, puis cliquez sur Fusionner les champs dans la barre d’outils.

Pour savoir comment corriger des champs discordants suite à une union, consultez [Corriger les champs non concordants](https://help.tableau.com/current/prep/fr-ca/prep_combine.htm#Fix_union).

## Appliquer des opérations de nettoyage à l’aide de recommandations

Il peut parfois être difficile d’identifier l’opération de nettoyage nécessaire pour corriger les problèmes de vos données. Tableau Prep peut analyser vos données et recommander les opérations de nettoyage à appliquer automatiquement pour corriger rapidement les problèmes de vos champs de données ou identifier les problèmes afin que vous puissiez les corriger. Cette fonctionnalité est disponible dans tous les types d’étape, sauf les types d’étape Saisie, Sortie et Jointure.

**Remarque :** dans Tableau Prep Builder, si vous ne souhaitez pas utiliser cette fonctionnalité, désactivez-la. Dans le menu supérieur, accédez à Aide > Paramètres et Performances. Cliquez ensuite sur Activer les recommandations pour désélectionner la coche à côté du paramètre.

Les types de recommandation incluent :

- Rôle des données
- Filtrer
- Regrouper les valeurs
- Permuter les colonnes en lignes
- Remplacer des valeurs par des valeurs nulles
- Supprimer des champs
- Scission (cette option fonctionne spécifiquement avec les données contenues dans des fichiers texte de largeur fixe. Pour utiliser la recommandation de scission avec ce type de fichier, après vous être connecté à la source de données, dans l’étape de saisie, dans l’onglet Paramètres du texte, sélectionnez un caractère Séparateur de champs qui n’est pas utilisé dans les données afin que les données se chargent en tant que champ unique.)
- Supprimer des espaces

### Appliquer les recommandations

1. Effectuez l’une des actions suivantes :
    
    - Cliquez sur l’icône d’ampoule ![L’icône Suggestions de Tableau Prep.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_suggestions_icon.png) en haut à droite de la fiche Profil.
    - Dans la barre d’outils, cliquez sur la flèche déroulante Recommandations pour afficher toutes les recommandations concernant votre ensemble de données, et sélectionnez une recommandation dans la liste.
    
    Cette option apparaît uniquement lorsque les modifications recommandées sont identifiées par Tableau Prep.
    
    <table style="width: 100%;"><colgroup><col><col></colgroup><tbody><tr><td><img src="https://help.tableau.com/current/prep/fr-ca/Img/prep_suggestions1.png" alt="Recommandations dans Tableau Prep."></td><td><img src="https://help.tableau.com/current/prep/fr-ca/Img/prep_recommendations_toolbar.png" alt="Une liste de recommandations pour modifier le rôle des données pour Zone géographique, Pays, Ville, Région et Code postal."></td></tr></tbody></table>
2. Pour appliquer la recommandation, survolez la fiche Recommandations puis cliquez sur Appliquer.
    
    ![Boîte de dialogue des recommandations de Tableau Prep avec des options permettant d’appliquer les recommandations.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_suggestions3.png)
    
    - La modification est automatiquement appliquée et une entrée est ajoutée au volet Modifications. Pour supprimer la modification, cliquez sur Annuler dans le menu supérieur ou survolez la modification dans le volet Modifications, puis cliquez sur le signe X pour la supprimer.
    - Si vous appliquez une recommandation pour la permutation des champs, une étape Permutation est automatiquement créée. Vous pouvez alors effectuer toute action de permutation supplémentaire, par exemple renommer les champs permutés ou permuter des champs supplémentaires.
3. Si Tableau Prep identifie d’autres recommandations suite à la modification, l’icône d’ampoule reste sur la fiche Profil jusqu’à ce qu’il n’y ait plus d’autres recommandations.
    
    ![Recommandations de Tableau Prep pour les valeurs Groupe et Filtre.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_suggestions4.png)

Répétez les étapes ci-dessus pour appliquer des modifications supplémentaires ou ignorez les modifications suggérées et utilisez les autres outils de nettoyage pour résoudre les problèmes de données.</p>

## Modifier des valeurs de champ

Plusieurs variations de la même valeur peuvent vous empêcher de résumer correctement vos données. Vous pouvez corriger ces variations rapidement et aisément en appliquant les options suivantes.

**Remarque :** toutes les modifications que vous apportez aux valeurs doivent être compatibles avec le type de champ de données.

### Modifier une seule valeur

1. Dans la fiche Profil, cliquez sur la valeur à modifier puis entrez la nouvelle valeur. Une icône de groupe ![Une icône de trombone.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_groupicon.png) s’affiche à côté de la valeur.
    
    Sinon, faites un clic droit sur une valeur et cliquez sur Modifier la valeur. La modification est enregistrée dans Suivi des modifications sur le côté gauche de l’écran.
    
    ![Édition en ligne de Tableau Prep.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_inlineedit.png)
2. Affichez les résultats dans le volet Profil et la grille de données.

### Modifier plusieurs valeurs

Vous avez plusieurs possibilités pour modifier plusieurs valeurs à la fois. Par exemple, utilisez des opérations de nettoyage rapide pour supprimer la ponctuation de toutes les valeurs du champ, regrouper manuellement des valeurs en utilisant la sélection multiple ou regrouper automatiquement ensemble des valeurs à l’aide d’algorithmes de correspondance approximative qui trouvent les valeurs similaires, ou encore sélectionner plusieurs valeurs et les remplacer par des valeurs nulles.

**Remarque :** lorsque vous associez plusieurs valeurs à une seule valeur, le champ d’origine montre une icône de groupe ![Une icône de trombone.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_groupicon.png) à côté de la valeur. Elle vous indique quelles valeurs sont regroupées ensemble.

#### Modifier plusieurs valeurs en utilisant les opérations de nettoyage rapides

Cette option s’applique uniquement aux champs textuels.

1. Dans le volet Profil, le volet Résultats ou la grille de données, sélectionnez le champ à modifier.
2. Cliquez sur Options supplémentaires![Le menu Plus d’options représenté par trois points.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_moreoptions_icon.png), sélectionnez Nettoyer, puis sélectionnez l’une des options suivantes :
    
    - Mettre en majuscule : modifiez toutes les valeurs en texte en majuscule.
    - Mettre en minuscule : modifiez toutes les valeurs en texte en minuscule.
    - Mettre dans la casse de titre : modifiez toutes les valeurs dans la casse de titre.
    - Supprimer les lettres : supprimez toutes les lettres et laissez uniquement les autres caractères.
    - Supprimer les nombres : supprimez tous les nombres et laissez les lettres et les autres caractères.
    - Supprimer la ponctuation : supprimez toutes la ponctuation.
    - Supprimer les espaces : supprimez les espaces de début et de fin.
    - Supprimer les espaces supplémentaires : supprimez les espaces blancs de début et de fin, et remplacez les espaces blancs supplémentaires entre des caractères par un seul espace.
    - Supprimer tous les espaces : supprimez tous les espaces blancs, y compris les espaces blancs de début et de fin, et tout espace blanc entre les caractères.
    
    ![](/tableau/current/fr-ca/prep/fr-ca/Img/prep_title_case.png)
    
    Vous pouvez empiler les opérations pour appliquer plusieurs opérations de nettoyage aux champs. Par exemple, commencez par sélectionner Supprimer > Supprimer les nombres puis sélectionnez Nettoyer > Supprimer la ponctuation pour supprimer tous les nombres et la ponctuation des valeurs de champ.
3. Pour annuler vos modifications, cliquez sur la flèche Annuler en haut du volet Flux ou supprimez la modification de la liste des modifications.

#### Regrouper et modifier plusieurs valeurs en ligne

Utilisez cette option pour sélectionner manuellement plusieurs valeurs et les regrouper sous une valeur standard dans la fiche Profil. Pour utiliser d’autres méthodes de regroupement des valeurs, consultez [Associer manuellement plusieurs valeurs à une valeur standard](#group_replace_manual) et [Associer automatiquement des valeurs à une valeur standard à l’aide de la correspondance approximative](#fuzzy_match).

1. Dans la fiche Profil, sélectionnez le champ à modifier.
2. Appuyez sur Ctrl ou Maj+clic, ou Command ou Maj+clic (MacOS), et sélectionnez les valeurs que vous souhaitez regrouper.
3. Faites un clic droit et sélectionnez Groupe dans le menu contextuel. La valeur de la sélection sur laquelle vous faites un clic droit devient le nom par défaut du nouveau groupe, mais vous pouvez le modifier en ligne.
    
    ![Une colonne de variantes du nom « C Arnold » sélectionnée avec l’action « Regrouper »](/tableau/current/fr-ca/prep/fr-ca/Img/prep_groupmulti_select.png)
4. Pour modifier le nom du groupe, sélectionnez le champ groupé et modifiez la valeur ou faites un clic droit (ou Ctrl+clic sur un Mac) sur le champ groupé et sélectionnez Modifier la valeur dans le menu contextuel.
5. Pour dégrouper les valeurs d’un champ groupé, faites un clic droit sur le champ groupé, puis sélectionnez Dégrouper dans le menu contextuel.

#### Remplacer une ou plusieurs valeurs par une valeur nulle

Si vous souhaitez inclure des lignes de données dans votre analyse, mais exclure certaines valeurs de champ, vous pouvez les transformer en une valeur nulle.

1. Dans la fiche Profil, appuyez sur Ctrl ou Maj+clic, ou Command ou Maj+clic (sur Mac), et sélectionnez les valeurs que vous souhaitez modifier
2. Faites un clic droit ou Ctrl+clic (Mac), et sélectionnez Remplacer par une valeur nulle dans le menu. Les valeurs sont transformées en valeurs nulles et l’icône de groupe ![Une icône de trombone.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_groupicon.png) apparaît à côté de la valeur.
    
    ![Sélectionnez Remplacer par Null pour remplacer les valeurs par une valeur Null.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_replacenull2.png)

## Associer manuellement plusieurs valeurs à une valeur standard

Utilisez l’option Regrouper les valeurs (Regrouper et remplacer dans les versions précédentes) pour associer la valeur d’un champ à une autre valeur ou sélectionner manuellement plusieurs valeurs à regrouper. Vous pouvez même ajouter de nouvelles valeurs pour configurer des relations de mappage afin d’organiser vos données.

Par exemple, imaginons qu’un champ comporte trois valeurs : Ma société, Ma société Incorporated et Ma société Inc. Ces valeurs représentent toutes trois la même entreprise, Ma société. Vous pouvez utiliser Regrouper les valeurs pour associer les valeurs Ma société Incorporated et Ma société Inc. à Ma société afin que les valeurs s’affichent toutes trois comme Ma société dans le champ.

### Associer plusieurs valeurs à un champ sélectionné unique

1. Dans le volet Profil ou le volet Résultats, sélectionnez le champ à modifier.
2. Sélectionnez Options supplémentaires![Le menu Plus d’options représenté par trois points.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_moreoptions_icon.png), puis Regrouper les valeurs (Regrouper et remplacer dans les versions précédentes) > Sélection manuelle dans le menu.
3. Dans le volet gauche de l’éditeur Regrouper les valeurs, sélectionnez la valeur de champ que vous souhaitez utiliser comme valeur de regroupement. Cette valeur s’affiche maintenant en haut du volet droit.
4. Dans la section inférieure du volet droit dans l’éditeur Regrouper les valeurs, sélectionnez les valeurs à ajouter au groupe.
    
    ![Menu Regrouper les valeurs par orthographe avec trois éléments sélectionnés sous « Nom du produit ». ](/tableau/current/fr-ca/prep/fr-ca/Img/prep_groupreplace4.png)
    
    Pour supprimer des valeurs du groupe, dans la section supérieure du volet droit, dans l’éditeur Regrouper les valeurs, désactivez la case à cocher à côté des valeurs.

### Créer un groupe en sélectionnant plusieurs valeurs

1. Dans le volet Profil ou le volet Résultats, sélectionnez le champ à modifier.
2. Sélectionnez Options supplémentaires![Le menu Plus d’options représenté par trois points.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_moreoptions_icon.png), puis Regrouper les valeurs (Regrouper et remplacer dans les versions précédentes) > Sélection manuelle dans le menu.
3. Dans le volet gauche de l’éditeur Regrouper les valeurs, sélectionnez plusieurs valeurs que vous souhaitez regrouper.
4. Dans le volet droit de l’éditeur Regrouper les valeurs, cliquez sur Regrouper les valeurs.
    
    ![Menu Regrouper les valeurs par la sélection manuelle avec plusieurs valeurs sélectionnées. ](/tableau/current/fr-ca/prep/fr-ca/Img/prep_groupreplace8.png)
    
    Un nouveau groupe est créé à l’aide de la dernière valeur sélectionnée comme nom de groupe. Pour modifier le nom du groupe, sélectionnez le champ groupé et modifiez la valeur ou faites un clic droit ou Ctrl+clic (MacOS) sur le champ groupé et sélectionnez Modifier la valeur dans le menu.
    
    ![Un menu Regrouper et remplacer et des options pour modifier la valeur des enveloppes sélectionnées.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_groupreplace9.png)
    
    ### Ajouter et identifier des valeurs qui ne sont pas présentes dans l’ensemble de données
    
    Si vous souhaitez associer des valeurs de votre ensemble de données à une nouvelle valeur qui n’existe pas, vous pouvez les ajouter à l’aide de Regrouper les valeurs (Regrouper et remplacer dans les versions précédentes). Afin que vous puissiez identifier rapidement les valeurs qui ne sont pas dans l’ensemble de données, ces valeurs sont marquées avec un point rouge à côté du nom de la valeur dans l’éditeur Regrouper les valeurs.
    
    Par exemple, dans l’image ci-dessous, le Wyoming et le Nevada ne figurent pas dans l’ensemble de données.
    
    ![Éditeur Regrouper les valeurs dans Tableau Prep avec des options pour sélectionner des valeurs dans une liste à ajouter au groupe.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_outofsample1.png)
    
    Voici quelques raisons pour lesquelles une valeur peut ne pas être dans l’ensemble de données :
    
    - Vous venez d’ajouter la nouvelle valeur manuellement.
    - La valeur n’est plus dans les données.
    - La valeur est dans les données mais n’est pas dans l’ensemble de données échantillonné.
    
    Pour ajouter une nouvelle valeur :
    
    1. Dans le volet Profil ou le volet Résultats, sélectionnez le champ à modifier.
    2. Cliquez sur Options supplémentaires![Le menu Plus d’options représenté par trois points.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_moreoptions_icon.png) et sélectionnez Regrouper les valeurs (Regrouper et remplacer dans les versions précédentes) > Sélection manuelle dans le menu contextuel.
    3. Dans le volet gauche de l’éditeur Regrouper les valeurs, cliquez sur l’icône plus ![Un bouton avec un signe plus.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_addicon.png) pour ajouter une nouvelle valeur.
    4. Saisissez une nouvelle valeur dans le champ et appuyez sur Entrée pour l’ajouter.
        
        ![Éditeur Regrouper les valeurs dans Tableau Prep affichant une nouvelle valeur saisie dans le champ de valeur.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_OOSAdd.png)
    5. Dans le volet droit, sélectionnez les valeurs à associer à la nouvelle valeur.
        
        ![Éditeur Regrouper les valeurs dans Tableau Prep affichant les valeurs qui ne figurent pas dans l’ensemble de données identifiées par un point rouge à côté des noms de valeur.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_OOSMap.png)
    6. (Facultatif) Pour ajouter de nouvelles valeurs supplémentaires à votre valeur associée, cliquez sur le bouton plus ![Un bouton avec un signe plus.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_addicon.png) dans le volet droit de l’éditeur Regrouper les valeurs.

## Associer automatiquement des valeurs à une valeur standard à l’aide de la correspondance approximative

Pour rechercher et regrouper automatiquement des valeurs similaires, utilisez l’un des algorithmes de correspondance approximative. Les valeurs de champ sont regroupées sous la valeur qui apparaît le plus fréquemment. Consultez les valeurs regroupées, et ajoutez ou supprimez des valeurs dans le groupe comme nécessaire.

Si vous utilisez des rôles de données pour valider vos valeurs de champ, vous pouvez utiliser l’option Regrouper les valeurs (Regrouper et remplacer dans les versions précédentes) pour faire correspondre des valeurs non valides avec des valeurs valides. Pour plus d’informations, consultez [Regrouper des valeurs similaires par rôle de données](https://help.tableau.com/current/prep/fr-ca/prep_validate_data.htm#Group_datarole)

Choisissez l’une des options suivantes pour regrouper les valeurs :

- Prononciation : trouvez et regroupez les valeurs ayant la même sonorité. Cette option utilise l’algorithme Metaphone 3 qui indexe les mots selon leur prononciation et est plus spécifiquement adapté aux mots anglais. Ce type d’algorithme est utilisé par de nombreux correcteurs orthographiques. Cette option n’est pas disponible pour les rôles de données.
- Caractères communs : trouvez et regroupez les valeurs ayant des lettres et des nombres en commun. Cette option utilise l’algorithme d’empreinte digitale ngram qui indexe les mots par leurs caractères uniques après avoir supprimé la ponctuation, les doublons et les espaces blancs. Cet algorithme fonctionne quelle que soit la langue prise en charge. Cette option n’est pas disponible pour les rôles de données.
    
    Par exemple, cet algorithme associerait les noms représentés sous la forme « John Smith » et « Smith, John » parce qu’ils génèrent tous deux la clé « hijmnost ». Cet algorithme ne prenant pas en considération la prononciation, la valeur « Tom Jhinois » aurait la même clé « hijmnost » et serait également inclus dans le groupe.
- Orthographe : trouvez et regroupez les valeurs ayant la même orthographe. Cette option utilise l’algorithme de distance Levenshtein qui calcule une distance de modification entre deux valeurs de texte utilisant un seuil fixe par défaut. Elle les regroupe ensuite lorsque la distance de modification est inférieure à la valeur de seuil. Cet algorithme fonctionne quelle que soit la langue prise en charge. Il peut être utilisé après l’application d’un rôle des données. Dans ce cas, il fait correspondre les valeurs invalides à la valeur valide la plus proche en utilisant la distance d’édition. Si la valeur standard ne se trouve pas dans votre exemple d’ensemble de données, Tableau Prep l’ajoute automatiquement et marque la valeur comme n’appartenant pas à l’ensemble de données d’origine.
- Prononciation et orthographe : si vous affectez un rôle des données à vos champs, vous pouvez utiliser ce rôle des données pour associer et regrouper les valeurs avec la valeur standard définie par votre rôle des données. Cette option associe ensuite des valeurs non valides à la valeur valide la plus proche en fonction de l’orthographe et de la prononciation. Si la valeur standard ne se trouve pas dans votre exemple d’ensemble de données, Tableau Prep l’ajoute automatiquement et marque la valeur comme n’appartenant pas à l’ensemble de données d’origine. Cette option est celle qui convient le mieux aux mots anglais.
    
    Pour plus d’informations, consultez [Nettoyer et organiser les données](#Group_datarole). Vous voulez en savoir plus sur ces algorithmes de correspondance approximative? Consultez [Regroupement automatisé dans Tableau Prep Builder](https://www.tableau.com/fr-ca/blog/automated-grouping-tableau-prep-builder) sur Tableau.com.

### Regrouper des valeurs similaires à l’aide de la correspondance floue

1. Dans le volet Profil ou le volet Résultats, sélectionnez le champ à modifier.
2. Cliquez sur Options supplémentaires![Le menu Plus d’options représenté par trois points.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_moreoptions_icon.png) et sélectionnez Regrouper les valeurs puis sélectionnez l’une de ces options :
    
    - Prononciation
    - Caractères communs
    - Orthographe
    
    ![Un menu déroulant affiche le menu Regrouper les valeurs par choix.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_groupreplace7.png)
    
    Tableau Prep Builder trouve et regroupe les valeurs qui correspondent et les remplace par la valeur qui se présente le plus fréquemment dans le groupe.
3. Consultez les regroupements, et ajoutez ou supprimez manuellement des valeurs, ou modifiez-le comme nécessaire. Cliquez ensuite sur Terminer.

![Menu Regrouper les valeurs par orthographe avec trois éléments sélectionnés sous « Nom du produit ». ](/tableau/current/fr-ca/prep/fr-ca/Img/prep_groupreplace6.png)

### Ajuster vos résultats lors du regroupement des valeurs de champ

Si vous regroupez des valeurs similaires par Orthographe ou Prononciation, vous pouvez modifier vos résultats en utilisant le curseur sur le champ afin d’ajuster le degré de rigidité des paramètres de regroupement.

Selon la manière dont vous définissez le curseur, vous pouvez avoir davantage de contrôle sur le nombre de valeurs incluses dans un groupe et le nombre de groupes créés. Par défaut, Tableau Prep détecte le paramètre de regroupement optimal et affiche le curseur dans cette position.

Lorsque vous modifiez le seuil, Tableau Prep analyse un échantillon des valeurs pour déterminer le nouveau regroupement. Les groupes générés à partir du paramètre sont sauvegardés et enregistrés dans le volet Modifications, mais le paramètre de seuil n’est pas enregistré. La prochaine fois que vous ouvrez l’éditeur Regrouper les valeurs, soit pour modifier votre changement existant, soit pour effectuer une nouvelle modification, le curseur de seuil est affiché dans la position par défaut, ce qui vous permet d’effectuer des ajustements en fonction de votre ensemble de données actuel.

1. Dans le volet Profil ou le volet Résultats, sélectionnez le champ à modifier.
2. Cliquez sur Options supplémentaires![Le menu Plus d’options représenté par trois points.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_moreoptions_icon.png) et sélectionnez Regrouper les valeurs (Regrouper et remplacer dans les versions précédentes) puis sélectionnez l’une de ces options :
    
    - Prononciation
    - Orthographe
    
    ![Un outil de correspondances partielles regroupe les noms par prononciation.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_fuzzy_slider1.png)
    
    Tableau Prep trouve et regroupe les valeurs qui correspondent et les remplace par la valeur qui se présente le plus fréquemment dans le groupe.
3. Dans le volet gauche de l’éditeur Regrouper les valeurs, faites glisser le curseur vers l’un des 5 niveaux de seuil pour modifier vos résultats.
    
    ![Boîte de dialogue Regrouper par prononciation avec une liste de noms de villes regroupés.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_fuzzy_slider2.png)
    
    Pour définir un seuil plus strict, déplacez le curseur vers la gauche. Il en résulte moins de correspondances et la création de moins de groupes inférieur. Pour définir un seuil moins strict, déplacez le curseur vers la droite. Il en résulte plus de correspondances et la création de plus de groupes.
4. Cliquez sur Terminé pour enregistrer vos modifications.

## Autres articles de cette section