---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c7c1b6f753246cd1db0b67c028017d3303cf7709bdfd532083477f50d5be2c40
title: Trouver la seconde date avec Tableau Prep
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/prep/prep_tutorial_2nddateA.md
canonical_url: https://help.tableau.com/current/prep/fr-ca/prep_tutorial_2nddateA.htm
source_site: help.tableau.com
content_type: documentation
content_hash: df5f5e193084190e6bcd6945a3d8a66b8470ade99aaddc61d71cd654e9f95ad5
description: "tutorial: find the second event date by shaping data in Tableau Prep."
---
[Passer au contenu principal](#main-content)

# Trouver la seconde date avec Tableau Prep

En matière d’analytique, il est souvent nécessaire de déterminer la date à laquelle un _second_ événement se produit, par exemple quand un client effectue un deuxième achat (devenant ainsi un client récurrent), ou quand un conducteur enfreint pour la seconde fois le code de la route. Il est facile de trouver la date d’un premier événement, il s’agit simplement de la date minimum. Trouver la seconde date est plus ardu.

Dans ce tutoriel en deux parties, nous allons organiser des données d’infractions routières et répondre aux questions suivantes :

1. Quelle était la durée, en jours, entre la première et la seconde infraction pour chaque conducteur?
2. Comparez les montants des amendes pour la première et la seconde infraction. Sont-ils corrélés?
3. Quel conducteur a eu la plus grosse amende? Lequel a eu l’amende la plus faible?
4. Combien de conducteurs ont commis plusieurs types d’infractions?
5. Quel était le montant moyen de l’amende pour les conducteurs n’ayant jamais effectué de stage de conduite obligatoire?

Dans Ia première étape, nous allons utiliser Tableau Prep Builder pour restructurer les données en vue de notre analyse. À la deuxième étape, [Analyse avec la seconde date dans Tableau Desktop](https://help.tableau.com/current/prep/fr-ca/prep_tutorial_2nddateB.htm), nous passerons à l’analyse dans Tableau Desktop.

L’objectif de ce tutoriel est de présenter divers concepts dans le contexte d’un scénario de la vie réelle et d’explorer les options, en déterminant de manière non prescriptive quelle est la plus adaptée. Au terme de ce didacticiel, vous devriez mieux appréhender l’incidence de la structure des données sur les calculs et l’analyse, et être familiarisé avec divers aspects de Tableau Prep et les calculs dans Tableau Desktop.

**Remarque :** pour effectuer les tâches décrites dans ce tutoriel, vous aurez besoin de Tableau Prep Builder (installé ou par le biais du navigateur) et des données téléchargées. Pour la deuxième partie, vous aurez également besoin de Tableau Desktop installé.  
  
L’ensemble de données est intitulé [Traffic Violations.xlsx](https://mkt.tableau.com/PrepTutorials/Traffic%20Violations.xlsx). Il est recommandé de l’enregistrer dans le dossier Mon référentiel Tableau Prep > Sources de données.

Pour installer Tableau Prep Builder et Tableau Desktop avant de poursuivre ce tutoriel, consultez le [Tableau Desktop Guide de déploiement de Tableau Desktop et Tableau Prep](https://help.tableau.com/current/desktopdeploy/fr-ca/desktop_deploy_welcome.htm#). Vous pouvez aussi télécharger [Tableau Prep](https://www.tableau.com/fr-ca/products/prep/download) ainsi que [Tableau Desktop](https://www.tableau.com/fr-ca/products/desktop/download) les versions d’évaluation gratuites de Tableau Desktop.

## Les données

Pour cet exemple, nous allons examiner des données d’infractions routières. Chaque infraction est une ligne. Le conducteur, la date, le type d’infraction, l’obligation ou non pour le conducteur de suivre un stage de conduite, et le montant de l’amende sont enregistrés.

![Aperçu de l’ensemble de données sur les infractions au code de la route](/tableau/current/fr-ca/prep/fr-ca/Img/prep_tutorial_2d_trafficviolations.png)

## Structure souhaitée des données

Les données sont actuellement structurées de manière à ce que chaque _infraction_ soit une ligne. Un conducteur ayant commis plusieurs infractions apparaît sur plusieurs lignes, et il n’est pas facile de distinguer s’il s’agit de sa première ou de sa seconde infraction.

Pour analyser les récidivistes, nous souhaitons un ensemble de données qui distingue les dates de première et seconde infraction, les informations associées à chacune de ces infractions, et où chaque ligne est un _conducteur_.

![Aperçu de la structure de données souhaitée](/tableau/current/fr-ca/prep/fr-ca/Img/prep_tutorial_2d_driverLOD.png)

## Restructuration des données

Comment utiliser Tableau Prep à cette fin? Nous allons créer le flux par étapes en récupérant la date de la première infraction, puis de la seconde, et en organisant l’ensemble de données final comme souhaité. Assurez-vous que vous avez téléchargé le fichier Excel ([Traffic Violations.xlsx](https://mkt.tableau.com/PrepTutorials/Traffic%20Violations.xlsx)) pour bien suivre le didacticiel.

### Agrégation initiale pour la date de la 1ère infraction

Tout d’abord, nous allons nous connecter au fichier **Traffic Violations.xlsx**.

1. Ouvrez Tableau Prep Builder.
2. Dans l’écran de démarrage, cliquez sur Se connecter aux données.
3. Dans le volet Connexions, cliquez sur Microsoft Excel. Accédez à l’emplacement où vous avez enregistré **Traffic Violations.xlsx** et cliquez sur Ouvrir.
4. La feuille **Infractions** devrait apparaître automatiquement dans le volet Flux.

Pour plus d’informations sur la connexion aux données, consultez [Se connecter aux données](https://help.tableau.com/current/prep/fr-ca/prep_connect.htm).

Ensuite, nous devons identifier la date de la première infraction pour chaque conducteur. Pour cela, nous utiliserons l’étape Agrégation, en créant un mini-ensemble de données comportant les champs **Driver ID** (ID de conducteur) et **Minimum Infraction Date** (Date minimum de l’infraction).

Lorsque vous utilisez une étape d’agrégation dans Tableau Prep, tout champ définissant ce qui constitue une ligne est un Champ groupé. (Pour nous, il s’agit de **Driver ID**.) Tous les champs qui seront agrégés et présentés au niveau des champs groupés correspondent à un Champ agrégé. (Pour nous, il s’agit de **Infraction Date**).

1. Dans le volet Flux, sélectionnez **Infractions**, cliquez sur l’icône plus ![Un bouton avec un signe plus.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_addicon.png) et sélectionnez Agrégation.
2. Faites glisser **Driver ID** vers la zone Champs groupés.
3. Faites glisser **Infraction Date** vers la zone Champs agrégés. L’agrégation par défaut est CNT (total). Cliquez sur CNT et modifiez l’agrégation sur Minimum.
    
    ![Le volet de configuration de l’étape d’agrégation montrant la disposition correcte des champs](/tableau/current/fr-ca/prep/fr-ca/Img/prep_tutorial_2d_aggregation1.png)
    
    Ceci identifie la date la plus petite (la plus ancienne), qui est la date de la première infraction par conducteur.

Pour plus d’informations sur les agrégations, consultez [Nettoyer et organiser les données](https://help.tableau.com/current/prep/fr-ca/prep_clean.htm#Group).

1. Dans le volet Flux, sélectionnez Agrégation 1, cliquez sur l’icône plus ![Un bouton avec un signe plus.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_addicon.png) et sélectionnez Étape de nettoyage afin que nous puissions nettoyer la sortie de l’agrégation.
2. Dans le volet Profil, double-cliquez sur le nom du champ **Infraction Date** et modifiez-le sur **1st Infraction Date** (Date de la 1ère infraction).

_À ce stade, le volet du flux et du profil devrait se présenter ainsi :_

![Image du flux en trois étapes](/tableau/current/fr-ca/prep/fr-ca/Img/prep_tutorial_2d_flowstate1.png)

Dans le volet Profil de cette étape de nettoyage, nous pouvons voir que nos données se composent maintenant de 39 lignes et seulement 2 champs. Tous les champs non utilisés pour le regroupement ou l’agrégation sont perdus. Par contre, nous voulons conserver une partie des renseignements d’origine. Nous pourrions soit ajouter ces champs au regroupement ou à l’agrégation (ce qui changerait le niveau de détail ou nécessiterait l’agrégation des données), soit lier ce mini-ensemble de données aux données d’origine (essentiellement en ajoutant une nouvelle colonne aux données d’origine pour le champ **1st Infraction Date**). Procédons à la jointure.

1. Dans le volet Flux, sélectionnez **Infractions**, cliquez sur l’icône plus ![Un bouton avec un signe plus.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_addicon.png) et sélectionnez Étape de nettoyage.
    
    Assurez-vous de survoler l’étape Infractions directement, et non pas la ligne entre cette étape et l’étape d’agrégation. Si la nouvelle étape de nettoyage est insérée entre les deux plutôt qu’un embranchement, utilisez la flèche Annuler dans la barre d’outils et réessayez. Le menu devrait indiquer _Ajouter_, et non pas _Insérer_.
    
    ![Agrégation initiale pour la date de la 1ère infraction.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_tutorial2nd_branch.png)

Votre flux est alors associé à toutes les données d’origine. Nous allons lier les résultats de l’agrégation à cette copie des données complètes. En effectuant une jointure avec **ID conducteur**, nous ajoutons la date minimum depuis notre agrégation dans les données d’origine.

1. Sélectionnez l’étape **Nettoyer 2** et faites-la glisser sur l’étape **Nettoyer 1**, puis déposez-la sur Lier.
2. La configuration de jointure par défaut devrait être correcte : une jointure interne sur **ID conducteur = ID conducteur**.
    
    ![Un tableau de données représentant une jointure interne entre deux ensembles de données d’identification de conducteurs, accompagné d’un type de jointure et d’un graphique à barres empilées pour consolider les résultats.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_tutorial_2d_join1.png)

Pour plus d’informations sur les jointures, consultez [Lier vos données](https://help.tableau.com/current/prep/fr-ca/prep_combine.htm#Join).

Étant donné que certains champs risquent d’être dupliqués lors d’une jointure (par exemple les champs dans la clause de jointure), il est souvent utile de nettoyer les champs superflus avant d’effectuer une jointure.

1. Dans le volet Flux, sélectionnez **Jointure 1**, cliquez sur l’icône Plus ![Un bouton avec un signe plus.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_addicon.png) et sélectionnez Étape de nettoyage.
2. Dans le volet Profil, faites un clic droit ou Ctrl-clic (MacOS) sur la fiche de **Driver ID-1**, et sélectionnez Supprimer.
3. Pour modifier l’ordre du champ, faites glisser la fiche **1st Infraction Date** entre **Driver ID** et **Infraction Date** où vous voyez apparaître la ligne noire.

_À ce stade, le flux devrait se présenter ainsi :_

![Image du flux en six étapes](/tableau/current/fr-ca/prep/fr-ca/Img/prep_tutorial_2d_flowstate2.png)

En examinant la grille des données ci-dessous, nous pouvons voir notre nouvel ensemble de données combinées. Nous avons la date d’infraction minimum (à savoir la première date) pour chaque conducteur ajouté à chaque ligne de l’ensemble de données.

![Aperçu des données avec le champ Date de la 1ère infraction](/tableau/current/fr-ca/prep/fr-ca/Img/prep_tutorial_2d_1stdatedatagrid.png)

### Seconde agrégation pour la date de la 2e infraction

Nous devons également déterminer la date de la seconde infraction. Pour cela, nous souhaitons filtrer à toute ligne où la date d’infraction est égale à la date minimum (en supprimant donc la première date). Nous pouvons alors prendre le minimum des dates restantes en utilisant une autre étape d’agrégation, ce qui nous laisse avec la seconde date, que nous allons renommer pour plus de clarté.

**Remarque :** nous souhaitons utiliser les données telles qu’elles sont actuellement dans **Nettoyer 3** ultérieurement dans le flux. Nous allons donc ajouter une autre étape de **nettoyage** pour obtenir la date de la seconde infraction. L’état actuel des données dans l’étape Nettoyer 3 sera ainsi disponible ultérieurement.

1. Dans le volet Flux, sélectionnez **Nettoyer 3**, cliquez sur l’icône plus ![Un bouton avec un signe plus.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_addicon.png) et sélectionnez Étape de nettoyage.
2. Dans la barre d’outils du volet Profil, choisissez Filtrer les valeurs. Créez un filtre `[Infraction Date] != [1st Infraction Date]`.
3. Supprimez le champ **1st Infraction Date**.
4. Dans le volet Flux, sélectionnez **Nettoyer 4**, cliquez sur l’icône plus ![Un bouton avec un signe plus.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_addicon.png) et sélectionnez Agréger.
5. Faites glisser **Driver ID** vers la zone Champs groupés. Faire glisser **Infraction Date** vers la zone Champs agrégés et modifiez l’agrégation sur Minimum.
6. Dans le volet Flux, sélectionnez **Agréger 2**, cliquez sur l’icône plus ![Un bouton avec un signe plus.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_addicon.png) et sélectionnez Étape de nettoyage. Renommez **Infraction Date** en **2nd Infraction Date**.

_À ce stade, le flux devrait se présenter ainsi :_

![Image du flux en neuf étapes](/tableau/current/fr-ca/prep/fr-ca/Img/prep_tutorial_2d_flowstate3.png)

La date de la seconde infraction est maintenant identifiée pour chaque conducteur. Pour associer tous les autres renseignements avec chaque infraction (type, amende, stage de conduite obligatoire), nous devons à nouveau les lier à l’ensemble de données tout entier.

1. Sélectionnez l’étape **Nettoyer 5** et faites-la glisser sur l’étape **Nettoyer 3**, puis déposez-la sur Lier.
2. À nouveau, la configuration de jointure par défaut devrait être correcte : une jointure interne sur **ID conducteur** = **ID conducteur**.
3. Dans le volet Flux, sélectionnez **Jointure 2**, cliquez sur l’icône Plus ![Un bouton avec un signe plus.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_addicon.png) et sélectionnez Étape de nettoyage. Supprimez les champs **Driver ID-1** et **1st Infraction Date** puisqu’ils ne sont plus nécessaires.

_À ce stade, le flux devrait se présenter ainsi :_

![Image du flux en onze étapes](/tableau/current/fr-ca/prep/fr-ca/Img/prep_tutorial_2d_flowstate4.png)

### Créer des ensembles de données entiers pour les 1ère et 2e infractions

Avant de poursuivre, prenons du recul et considérons tous les éléments dont nous disposons et comment nous souhaitons les faire fonctionner ensemble. Ce que nous recherchons au final est un ensemble de données qui se présente comme ceci, avec une colonne pour **ID conducteur**, puis des colonnes pour la date, le type, le stage de conduite obligatoire et le montant de l’amende pour les 1ère et 2e infractions.

![Aperçu de la structure de données souhaitée](/tableau/current/fr-ca/prep/fr-ca/Img/prep_tutorial_2d_driverLOD.png)

Comment y parvenir?

Dans l’étape **Nettoyer 3**, nous avons notre ensemble de données complet avec une colonne qui répète la date de la première infraction pour chaque conducteur.

![Vue de la grille de données de l’étape Nettoyer 3](/tableau/current/fr-ca/prep/fr-ca/Img/prep_tutorial_2d_clean3grid.png)

Nous souhaitons éliminer toutes les autres lignes pour un conducteur qui ne correspondent pas à la première infraction, créant ainsi un ensemble de données comportant uniquement les premières infractions. C’est-à-dire que nous souhaitons conserver uniquement les informations pour un conducteur donné lorsque **Date de première infraction = Date de l’infraction**. Une fois que nous avons appliqué un filtre pour conserver uniquement la ligne de la première infraction, nous pouvons supprimer le champ **Infraction Date** et mettre de l’ordre dans les noms des champs.

De même, après la seconde agrégation et jointure, nous avons notre ensemble de données complet avec une colonne pour la seconde date d’infraction.

![Vue de la grille de données de l’étape Nettoyer 6](/tableau/current/fr-ca/prep/fr-ca/Img/prep_tutorial_2d_clean6grid.png)

Nous pouvons appliquer un filtre similaire **Date de seconde infraction = Date de l’infraction** pour conserver uniquement la ligne d’information pour la 2e infraction de chaque conducteur. À nouveau, nous pouvons également renommer **Date de l’infraction** qui est maintenant redondant et mettre un peu d’ordre dans les noms des champs.

Nous allons commencer avec l’ensemble de données des premières infractions.

1. Dans le volet Flux, sélectionnez **Nettoyer 3**, cliquez sur l’icône plus ![Un bouton avec un signe plus.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_addicon.png) et sélectionnez Étape de nettoyage.
    
    Comme à l’étape 10 ci-dessus, nous voulons ajouter une branche pour la nouvelle étape de nettoyage, et non pas l’insérer entre Nettoyer 3 et Nettoyer 4.
2. Avec cette nouvelle étape Nettoyer sélectionnée, dans le volet Profil, cliquez sur Filtrer des valeurs dans la barre d’outils. Créez un filtre `[1st Infraction Date] = [Infraction Date]`.
3. Supprimez le champ **Infraction Date**.
4. Renommez les champs **Infraction Type**, **Traffic School** et **Fine Amount** de manière à ce qu’ils commencent par « 1st ».
5. Double-cliquez sur le nom **Nettoyer 7** sous l’étape dans le volet Flux et renommez-le **Robust 1st**.

Occupons-nous maintenant de l’ensemble de données des secondes infractions.

1. Dans le volet Flux, sélectionnez **Nettoyer 6**, après la dernière jointure.
2. Cliquez sur Filtrer les valeurs dans la barre d’outils. Créez un filtre `[2nd Infraction Date] = [Infraction Date]`.
3. Supprimez le champ **Infraction Date**.
4. Renommez les champs **Infraction Type**, **Traffic School** et **Fine Amount** de manière à ce qu’ils commencent par « 2nd ».
5. Double-cliquez sur le nom **Nettoyer 6** sous l’étape dans le volet Flux et renommez-le **Robust 2nd**.

_À ce stade, le flux devrait se présenter ainsi :_

![Vue du volet de flux en 12 étapes](/tableau/current/fr-ca/prep/fr-ca/Img/prep_tutorial_2d_flowstate5.png)

### Créer l’ensemble de données complet

Nous disposons maintenant de ces deux ensembles de données bien organisés avec des renseignements complets sur les premières et secondes infractions par conducteur. Nous allons pouvoir les lier à nouveau ensemble sur **ID conducteur** et obtenir la structure de données recherchée.

1. Sélectionnez **Robust 2nd** et faites-le glisser sur **Robust 1st**, en le déposant sur Lier.
2. La configuration de jointure par défaut devrait être correcte, sous la forme **ID conducteur = ID conducteur**.
3. Nous ne souhaitons pas déposer les conducteurs qui n’ont pas commis de seconde infraction, donc nous allons effectuer une jointure gauche. Dans la zone Type de jointure, cliquez sur la zone sans ombrage du diagramme à côté de **Robust 1st**, pour la transformer en jointure **Gauche**.
4. Dans le volet Flux, sélectionnez **Jointure 3**, cliquez sur l’icône Plus ![Un bouton avec un signe plus.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_addicon.png) et sélectionnez Étape de nettoyage. Supprimez le champ en double **Driver ID-1**.

Les données sont dans l’état souhaité, donc nous pouvons créer une sortie et passer à l’analyse.

1. Dans le volet Flux, sélectionnez **Nettoyer 6** que vous venez d’ajouter, cliquez sur l’icône plus ![Un bouton avec un signe plus.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_addicon.png) et sélectionnez Ajouter une sortie.
2. Dans le volet Sortie, modifiez le Type de sortie sur .csv puis cliquez sur Parcourir. Entrez **Infractions S** comme nom, et choisissez l’emplacement souhaité avant de cliquer sur Accepter pour enregistrer.
3. Cliquez sur le bouton Exécuter le flux ![Le bouton Exécuter le flux représenté par une flèche orientée vers la droite.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_run_flow.png) au bas du volet pour générer votre sortie. Cliquez sur Terminé dans la boîte de dialogue d’état pour fermer la boîte de dialogue.

**Conseil :** pour plus d’informations sur les fichiers de sortie et l’exécution d’un flux, consultez [Enregistrer et partager votre travail](https://help.tableau.com/current/prep/fr-ca/prep_save_share.htm#Export).

_Le flux final devrait se présenter comme suit :_

![Vue finale du flux complet](/tableau/current/fr-ca/prep/fr-ca/Img/prep_tutorial_2d_flowstate6.png)

**Remarque :** vous pouvez télécharger le fichier de flux terminé pour vérifier votre travail : [Driver Infractions.tflx](https://mkt.tableau.com/PrepTutorials/Driver%20Infractions.tflx)

## Récapitulatif

Pour la première étape de ce tutoriel, notre objectif était de prendre notre ensemble de données d’origine et de le préparer pour l’analyse relative aux premières et secondes infractions. Le processus consiste en trois phases : 

Identifier les dates de premières et secondes infractions :

1. Créer une agrégation qui conserve **Driver ID** et MIN **Infraction Date**. Liez cette agrégation avec l’ensemble de données d’origine pour créer un « ensemble de données intermédiaire » comportant la date de la première infraction (minimum) répétée pour chaque ligne.
2. Dans une nouvelle étape, filtrez toutes les lignes où **1st Infraction Date** est identique à **Infraction Date**. À partir de cet ensemble de données filtré, créez une agrégation qui conserve **Driver ID** et MIN **Infraction date**. Liez avec l’ensemble de données intermédiaire issu de la première étape. Cette opération identifie la date de la seconde infraction.

Créer des ensembles de données propres pour les premières et secondes infractions :

1. Revenez en arrière et créez une branche à partir de l’ensemble de données intermédiaire et appliquez un filtre de manière à conserver uniquement les lignes où **1st Infraction Date** est identique à **Infraction Date**. Un ensemble de données limité à la première infraction est alors créé. Mettez-y de l’ordre en supprimant tous les champs inutiles, et renommez tous les champs souhaités (à l’exception de **Driver ID**) pour indiquer qu’ils concernent la première infraction. Voici l’ensemble de données **Robust 1st**.
2. Mettez de l’ordre dans l’ensemble de données relatif à la date de la seconde infraction. Nettoyez les résultats de la jointure de l’étape 2 en appliquant un filtre de manière à conserver uniquement les lignes où **Date de seconde infraction** est identique à **infraction**. Supprimez tous les champs inutiles, et renommez tous les champs souhaités (à l’exception de **Driver ID**) pour indiquer qu’ils concernent la seconde infraction. Voici l’ensemble de données **Robust 2nd**.

Combiner les données de premières et secondes infractions en un seul ensemble de données :

1. Liez les ensembles de données **Robust 1st** et **Robust 2nd** en veillant à conserver tous les enregistrements de **Robust 1st** pour éviter de perdre les conducteurs n’ayant pas commis de seconde infraction.

Ensuite, nous souhaitons explorer l’analyse de ces données dans Tableau Desktop.

### 

Continuez avec [Analyse avec la seconde date dans Tableau Desktop](https://help.tableau.com/current/prep/fr-ca/prep_tutorial_2nddateB.htm).

**Remarque :** nous tenons à remercier Ann Jackson pour sa rubrique Workout Wednesday [Do Customers Spend More on Their First or Second Purchase?](https://www.workout-wednesday.com/2018/06/13/week-24-do-customers-spend-more-on-their-first-or-second-purchase/) et Andy Kriebel pour son astuce Tableau Prep [Returning the First and Second Purchase Dates](https://www.vizwiz.com/2018/06/first-second-purchase.html?m=1) qui ont fourni l’inspiration initiale pour ce tutoriel. Si vous cliquez sur ces liens, vous quitterez le site Web de Tableau. Tableau décline toute responsabilité quant à l’exactitude ou l’actualité des pages gérées par les fournisseurs externes. Contactez les propriétaires si vous avez des questions concernant son contenu.