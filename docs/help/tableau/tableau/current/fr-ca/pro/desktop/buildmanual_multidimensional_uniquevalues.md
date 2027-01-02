---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a97dfa306db6b85e91ba2371b77b2766e119bb1f937728dda7272199ed29dc25
title: Définition de valeurs uniques
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/buildmanual_multidimensional_uniquevalues.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/buildmanual_multidimensional_uniquevalues.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0b7965a8a176d021dbaa95b345c5ef228a40b74d312804e2257b6bd7fedd5956
description: Understand how Tableau distinguishes duplicate member names in cube data sources by qualification.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Définition de valeurs uniques

**Remarque :** ce qui suit ne s’applique qu’à certaines sources de données multidimensionnelles (cube).

Parfois, lorsque vous créez des vues dans Tableau, il se peut que plusieurs membres d’un champ portent le même nom. Par exemple, vous pouvez disposer d’une vue présentant le profit moyen par mois sur plusieurs années. Le mois de février apparaît plusieurs fois (une fois pour chaque année).

![Le mois de février apparaît deux fois sur un graphique en courbes, une fois pour chaque année.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/wwd_uniquevalues1.png)

Tandis que le nom (février) est répété, chaque instance du mois de février peut être considérée comme similaire ou unique. Si vous les considérez comme similaires, elles apparaissent dans la même colonne si vous décidez de déplacer le champ Année vers l’étagère Couleur. Toutefois, si vous les considérez comme uniques, elles sont traitées comme deux valeurs différentes.

![Deux graphiques en courbes, l’un avec des lignes qui se chevauchent et des valeurs de mois non uniques, l’autre avec des lignes séparées et des valeurs de mois uniques.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/unique_values3.png)

Vous pouvez considérer les noms répétés dans les champs de date et d’heure (comme dans l’exemple précédent) comme similaires. Cependant, si des noms sont répétés dans le champ Customer Name, les deux clients ne seront pas considérés comme une même personne.

Pour définir la façon dont Tableau doit déterminer si des valeurs répétées sont uniques, cliquez avec le bouton droit de la souris (contrôle-clic sur Mac) sur la dimension dans le volet Données et sélectionnez l’une des options suivantes dans le menu contextuel Valeurs uniques :

- Par clé : chaque membre est considéré comme unique, ceci en fonction de la clé qui lui est attribuée par l’administrateur système lors de la configuration de la base de données. Les membres portant le même nom mais dont les clés sont différentes sont traités comme des valeurs uniques.
- Par nom : chaque membre est considéré comme unique, ceci en fonction de son nom. Les membres portant le même nom (quelle que soit leur clé) sont traités comme similaires.

Par défaut, les valeurs de date et d’heure uniques sont déterminées en fonction de leur nom et toutes les autres valeurs sont déterminées en fonction de leur clé.