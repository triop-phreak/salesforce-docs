---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 60f22f26ce9caafed30eb5a9e1943a95c6b5cd231399f6e4aa2db08260ab68c6
title: Calendrier ISO-8601 basé sur les semaines
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/dates_calendar.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/dates_calendar.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4d30c3249a491bdfec814cc2107abdbdb94f729335a2187a3b497e8d880c1443
description: Use the ISO-8601 week-based calendar in Tableau and build a 4-4-5 fiscal calendar.
products:
  - Tableau Desktop
  - Tableau Public
---
[Passer au contenu principal](#main-content)

# Calendrier ISO-8601 basé sur les semaines

Le calendrier ISO-8601 basé sur les semaines est une norme internationale pour les données relatives aux dates. Le but du calendrier ISO-8601 est de fournir une méthode cohérente et claire pour représenter et calculer les dates. Les calendriers ISO-8601 divisent les dates en années, trimestres, semaines et jours de la semaine. À la différence du calendrier grégorien, les calendriers ISO-8601 ont un nombre constant de semaines dans chaque trimestre et un nombre constant de jours chaque semaine. Cela rend le calendrier ISO-8601 populaire lors du calcul des dates financières et de vente au détail.

## Définir ISO-8601 comme calendrier par défaut

Pour définir le calendrier ISO 8601 pour une source de données, procédez comme suit :

1. Cliquez avec le bouton droit de la souris (contrôle+clic sur un Mac) sur la source de données dans le volet Données pour ouvrir la boîte de dialogue Propriétés de date.
2. Définissez le champ Calendrier par défaut dans le calendrier ISO-8601 basé sur les semaines .

![Fenêtres des propriétés de date affichant des options de configuration de date, telles que le type de calendrier par défaut, le jour de début de la semaine, le mois de début de l’exercice et le format de date.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/date_properties.png)

Pour chaque champ de date sur l’étagère, vous pouvez définir le type de calendrier séparément. Dans l’étagère, cliquez avec le bouton droit de la souris sur une dimension de date (Ctrl-clic sur Mac) et sélectionnez ISO-8601 base hebdomadaire.

### Différences entre les calendriers ISO-8601 et les calendriers grégoriens standard

Tous les niveaux de date ne sont pas pertinents dans un calendrier fiscal.

<table class="table--plain"><colgroup><col><col><col></colgroup><thead><tr><th>Grégorien</th><th>ISO-8601</th><th>Différences entre les calendriers</th></tr></thead><tbody><tr><td>Année</td><td>ISOYEAR</td><td>Les années ISO-8601 commencent toujours le premier lundi le plus proche du 1er&nbsp;janvier. Cela signifie que l’année peut commencer n’importe quand entre le 29&nbsp;décembre et le 4&nbsp;janvier. Les calendriers grégoriens commencent toujours l’année le 1er&nbsp;janvier. Cela peut causer des écarts d’années entre les deux systèmes de calendrier lorsque les deux systèmes sont très proches du début du mois de janvier. Chaque année ISO-8601 est une année <i>longue</i> ou <i>courte</i>avec 52 ou 53 semaines selon le début de l’année ISO-8601.</td></tr><tr><td>Trimestre</td><td>ISOQUARTER</td><td><p>Les trois premiers trimestres de l’ISO-8601 ont toujours 13&nbsp;semaines. Le dernier trimestre compte 13&nbsp;semaines (dans une année courte)&nbsp;ou 14&nbsp;semaines (dans une année longue).</p></td></tr><tr><td>Mois</td><td>&nbsp;</td><td>Le calendrier ISO-8601 basé sur les semaines n’utilise pas les mois. De nombreux systèmes financiers et de vente au détail divisent les trimestres ISO-8601 en trois segments de 4-4-5 semaines, bien qu’il existe également d’autres modèles de «&nbsp;mois ». Ceux-ci peuvent être définis à l’aide de calculs. Voir <a href="#Create" class="xref">Créer un calendrier 4-4-5</a>.</td></tr><tr><td>Numéro de semaine</td><td>ISOWEEK</td><td><p>Toutes les semaines du calendrier hebdomadaire ISO-8601 ont exactement 7&nbsp;jours et commencent un lundi. Chaque semaine appartient à une seule année, contrairement au calendrier grégorien qui permet aux semaines de s’étendre sur plusieurs années.&nbsp;Les années longues ont 53&nbsp;semaines, les années courtes ont 52&nbsp;semaines.</p></td></tr><tr><td>Jour</td><td>&nbsp;</td><td>Le calendrier hebdomadaire ISO-8601 n’utilise pas de jours numériques (comme le 14 ou le 23).</td></tr><tr><td>Jour de la semaine</td><td>ISOWEEKDAY</td><td>Les jours de la semaine ISO-8601 commencent toujours le lundi et sont représentés par un seul chiffre. Lundi est 1, mardi est 2, jusqu’à 7 pour dimanche.</td></tr></tbody></table>

## Fonctions de date prenant en charge la norme ISO-8601

Les fonctions de date suivantes sont compatibles avec le calendrier hebdomadaire ISO-8601.

#### DATEADD et DATEDIFF

Le résultat tronque une date ISO-8601 au niveau ISO le plus proche si des parties de date non ISO-8601 (`day` ou `month`) sont utilisés. Par exemple, l’ajout d’un mois à une date ISO-8601 sera pris en compte dans la modification `iso-week`.

#### DATENAME

Renvoie une date grégorienne, à moins que vous n’utilisiez les parties de date `iso-year`, `iso-quarter`, `iso-week` ou `iso-weekday`.

#### DATEPART

Renvoie des dates grégoriennes, à moins que vous n’utilisiez les parties de date `iso-year`,`iso-quarter`, `iso-week` ou `iso-weekday`.

#### DATETRUNC

Tronque une date ISO-8601 au niveau ISO le plus proche. Par exemple, même si la norme ISO-8601 n’utilise pas de mois, tronquer la date ISO au niveau « mois » affichera la première `iso-week` du mois grégorien.

![Une table affichant l’année ISO, le trimestre et la semaine d’un mois.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/dates_calendar_4.png)

## Créer un calendrier 4-4-5

Le calendrier ISO-8601 basé sur les semaines n’utilise pas les mois. De nombreux systèmes financiers et de vente au détail divisent les trimestres ISO-8601 en trois segments de 4-4-5 semaines, bien qu’il existe également d’autres systèmes de segments.

Suivez ces étapes pour apprendre comment implémenter un calendrier 4-4-5 dans Tableau Desktop.

### Étape 1 : Paramétrer la visualisation

1. Ouvrez Tableau Desktop et connectez-vous à la source de données enregistrée Exemple - Hypermarché.
2. Cliquez avec le bouton droit de la souris dans le volet Données pour ouvrir la boîte de dialogue Propriétés de date. Définissez le Calendrier par défaut sur le calendrier ISO-8601 basé sur les semaines .
3. Depuis le volet Données, faites glisser Date de commande vers l’étagère Lignes.
4. Dans l’étagère Lignes, cliquez sur l’icône « + » dans ISOYEAR(Date de commande) pour développer ISOQUARTER(Date de commande).
5. Dans le volet Données, faites glisser Ventes vers l’étagère Colonnes.

![Un menu contextuel de champ de date fournissant des options d’affichage divers de la date.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/dates_calendar_2.png)

### Étape 2 : Trouver le nombre de semaines dans chaque trimestre

Dans un calendrier de 4-4-5 segments, chaque trimestre est divisé en 3 segments (analogue aux mois) de 4 ou 5 semaines. Nous cherchons à déterminer le nombre de semaines dans chaque trimestre afin de les diviser en segments.

1. Sélectionnez Analyse > Créer un champ calculé.
2. Nommez le champ calculé **Semaine du trimestre**
3. Saisissez le calcul suivant dans la boîte de dialogue de calcul
    
    DATEPART('iso-week', \[Date de commande\]) - (DATEPART('iso-quarter', \[Date de commande\])-1)\*13

### Étape 3 : Créer le calcul de calendrier 4-4-5

1. Sélectionnez Analyse > Créer un champ calculé.
2. Nommez le champ calculé **Segment 4-4-5**.
3. Saisissez le calcul suivant dans la boîte de dialogue de calcul
    
    IF(\[Semaine du trimestre\] > 8) THEN "1" ELSEIF (\[Semaine du trimestre\] > 4) THEN "2" ELSE "3" END
    
    _Les valeurs 1, 2, 3 sont des étiquettes pour les trois segments et peuvent être remplacées par n’importe quelle valeur de votre choix._
4. Depuis le volet Données, faites glisser le champ calculé **Segments 4-4-5** sur l’étagère Lignes.

La visualisation résultante a maintenant chaque trimestre divisé en trois segments.

![Représentation sous forme de graphique à barres des ventes par année et par trimestre.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/dates_calendar_3.png)

#### Modifier la tendance

Dans le calcul **Segment 4-4-5**, les seuils `<=4` et `<=8` proviennent du modèle 4-4-5.

La coupure du premier segment est `<=4` pendant les quatre premières semaines (1-4). La coupure du deuxième segment est `<=8` (englobant les semaines 5 à 8) et les semaines restantes (9 à 13) sont saisies dans la partie ELSE. (Les instructions IF sont calculées jusqu’à ce qu’une condition soit vraie, de sorte que le deuxième segment n’a qu’à spécifier la limite supérieure.)

Ces coupures peuvent être modifiées pour d’autres modèles. Plus spécifiquement :

- Coupures 4-5-4 : `4` (pour les quatre premières semaines, 1 à 4) et `9` (pour les cinq prochaines semaines, 5–9)
- Coupures 5-4-4 : `5` et `9`

## Consultez également

[Dates et heures](https://help.tableau.com/current/public/desktop/fr-fr/dates.htm)

[Fonctions de date](https://help.tableau.com/current/public/desktop/fr-fr/functions_functions_date.htm)