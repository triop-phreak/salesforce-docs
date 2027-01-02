---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a64a9ab72d9db862fbf001a35a3479230412eda61d44af4da498624ea07371e6
title: Dates fiscales
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/dates_fiscal.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/dates_fiscal.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9d5c4726cc5b17fe11c368db1b18cfb69b75df1529228bcb7871ff7507da1875
description: Display dates using fiscal-year equivalents by setting a fiscal year start month on the data source.
products:
  - Tableau Desktop
  - Tableau Public
---
[Passer au contenu principal](#main-content)

# Dates fiscales

Dans certaines situations, un champ de date doit être exprimé en termes d’année fiscale pour une organisation. Les années civiles commencent le 1 er janvier et se terminent le 31 décembre, tandis que l’année fiscale d’une organisation peut commencer un autre mois. Par exemple, l’année fiscale d’une entreprise peut être du 1 er juin au 31 mai. Dans de tels cas, il est approprié d’afficher certaines valeurs de date dans une vue à l’aide d’équivalents fiscaux (année fiscale, trimestre fiscal et numéro de semaine fiscale) plutôt qu’à l’aide de leur équivalent civil.

Pour définir le premier mois de l’année fiscale pour une source de données, procédez comme suit :

1. Cliquez avec le bouton droit de la souris (contrôle+clic sur un Mac) sur la source de données dans le volet Données pour ouvrir la boîte de dialogue Propriétés de date.
2. Définissez le champ Début de l’année fiscale sur le mois approprié.

Pour chaque dimension de date, vous définissez le mois de début de l’année fiscale séparément. Dans le volet Données, faites un clic droit sur une dimension de date (Ctrl-clic sur Mac), et sélectionnez Propriétés par défaut > Début de l’année fiscale.

Le fait que l’utilisation du calendrier fiscal ait des conséquences ou non sur un niveau donné d’une dimension de date dépend de chaque situation.

<table class="table--plain"><thead><tr><th>Niveau de date</th><th>Conversion en date fiscale</th></tr></thead><tbody><tr><td>Année</td><td>Reflète l’année fiscale. Par exemple, si <span class="uicontrol">Début de l’année fiscale</span> est défini sur avril, le 1er&nbsp;juin&nbsp;2004 s’affiche sous la forme AF&nbsp;2005.</td></tr><tr><td>Trimestre</td><td><p>Le trimestre reflète le trimestre fiscal. Par exemple, si <span class="uicontrol">Début de l’année fiscale</span> est défini sur avril, le 1er&nbsp;juin&nbsp;2004 fait partie du trimestre T1.</p></td></tr><tr><td>Mois</td><td>Pas de changement. Le mois civil et le mois fiscal sont identiques.</td></tr><tr><td>Jour</td><td>Pas de changement. Le jour civil et le jour fiscal sont identiques.</td></tr><tr><td>Heure</td><td>Pas de changement. L’heure civile et l’heure fiscale sont identiques.</td></tr><tr><td>Minute</td><td>Pas de changement. La minute civile et la minute fiscale sont identiques.</td></tr><tr><td>Seconde</td><td>Pas de changement. La seconde civile et la seconde fiscale sont identiques.</td></tr><tr><td>Numéro de semaine</td><td><p>Le numéro de semaine reflète le numéro de semaine fiscale. Par exemple, si <span class="uicontrol">Début de l’année fiscale</span> est défini sur avril, le 1er&nbsp;avril&nbsp;2004 fait partie de la semaine&nbsp;1.</p></td></tr><tr><td>Jour de la semaine</td><td>Pas de changement. Le jour civil ouvré et le jour de la semaine fiscal sont identiques.</td></tr><tr><td>MM/AAAA</td><td>Pas de changement. Ce format de date affiche toujours les dates civiles, même lorsqu’une année fiscale a été affectée.</td></tr><tr><td>A/M/J</td><td>Ce format de date affiche toujours les dates civiles, même lorsqu’une année fiscale a été désignée.</td></tr></tbody></table>

Les seuls niveaux de date indiquant explicitement que le calendrier fiscal est utilisé sont les niveaux Année et Trimestre. Les années et les trimestres fiscaux sont affichés avec le préfix AF. Cela n’est cependant pas vrai pour les mois fiscaux ou les numéros de semaine, qui ne présentent aucun repère fiscal particulier.

Dans le classeur Tableau, les désignations d’années fiscales des dimensions de dates données s’appliquent à toutes les instances du champ. Les dates fiscales peuvent uniquement être appliquées aux dimensions des sources de données relationnelles.

La mise en forme de l’année fiscale s’applique à tous les formats de date qui incluent une année ou une année et un trimestre. En particulier, si vous appliquez un format de date personnalisé et n’utilisez que les espaces réservés « y » et « q », alors `FY` sera le préfixe de chaque année.

## Niveaux de date

Lorsqu’une dimension de date utilise un calendrier fiscal, seules les parties de date et les troncations présentes dans la vue indiqueront le calendrier fiscal :

<table class="table--plain"><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td><b>Partie ou troncature de date</b></td><td><b>Lors de l’utilisation d’un calendrier fiscal</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td>Partie de date Année</td><td>Le <span class="uicontrol">Début de l’année fiscale</span> est défini sur avril, le 1er&nbsp;juin&nbsp;2004 s’affiche sous la forme AF&nbsp;2005.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td>Partie de date Trimestre</td><td>Le <span class="uicontrol">Début de l’année fiscale</span> est défini sur avril, le 1er&nbsp;juin&nbsp;2004 fait partie du trimestre T1.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td>Partie de date Numéro de semaine</td><td>Le <span class="uicontrol">Début de l’année fiscale</span> est défini sur avril, le 1er&nbsp;avril&nbsp;2004 fait partie de la semaine&nbsp;1.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td>Troncature de date Année</td><td>Le <span class="uicontrol">Début de l’année fiscale</span> est défini sur mai, la date 1er&nbsp;juin&nbsp;2004 devient 1er&nbsp;mai&nbsp;2004.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td>Troncature de date Trimestre</td><td>Le <span class="uicontrol">Début de l’année fiscale</span> est défini sur juillet, la date 1er&nbsp;juin&nbsp;2004 devient le 1er&nbsp;avril&nbsp;2004.</td></tr></tbody></table>