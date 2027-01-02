---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8bb65361b0dbac066160067e625bee830d86231327a5d4ab779c7095087cc056
title: Fonctions analytiques prises en charge pour « Parlez aux données »
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/pro/desktop/ask_data_phrases.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-fr/ask_data_phrases.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a8f1fa77059584793069be4c15bd4e60db18d70a045f56befb098ddf35aa3ad4
description: Changements importants à venir pour les fonctionnalités Parlez aux données et Métriques
products:
  - Tableau Server
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Fonctions analytiques prises en charge pour « Parlez aux données »

**Changements importants à venir pour les fonctionnalités Parlez aux données et Métriques**

Les fonctionnalités Parlez aux données et Métriques de Tableau seront supprimées de Tableau Cloud en février 2024 et de Tableau Server version 2024.2. Grâce aux progrès des technologies du langage naturel, nous développons une interface améliorée qui permettra de poser plus facilement des questions sur vos données et de rester au courant des changements. Pour plus d’informations, voir [Comment Tableau AI et Tableau Pulse réinventent l’expérience des données.](https://www.tableau.com/fr-fr/blog/tableau-pulse-and-tableau-gpt)

« Parlez aux données » prend en charge les principales fonctions analytiques de Tableau, y compris les agrégations, le regroupement, le tri, ainsi que les filtres numériques et de catégorie.

**Remarque :** la fonction « Parlez aux données » nécessite des phrases analytiques en anglais mais fonctionne efficacement avec des données qui ne sont pas en anglais. Par exemple, vous pourriez demander « combien de pédidos où fruta est manzanas » si vous avez des données espagnoles sur les commandes de fruits pour une épicerie.

### Agrégations

Lorsque vous utilisez « Parlez aux données », les phrases d’agrégation incluent par exemple « Sum of Sales », « Average Profit » ou « Count of Customers ». Vous pouvez également utiliser des synonymes courants pour ces termes, par exemple « mean » pour moyenne ou « cnt » pour total.

- Somme
- Average (Moyenne)
- Median (Médiane)
- Count (Total)
- Distinct count (Total distinct)
- Minimum
- Maximum

### Regroupement

Les phrases de regroupement incluent le mot « by » (par), par exemple « by Region » (par région) et « by Sales » (par ventes).

Cette expression revient à placer une dimension ou une mesure non agrégée sur l’étagère Colonnes ou Lignes pendant la création d’une visualisation Tableau standard.

### Tri

Des exemples de phrases de tri incluent « sort Products in ascending order by sum of Profit » (Trier les produits dans l’ordre croissant par somme de bénéfices) ou « sort Customer Name in alphabetical order » (Trier le nom de client par ordre alphabétique). Vous pouvez également utiliser les synonymes tels que « from smallest » pour l’ordre croissant ou « from largest » pour l’ordre décroissant.

- Ascending (Croissant)
- Descending (Décroissant)
- Alphabetical (Alphabétique)

### Filtres numériques

« Parlez aux données » vous permet de filtrer les données jusqu’à la plage numérique qui vous intéresse, puis d’[ajuster la plage selon les besoins](https://help.tableau.com/current/pro/desktop/fr-fr/ask_data.htm#Customize_fields). Les phrases incluent par exemple « sum of Sales at least $2,000 » (somme des ventes au moins 2000 $) ou « prices between $10 and $20 » (prix compris entre 10 $ et 20 $).

- At least (Au moins)
- At most (Au plus)
- Between (Entre)

### Limites numériques (valeurs supérieures et inférieures)

Vous pouvez rapidement voir les valeurs supérieures et inférieures d’un champ avec des phrases telles que « top 10 cars sold last year » (Top 10 des voitures vendues l’année dernière) ou « bottom Region by average Profit » (Région affichant les plus faibles bénéfices moyens).

- Top (Premiers)
- Bottom (Derniers)

La fonctionnalité « Parlez aux données » prend également en charge les termes courants que les personnes tendent à utiliser avec leurs données, par exemple « low » (faible), « high » (élevé), « lowest » (le plus faible) et « highest » (le plus élevé). Avec les champs basés sur des devises, vous pouvez utiliser des synonymes pour ces termes, par exemple « cheap » (bon marché) pour « low » (bas) et « expensive » (cher) pour « high » (élevé) (par exemple « Show me the cheapest houses near Ballard » - Me montrer les maisons les meilleur marché près de Ballard).

### Filtres de catégorie pour les valeurs de texte

Les filtres de catégorie vous aident à réduire vos donnés aux valeurs de texte spécifiques qui vous intéressent. Voici des exemples pour chaque type de filtre :

- Is (Est). Par exemple : State is « Ohio »
- Is not (N’est pas). Par exemple : State is not « Ohio »
- Start with (Commence par) : State starts with « O »
- Ends with (Finit par) : State ends with « O »
- Contains (Contient) : State contains « O »
- Does not contain (Ne contient pas) : « State does not contain “hi” »

### Filtrage temporel

« Parlez aux données » prend en charge le filtrage temporel avec des phrases telles que « Sales in the last 10 years » (Ventes des 10 dernières années) ou « Profit between 2012 and 2014 » (Bénéfices entre 2012 et 2014). Vous pouvez églement utiliser des synonymes de phrases ci-dessous, par exemple « starts in » au lieu de « starting at ».

- In (Dans) (suivi d’une date spécifique)
- Previous (Précédent)
- Last (Dernier)
- Following (Prochain)
- Next (Suivant)
- Between (Entre)
- Starting at (Commence en/le)
- Ending at (Finit en/le)

**Conseil :** vous pouvez également [comparer les différences dans le temps](https://help.tableau.com/current/pro/desktop/fr-fr/ask_data.htm#Compare) avec les calculs de table.