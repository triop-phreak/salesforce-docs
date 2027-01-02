---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 83972c0ea8dee8f207266d22c058a332b9ae82c2c252e9807dc45cde2e0f60db
title: Dates fiscales
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/dates_fiscal.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/dates_fiscal.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 21979e76bba85c8f3c2c7dbf7013bf284f0f60c437859bc589297b14636514b1
description: Display dates using fiscal-year equivalents by setting a fiscal year start month on the data source.
products:
  - Tableau Desktop
  - Tableau Public
---
[Passer au contenu principal](#main-content)

# Dates fiscales

Dans certaines situations, un champ de date doit être exprimé en termes d’exercice financier pour une organisation. Les années civiles commencent le 1er janvier et se terminent le 31 décembre, tandis que l’exercice financier d’une organisation peut commencer un autre mois. Par exemple, l’exercice financier d’une entreprise peut être du 1er juin au 31 mai. Dans de tels cas, il est approprié d’afficher certaines valeurs de date dans une vue à l’aide d’équivalents fiscaux (exercice financier, trimestre fiscal et numéro de semaine fiscale) plutôt qu’à l’aide de leur équivalent civil.

Pour définir le premier mois de l’exercice financier pour une source de données, procédez comme suit :

1. Cliquez avec le bouton droit de la souris (contrôle+clic sur un Mac) sur la source de données dans le volet Données pour ouvrir la boîte de dialogue Propriétés de date.
2. Définissez le champ Début de l’exercice financier sur le mois approprié.

Pour chaque dimension de date, vous définissez le mois de début de l’exercice financier séparément. Dans le volet Données, faites un clic droit sur une dimension de date (Ctrl-clic sur Mac), et sélectionnez Propriétés par défaut > Début de l’exercice financier.

Le fait que l’utilisation du calendrier fiscal ait des conséquences ou non sur un niveau donné d’une dimension de date dépend de chaque situation.

<table class="table--plain"><thead><tr><th>Niveau de date</th><th>Conversion en date fiscale</th></tr></thead><tbody><tr><td>Année</td><td>Reflète l’exercice financier. Par exemple, si <span class="uicontrol">Début de l’exercice financier</span> est défini sur avril, le 1er&nbsp;juin&nbsp;2004 s’affiche sous la forme AF&nbsp;2005.</td></tr><tr><td>Trimestre</td><td><p>Le trimestre reflète le trimestre fiscal. Par exemple, si <span class="uicontrol">Début de l’exercice financier</span> est défini sur avril, le 1er&nbsp;juin&nbsp;2004 fait partie du trimestre T1.</p></td></tr><tr><td>Mois</td><td>Pas de changement. Le mois civil et le mois fiscal sont identiques.</td></tr><tr><td>Jour</td><td>Pas de changement. Le jour civil et le jour fiscal sont identiques.</td></tr><tr><td>Heure</td><td>Pas de changement. L’heure civile et l’heure fiscale sont identiques.</td></tr><tr><td>Minute</td><td>Pas de changement. La minute civile et la minute fiscale sont identiques.</td></tr><tr><td>Seconde</td><td>Pas de changement. La seconde civile et la seconde fiscale sont identiques.</td></tr><tr><td>Numéro de semaine</td><td><p>Le numéro de semaine reflète le numéro de semaine fiscale. Par exemple, si <span class="uicontrol">Début de l’exercice financier</span> est défini sur avril, le 1er&nbsp;avril&nbsp;2004 fait partie de la semaine&nbsp;1.</p></td></tr><tr><td>Jour de la semaine</td><td>Pas de changement. Le jour civil de la semaine et le jour de la semaine fiscal sont identiques.</td></tr><tr><td>MM/AAAA</td><td>Pas de changement. Ce format de date affiche toujours les dates civiles, même lorsqu’un exercice financier a été affecté.</td></tr><tr><td>A/M/J</td><td>Ce format de date affiche toujours les dates civiles, même lorsqu’un exercice financier a été désigné.</td></tr></tbody></table>

Les seuls niveaux de date indiquant explicitement que le calendrier fiscal est utilisé sont les niveaux Année et Trimestre. Les exercices financiers et les trimestres fiscaux sont affichés avec le préfixe EF. Cela n’est cependant pas vrai pour les mois fiscaux ou les numéros de semaine, qui ne présentent aucun repère fiscal particulier.

Dans le classeur Tableau, les désignations d’exercices financiers des dimensions de dates données s’appliquent à toutes les instances du champ. Les dates fiscales peuvent uniquement être appliquées aux dimensions des sources de données relationnelles.

La mise en forme de l’exercice financier s’applique à tous les formats de date qui incluent une année ou une année et un trimestre. En particulier, si vous appliquez un format de date personnalisé et n’utilisez que les espaces réservés « y » et « q », alors `FY` sera ajouté devant chaque année.

## Niveaux de date

Lorsqu’une dimension de date utilise un calendrier fiscal, seules les parties de date et les troncations présentes dans la vue indiqueront le calendrier fiscal :

<table class="table--plain"><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td><b>Partie ou troncature de date</b></td><td><b>Lors de l’utilisation d’un calendrier fiscal</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td>Partie de date Année</td><td>Le <span class="uicontrol">Début de l’exercice financier</span> est défini sur avril, le 1er&nbsp;juin&nbsp;2004 s’affiche sous la forme AF&nbsp;2005.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td>Partie de date Trimestre</td><td>Le <span class="uicontrol">Début de l’exercice financier</span> est défini sur avril, le 1er&nbsp;juin&nbsp;2004 fait partie du trimestre T1.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td>Partie de date Numéro de semaine</td><td>Le <span class="uicontrol">Début de l’exercice financier</span> est défini sur avril, le 1er&nbsp;avril&nbsp;2004 fait partie de la semaine&nbsp;1.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td>Troncature de date Année</td><td>Le <span class="uicontrol">Début de l’exercice financier</span> est défini sur mai, la date 1er&nbsp;juin&nbsp;2004 devient 1er&nbsp;mai&nbsp;2004.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td>Troncature de date Trimestre</td><td>Le <span class="uicontrol">Début de l’exercice financier</span> est défini sur juillet, la date 1er&nbsp;juin&nbsp;2004 devient le 1er&nbsp;avril&nbsp;2004.</td></tr></tbody></table>