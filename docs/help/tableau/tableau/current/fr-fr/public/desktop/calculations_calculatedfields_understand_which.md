---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5240bd1101ebeb4931ff96f45ef4f8c8e9c1c4ed31f2f00745c1e3f0193e694c
title: Choisir le type de calcul approprié
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/calculations_calculatedfields_understand_which.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/calculations_calculatedfields_understand_which.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 65114ea1f646baf06710aa7ab6c458bbfbd92828ebcca1bafa54a8bc5818862b
description: Choose the right calculation type for your analysis among basic, LOD, and table calculations.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Choisir le type de calcul approprié

Le type de calcul que vous choisissez dépend des besoins de votre analyse, de la question à laquelle vous souhaitez répondre et de la disposition de votre visualisation.

## Quel est le calcul adapté à votre analyse ?

Il n’est pas toujours simple de choisir le type de calcul à utiliser pour votre analyse. lorsque vous tentez de vous décider, considérez les questions et les exemples suivants.

**Remarque**: ce contenu a été publié à l’origine sur le Blog de Tableau. Consultez [Guide pratique pour choisir le type de calcul adapté à votre question](https://www.tableau.com/fr-fr/about/blog/2016/4/guide-choosing-right-calculation-your-question-53667).

  

### Expression de base ou calcul de table ?

**Question 1** :

La visualisation contient-elle déjà toutes les valeurs de données dont vous avez besoin ?

- Si la réponse est **oui** : vous pouvez utiliser un calcul de table.
- Si la réponse est **non** : utilisez un calcul de base.

![Un organigramme pour déterminer s’il est préférable d’utiliser un calcul de table ou une expression de base, selon que la visualisation contient toutes les valeurs de données ou non. Si la visualisation contient déjà toutes les valeurs de données dont vous avez besoin, utilisez une expression de base. Dans le cas contraire, utilisez un calcul de table.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/CalcsBasics_flowchart1.png)

##### **Exemple** :

Considérez les deux visualisations suivantes. La visualisation sur la gauche est un graphique à barres qui montre les ventes totales par pays/région. La visualisation sur la droite montre également les ventes par pays/région, mais les ventes ont été désagrégées.

Comment pourriez-vous calculer le 90è centile de ventes pour chacune de ces visualisations ?

![Deux graphiques affichent les ventes par pays/région. Un graphique est un graphique à barres et l’autre est un nuage de points.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/CalcsBasic_chart1.png)

Le graphique à barres sur la gauche est agrégé par SUM. La vue ne contient donc pas suffisamment de détails pour utiliser un calcul de table. Vous pouvez utiliser une expression d’agrégation de base pour calculer le 90è centile de ventes pour chaque pays de cet exemple en utilisant la formule suivante :

PERCENTILE(\[Sales\], .90)

Le résultat est une valeur pour le 90è centile par pays sous forme d’étiquette pour chaque barre.

![Un graphique à barres horizontales affiche les ventes par pays.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/CalcsBasic_chart2.png)

Le graphique de droite inclut toutefois une valeur de données pour chaque bon de commande. Une distribution plus large et des valeurs atypiques s’affichent. La vue contient suffisamment de détails pour utiliser un calcul de table.

Vous pouvez calculer le 90è centile de ventes pour chaque pays en utilisant une bande de distribution (équivalent à un calcul de table). Cette visualisation contient davantage de contexte.

![Un nuage de points affiche les ventes par pays.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/CalcsBasic_chart3.png)

Les deux calculs aboutissent aux mêmes valeurs, mais les informations exploitables que vous collectez pour chacun diffèrent en fonction du niveau de détail (la quantité de données) dans la visualisation.

  

### Expression de base ou expression de niveau de détail ?

Si vous n’avez pas toutes les données dont vous avez besoin dans la visualisation, vous avez besoin de transmettre votre calcul à la source de données. Cela signifie que vous devez utiliser un calcul de base ou une expression LOD.

Si vous avez répondu **non** à la [question 1](#q1) ou à la question :

**Question 2** :

La granularité de votre question correspond-elle à la granularité de la visualisation ou de la source de données ?

- Si la réponse est **oui** : utilisez une expression de base.
- Si la réponse est **non** : utilisez une expression LOD (Level of Detail).

![Un organigramme montrant le processus qui permet de déterminer le mode de calcul des données pour une visualisation. Si la visualisation contient déjà toutes les valeurs de données dont vous avez besoin, utilisez un calcul de table. Si ce n’est pas le cas, demandez-vous si la granularité de votre question correspond à la granularité de la visualisation ou bien de la source. Si c’est le cas, utilisez une expression de niveau de détail. Si ce n’est pas le cas, utilisez une expression de base.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/CalcsBasics_flowchart3.png)

##### **Exemple**

Considérez la visualisation suivante. Elle représente le 90è centile de ventes pour toutes les commandes dans chaque pays.

![Un graphique à barres affichant le 90e percentile des ventes par pays.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/CalcsBasic_chart10.png)

Cet exemple utilise la source de données Sample - Superstore. fournie avec Tableau. Si vous êtes familier avec la source de données Sample-Superstore, vous savez peut-être qu’il y a une ligne de données par ID de commande. La granularité de la source de données est donc Order ID (ID de commande). La granularité de la visualisation est toutefois Country (Pays).

Si vous souhaitez savoir quelle est la valeur de 90è centile de ventes pour les commandes dans chaque pays au niveau de granularité ID de commande, vous pouvez utiliser l’expression LOD suivante :

 {INCLUDE \[Order ID\] : SUM(\[Sales\])}

Vous pouvez ensuite modifier le champ de manière à agréger au niveau du 90è centile dans la vue.

Pour ce faire, cliquez sur le menu déroulant du champ et sélectionnez **Mesure** > **Centile** > **90**.

Le diagramme suivant démontre comment l’expression LOD fonctionne dans ce cas :

![Un diagramme illustrant la relation entre l’agrégation et la granularité.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/CalcsBasics_diagram1.png)

1. Les données sont au début complètement agrégées au niveau SUM(Sales) puis descendent au niveau de détail Pays : SUM(Sales) au niveau Pays.
2. Le calcul de niveau de détail est appliqué et les données gagnent en granularité : SUM(Sales) au niveau Pays + ID de commande.
3. Le calcul de niveau de détail est agrégé au 90è centile : PCT90(SUM(Sales) au niveau Pays + ID de commande)

Le résultat est le suivant :

![Un graphique à barres horizontales affichant le 90e percentile des ventes par ID de commande dans différents pays.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/CalcsBasic_chart11.png)

### Calcul de table ou expression LOD (Level of Detail) ?

Lorsque vous choisissez entre un calcul de table et un calcul LOD, le processus est très similaire au choix entre un calcul de table et une expression de base. Posez-vous les questions suivantes :

_La visualisation contient-elle déjà toutes les valeurs de données dont vous avez besoin ?_

- Si la réponse est **Oui**, utilisez un calcul de base.
- Si la réponse est **Non**, demandez-vous : _La granularité de votre question correspond-elle à la granularité de la visualisation ou à la granularité de la source de données ?_ Si la réponse est **Non**, utilisez un calcul LOD.

![Un organigramme montrant le processus qui permet de déterminer le mode de calcul des données pour une visualisation.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/CalcsBasics_flowchart3.png)

### Calculs de table uniquement

Dans certains cas, seul un calcul de table fonctionnera. Il s’agit des scénarios suivants :

- Classement
- Récursion (par exemple totaux cumulés)
- Calculs mobiles (par exemple moyennes mobiles)
- Calculs inter-lignes (par exemple calculs d’une période par rapport à une autre)

Si votre analyse requiert l’un des scénarios suivants, utilisez un calcul de table.

![Un organigramme avec des étapes pour déterminer le type de calcul à utiliser.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/CalcsBasics_flowchart4.png)

##### **Exemple**

Considérez la visualisation suivante. Elle affiche le prix de clôture moyen pour plusieurs actions entre septembre 2014 et septembre 2015.

![Un graphique en courbes affiche les cours de clôture d’une sélection d’entreprises sur un an.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/CalcsBasic_chart8.png)

Si vous souhaitez voir le nombre de fois que le prix de clôture a dépassé sa valeur de clôture record à ce jour, vous devez utiliser un calcul de table, plus spécifiquement un calcul récursif.

Pourquoi ? Parce que les calculs de table peuvent générer plusieurs valeurs pour chaque partition de données (cellule, volet, table), tandis que les expressions de base et LOD peuvent uniquement générer une valeur unique pour chaque partition ou regroupement de données.

Pour calculer le nombre de fois où le prix de clôture a dépassé son prix de clôture record pour chaque action, voici quelques étapes à effectuer.

1. Vous devez tenir compte de toutes les précédentes valeurs pour voir si vous avez atteint une nouvelle valeur de clôture maximum. Vous pouvez le faire avec une fonction RUNNING\_MAX. Par exemple, considérez le calcul suivant utilisant Jour (dans la table) et intitulé **Record to Date** (Record à ce jour) :
    
    RUNNING\_MAX(AVG(\[Close\]))
2. Vous pouvez maintenant marquer les jours où le record a été battu à l’aide du calcul suivant qui utilise Jour (dans la table) et est intitulé **Count Days Record Broken** (Nombre de jours avec record battu) :
    
    IF AVG(\[Close\]) = \[Record to Date\]   
    THEN 1   
    ELSE 0   
    END
3. Enfin, vous pouvez comptabiliser ces jours à l’aide du calcul suivant qui utilise Jour (dans la table) :
    
    RUNNING\_SUM(\[Count Days Record Broken\])
    
    Lorsque vous ajoutez le champ calculé final à la vue au lieu de Avg(Close), vous obtenez un résultat de ce type :
    
    ![Un graphique en courbes qui affiche la fréquence d’apparition d’un symbole boursier au fil du temps.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/CalcsBasic_chart9.png)

  

### Poursuivez avec [Conseils pour apprendre à créer des calculs](https://help.tableau.com/current/public/desktop/fr-fr/calculations_calculatedfields_understand_formulas.htm)

### Également dans cette série :

[Comprendre les calculs dans Tableau](https://help.tableau.com/current/public/desktop/fr-fr/calculations_calculatedfields_understand.htm)

[Types de calculs dans Tableau](https://help.tableau.com/current/public/desktop/fr-fr/calculations_calculatedfields_understand_types.htm)