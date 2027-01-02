---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6ed325dc25e77be7a1c6fcb98778ac8b8875a3ee153178cc4e6339e3b36d4844
title: Créer une vue de base pour explorer vos données
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/getstarted_buildmanual_ex1basic.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/getstarted_buildmanual_ex1basic.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dd693b428047e2aea9537b851aa09a6dcbc4b9dbe641b948f8ea5149ec03e887
description: Build a basic view with Sample - Superstore to explore your data in Tableau.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Créer une vue de base pour explorer vos données

Cette rubrique utilise la source de données Exemple - Hypermarché pour vous guider tout au long de la création de vues de base et de l’exploration de vos données. Elle montre comment votre vue de données dans Tableau évolue tout au long de votre processus d’exploration.

Si vous utilisez Tableau Cloud et Tableau Server pour explorer les données et modifier les vues, consultez [Utiliser Tableau sur le Web](https://help.tableau.com/current/pro/desktop/fr-ca/web_author_home.htm).

## Vous connecter à vos données

La première étape consiste à vous connecter aux données que vous souhaitez explorer. Cet exemple montre la procédure permettant de se connecter à des données Exemple - Hypermarché dans Tableau Desktop.

1. Ouvrez Tableau, puis connectez-vous au fichier Excel Exemple - Hypermarché.
    
    - **Tableau Desktop** : sur la page de démarrage, sous Connexion, sélectionnez Microsoft Excel. Dans la boîte de dialogue Ouvrir, accédez à /Documents/Mon référentiel Tableau/Sources de données/numéro de version/\[langue\], sélectionnez Exemple - Hypermarché, puis cliquez sur Ouvrir.
    - **Tableau Desktop avec Tableau Studio** : dans la barre d’outils, sélectionnez Connexion, puis Fichiers. Dans la boîte de dialogue Connexion à un fichier, sélectionnez Parcourir. Accédez à /Documents/Mon référentiel Tableau/Sources de données/numéro de version/langue, sélectionnez Exemple - Hypermarché, puis cliquez sur Ouvrir.
    
    **Remarque** : Dans Tableau Studio, le menu Connexion remplace la liste des connecteurs sur la page de démarrage. Les fichiers Excel et les autres types de fichiers se trouvent sous Fichiers. Les bases de données et les sources infonuagiques se trouvent sous Connecteurs.
2. Une fois que vous êtes connecté aux données Excel, la page Source de données affiche les feuilles ou les tables de vos données. Faites glisser la table « Orders » vers l’_espace de travail_ pour commencer à explorer ces données.
    
    ![Page Source de données avec une table Commandes sur l’espace de travail.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/gs_connect8.png)
    
    Selon la manière dont vos données sont structurées, vous devrez faire un peu de préparation et d’intégration de données avant de commencer à les explorer dans Tableau. Pour plus d’informations sur la connexion à vos données, consultez [Connexion aux données et préparation des données](https://help.tableau.com/current/pro/desktop/fr-ca/data.htm) et [Conseils pour utiliser vos données](https://help.tableau.com/current/pro/desktop/fr-ca/data_tips.htm).
3. Sélectionnez l’onglet de la feuille pour atteindre la nouvelle feuille de calcul et démarrer votre analyse.

### Présentation du volet Données

Dans la feuille de calcul, les colonnes de votre source de données sont affichées sous forme de champs sur la partie gauche dans le volet Données. Le volet Données contient une variété de champs organisés par table. Pour chaque table ou dossier d’une source de données, les champs de dimensions apparaissent au-dessus de la ligne grise, et les champs de mesures apparaissent sous la ligne grise. En général, les champs de dimensions contiennent des données de catégorie, telles que les dates et les types de produits, tandis que les champs de mesures contiennent des données numériques, telles que les ventes et les profits. Dans certains cas, une table ou un dossier peut contenir uniquement des dimensions, ou uniquement des mesures pour commencer. Pour plus d’informations, consultez [Dimensions et mesures, Bleu et vert](https://help.tableau.com/current/pro/desktop/fr-ca/datafields_typesandroles.htm).

Pour en savoir plus sur la recherche de champs dans le volet Données, consultez [Rechercher des champs](https://help.tableau.com/current/pro/desktop/fr-ca/datafields_dwfeatures.htm#Find). Pour plus d’informations sur les composants de l’espace de travail, consultez [Espace de travail Tableau](https://help.tableau.com/current/pro/desktop/fr-ca/environment_workspace.htm).

Si un classeur comporte plus d’une source de données, cliquez sur le nom de la connexion de source de données dans le volet Données pour la sélectionner. Pour plus d’informations, consultez [Naviguer dans les sources de données dans le volet Données](https://help.tableau.com/current/pro/desktop/fr-ca/multipleconnections_navigateconnections.htm).

Conseil : Pour plus d’informations sur les moyens de personnaliser les champs dans le volet Données, consultez [Organiser et personnaliser les champs du volet Données](https://help.tableau.com/current/pro/desktop/fr-ca/datafields_dwfeatures.htm), [Modifier les paramètres par défaut des champs](https://help.tableau.com/current/pro/desktop/fr-ca/datafields_fieldproperties.htm) et [Utiliser des champs de données dans le volet Données](https://help.tableau.com/current/pro/desktop/fr-ca/datafields_understanddatawindow.htm).

Si vous avez des champs de dimensions, il peut arriver que vous souhaitiez les regrouper dans un dossier ou en tant que hiérarchie. Par exemple, dans cette source de données, Country, State, City et Postal Code sont regroupés dans une hiérarchie appelée Location. Vous pouvez explorer en cascade une hiérarchie en sélectionnant le signe \[+\] dans un champ, ou la réduire à nouveau en sélectionnant le signe \[-\] dans un champ.

## Créer la vue

Une **vue** est une visualisation que vous créez dans Tableau. Il peut s’agir d’un graphique, d’une carte, d’un tracé ou même d’un tableau de texte.

Avant de commencer à créer une vue, réfléchissez à la question ou aux questions auxquelles vous espérez répondre avec des données. Chaque vue que vous créez dans Tableau devrait commencer par une question. Que voulez-vous savoir?

Chaque fois que vous glissez un champ dans la vue ou dans une étagère, vous posez une question sur les données. La question varie en fonction du champ que vous choisissez, de l’endroit où vous la placez et de l’ordre dans lequel vous l’ajoutez à la vue.

Pour chaque question que vous posez, la vue se transforme pour afficher une réponse visuelle, avec des repères représentés par des formes, du texte, des hiérarchies, des structures de table, des axes, des couleurs, etc.

### Différentes manières de commencer à créer une vue

Lorsque vous créez une vue, vous ajoutez des champs dans le volet Données. Vous pouvez faire ceci de différentes manières.

Par exemple :

- Faites glisser les champs du volet Données et déplacez-les vers les fiches et les étagères des feuilles de calcul Tableau.
- Double-cliquez sur un ou plusieurs champs dans le volet Données.
- Sélectionnez un ou plusieurs champs dans le volet Données, puis choisissez un type de graphique Montrez-moi qui identifie les types de graphique appropriés aux champs sélectionnés. Pour en savoir plus, consultez [Utiliser Montrez-moi pour démarrer une vue](https://help.tableau.com/current/pro/desktop/fr-ca/buildauto_showme.htm).
- Pour commencer à créer une vue tabulaire, déposez un champ sur la grille Déposer le champ ici.
    
    ![Une table avec trois emplacements intitulés « Déposer le champ ici ».](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/dropFieldHere.png)
    
    Pour plus d’informations sur la création de visualisations avec les champs, consultez [Commencer à créer une visualisation en faisant glisser des champs vers la vue](https://help.tableau.com/current/pro/desktop/fr-ca/buildmanual_dragging.htm).
    
    Lorsque vous commencez à explorer des données dans Tableau, vous trouverez ici de nombreuses manières de créer une vue. Tableau est extrêmement flexible et vous laisse grande latitude. Lorsque vous créez une vue, si vous prenez un chemin qui ne répond pas à votre question, vous pouvez toujours annuler et revenir à un point précédent de votre exploration.
    
    - Pour annuler ou rétablir, sélectionnez Annuler ![Une flèche pointant vers la gauche.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/undo.png) ou Rétablir ![Icône Rétablir.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/redo.png) dans la barre d’outils.
    
    Vous pouvez annuler pour revenir à la dernière fois où vous avez ouvert le classeur. Vous pouvez annuler ou répéter cette action autant de fois que vous le souhaitez.

### Créer une vue à partir de zéro

Ces étapes montrent comment créer une vue de base affichant le profit année par année.

1. Depuis la zone Dimensions dans le volet **Données**, faites glisser le champ Order Date vers l’étagère **Colonnes**. Vous devez peut-être développer la hiérarchie Order pour voir Order Date.
    
    Lorsque vous faites glisser un champ sur une étagère, un signe plus indique que l’étagère peut accepter ce champ.
    
    ![Une visualisation Tableau avec une flèche indiquant que la dimension Date de commande est déplacée du volet Données vers l’étagère Colonnes.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/example1a.png)
    
    La table obtenue contient quatre colonnes et une ligne. Chaque en-tête de colonne représente un membre du champ Order Date (le niveau de date par défaut est YEAR). Chaque cellule contient une étiquette « Abc » d’espace réservé, indiquant que le type de repère actuel pour cette vue est Texte.
    
    ![Une table affichant les dates de commande par année.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/Example_1b.png)
    
    Remarquez que le champ est coloré en bleu, ce qui signifie qu’il est _discret_. Pour plus d’informations, consultez [Dimensions et mesures, Bleu et vert](https://help.tableau.com/current/pro/desktop/fr-ca/datafields_typesandroles.htm).
    
    Le niveau de date par défaut est déterminé par le plus haut niveau contenant plusieurs valeurs discrètes (par exemple, plusieurs années, plusieurs mois, etc.). Cela signifie que si \[Order Date\] (date de commande) était composée de données pour une seule année, mais avec plusieurs mois, le niveau par défaut aurait été le mois. Vous pouvez modifier le niveau de date à l’aide du menu du champ.  
    ![Un menu affiche les différents formats de date, notamment l’année, le trimestre, le mois et le jour.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/Example_1c.png)
    
    Si vous vous demandez pourquoi il y a deux ensembles de niveaux de date (de l’année au jour), le premier ensemble d’options utilise des parties de date (étiquettes discrètes, ainsi « mai » a la même valeur que ce soit pour 2024 ou pour 2034) et le second ensemble d’options utilise des troncatures de date (valeurs continues, ainsi mai 2024 a une valeur différente de mai 2034). Pour plus d’informations, consultez [Modifier les niveaux de dates](https://help.tableau.com/current/pro/desktop/fr-ca/dates_levels.htm).
    
    **Conseil :** pour masquer le titre sur la feuille, sélectionnez la liste déroulante à droite du titre (Feuille 1), et sélectionnez Masquer le titre.
2. Dans le volet **Données**, faites glisser le champ Profit vers l’étagère Lignes.
    
    ![Les champs « Profit » et « Date de commande » créent une table qui calcule le profit par an.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/Example_1d.png)
    
    Le champ Profit s’affiche en vert sur l’étagère Lignes, ce qui signifie qu’il est continu. De même, le nom du champ change en SUM(Profit). C’est parce que les mesures sont agrégées automatiquement lorsque vous les ajoutez à la vue et l’agrégation par défaut pour cette mesure est SUM. Pour plus d’informations sur ce qui se passe lorsque vous ajoutez une mesure à une vue—et pourquoi—consultez [Dimensions et mesures, Bleu et vert](https://help.tableau.com/current/pro/desktop/fr-ca/datafields_typesandroles.htm).
    
    Tableau convertit la table en un graphique en courbes et crée un axe vertical (le long de la partie gauche) pour la mesure.
    
    Un graphique en courbes est un excellent moyen de comparer les données sur une période définie et d’identifier efficacement les tendances.
    
    Le graphique en courbes affiche les profits sur une période définie. Chaque point de la courbe représente la somme des profits pour l’année correspondante.
    
    ![Un graphique en courbes illustrant l’augmentation constante du profit de 2021 à 2024.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/Example_1e.png)
    
    L’étape suivante consiste à approfondir l’analyse de la dimension temporelle.
    
    ## Explorer les données en détail
    
    Cette étape vous montre comment modifier la vue de manière à afficher des trimestres en plus d’années. Lorsque vous explorez la hiérarchie en cascade, la vue change pour devenir une table imbriquée.
    
    Vous pouvez afficher le contenu du champ \[Order Date\] par trimestre en utilisant l’une des méthodes suivantes :
    
    - Sélectionnez le bouton plus ![Un symbole plus.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/symbol_plusminus.png) sur la partie gauche du champ YEAR(Order Date) sur Colonnes.
        
        ![Le curseur survole une dimension dans l’étagère Colonnes qui affiche une infobulle indiquant « année de la date de commande ».](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/example2a.png)
    - Faites (à nouveau) glisser le champ **Order Date** du volet Données vers l’étagère **Colonnes** à droite du champ Year(Order Date).
    
    La nouvelle dimension divise la vue en plusieurs volets pour chaque année. Chaque volet, à son tour, possède des colonnes pour les trimestres. Cette vue est appelée table imbriquée car elle affiche plusieurs en-têtes, avec des trimestres imbriqués dans les années. Le mot « en-têtes » est un peu trompeur dans cet exemple car les en-têtes d’année sont affichés en haut du graphique, tandis que les en-têtes de trimestre sont affichés en bas.
    
    ![Un graphique en courbes illustrant les profits trimestriels de 2016 à 2019.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/example2c.png)
    
    ## Augmenter le niveau de détail avec les petits multiples
    
    Cette étape montre comment modifier la vue de table imbriquée pour ajouter un segment client. Cela crée ce que nous appelons une vue _Petits multiples_.
    
    Faites glisser la dimension Segment depuis le volet **Données**, puis déposez-la juste à gauche de **SUM(Profit)** sur les lignes.
    
    ![Une visualisation avec une flèche indiquant que la dimension Segment est déplacée du volet Données vers l’étagère Lignes.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/example3c.png)
    
    Le champ est ajouté à l’étagère Lignes et des en-têtes de lignes sont créés. Chaque en-tête représente un membre du champ Segment.
    
    En option, vous pouvez atteindre le même résultat en glissant-déposant Segment juste à gauche de l’axe Profit dans la vue (affichée ci-dessous). Tableau prend souvent en charge plusieurs manières d’ajouter des champs à la vue.
    
    ![Un graphique en courbes du profit sur une période définie.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/example3a.png)
    
    **Remarque :** Tableau ne permet pas de placer une dimension à droite d’une mesure, que ce soit dans les étagères des colonnes ou des lignes parce que cette structure visuelle ne ferait pas sens dans la vue.
    
    La nouvelle dimension divise la vue en 12 volets : un pour chaque combinaison d’année et de segment. Cette vue est un exemple plus complexe d’une table imbriquée. Toute vue qui contient cette sorte de grille de graphiques individuels est appelée une vue Petits multiples.
    
    ![Un graphique en courbes qui présente le profit par segment et par trimestre pour les années 2016 à 2019.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/example3b.png)
    
    Cela pourrait être la bonne quantité de granularité pour la vue. Une autre option à ce stade serait de filtrer certaines des données hors de la vue pour la simplifier.
    
    ## Filtrer la vue pour centrer votre exploration
    
    Cette section explique comment vous pouvez centrer votre exploration de manière à n’afficher qu’un sous-ensemble de données, par exemple modifier la vue pour n’afficher que les données de commandes de 2018 et 2019.
    
    1. Faites glisser la mesure **Order Date** du volet **Données** vers l’étagère Filtres.
        
        ![Boîte de dialogue Champ de filtre avec des options pour le filtrage par date de commande et la mesure Années en surbrillance.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/example4a.png)
    2. Dans la boîte de dialogue Filtrer, choisissez le niveau de dates sur lequel vous souhaitez effectuer le filtrage—Années. Cliquez ensuite sur Suivant.
    3. Dans le volet suivant, supprimez deux années que vous ne souhaitez pas inclure dans la vue, 2021 et 2022 dans ce cas.
    4. Une fois que vous avez terminé, sélectionnez OK.
    
    La vue se met à jour pour n’afficher que les lignes de données où la date de commande est 2023 ou 2024. Tableau peut désormais allouer plus d’espace aux données qui vous intéressent.
    
    ![Un graphique en courbes qui présente le profit par segment et par trimestre pour 2018 et 2019.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/example4f.png)
    
    Ensuite, vous augmenterez le niveau de détail de votre exploration des données en faisant glisser un champ vers la propriété Couleur de la carte Repères.
    
    ## Utiliser la fiche Repères pour approfondir votre analyse
    
    Cette étape vous montre comment modifier la vue pour colorer les repères basés sur la région.
    
    1. Faites glisser la dimension Region du volet **Données** vers l’étagère Couleurs.
        
        Le placement d’une dimension sur l’étagère des couleurs permet de séparer les repères en fonction des membres présents dans la dimension et d’attribuer une couleur unique à chacun d’entre eux. La légende des couleurs affiche chaque nom de membre et la couleur qui lui est associée.
        
        ![Une visualisation avec une flèche indiquant que la dimension Zone géographique est déplacée du volet Données vers la section Couleur de la fiche Repères.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/example5a.png)
        
        Chaque volet contient désormais quatre lignes, soit une par région. La visualisation affiche désormais les données de bénéfices résumées au niveau de détail Région.
        
        La vue affiche désormais le bénéfice de chaque segment client et chaque région pour les commandes de 2018 et 2019.
        
        ![Un graphique en courbes qui montre les tendances de profit par zone géographique et par trimestre pour les années 2018 et 2019.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/example5b.png)
        
        Pour plus d’informations sur la fiche Repères et le niveau de détail, consultez [Référence des étagères et des fiches](https://help.tableau.com/current/pro/desktop/fr-ca/buildmanual_shelves.htm#Mark), [Repères](https://help.tableau.com/current/pro/desktop/fr-ca/view_parts.htm#Marks) et [Comment les dimensions affectent le niveau de détail dans la vue](https://help.tableau.com/current/pro/desktop/fr-ca/datafields_typesandroles.htm#DimLOD). Voir également [Comprendre le grain dans vos données](https://www.tableautim.com/playlist-video/understanding-the-grain-of-your-data-in-tableau) de Tableau Tim.

## Autres ressources

Pour des rubriques et des sites connexes, consultez également :

- Tutoriel détaillé Tableau Desktop : [Premiers pas avec Tableau Desktop](https://help.tableau.com/current/guides/get-started-tutorial/fr-ca/get-started-tutorial-home.htm)
- Webinaires à la demande : [Secrets de l’analytique visuelle](https://www.tableau.com/fr-ca/learn/series/secrets-of-visual-analytics)
- Créez des types de graphiques de base : [Créer des types de graphiques courants dans les vues de données](https://help.tableau.com/current/pro/desktop/fr-ca/dataview_examples.htm) et [Choisir le type de graphique adapté à vos données](https://help.tableau.com/current/pro/desktop/fr-ca/what_chart_example.htm)
- Créer des cartes : [Cartes et analyse des données géographiques dans Tableau](https://help.tableau.com/current/pro/desktop/fr-ca/maps.htm)
- Utiliser Tableau Cloud et Tableau Server pour explorer les données et modifier les vues : [Utiliser Tableau sur le Web](https://help.tableau.com/current/pro/desktop/fr-ca/web_author_home.htm)

**Visionner une vidéo** : vous pouvez voir de nombreux concepts et fonctionnalités de produits Tableau discutés et démontrés sur le [site Web de Tableau Tim](https://www.tableautim.com/playlist-video/pie-chart-in-tableau-tableau-charts) et [sur le canal YouTube](https://www.youtube.com/@TableauTim/videos).