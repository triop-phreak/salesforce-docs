---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1e520a22ccbf6f985675036af5fe9cfd7bb701e8cf5f3f8d0572be3062938422
title: Créer automatiquement des vues avec la fonctionnalité « Parlez aux données »
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/pro/desktop/ask_data.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-fr/ask_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6b96114140108fb1ee205d834d7d6f85c42bfc572e492b72285e7ac35864901a
description: Changements importants à venir pour les fonctionnalités Parlez aux données et Métriques
products:
  - Tableau Server
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Créer automatiquement des vues avec la fonctionnalité « Parlez aux données »

**Changements importants à venir pour les fonctionnalités Parlez aux données et Métriques**

Les fonctionnalités Parlez aux données et Métriques de Tableau seront supprimées de Tableau Cloud en février 2024 et de Tableau Server version 2024.2. Grâce aux progrès des technologies du langage naturel, nous développons une interface améliorée qui permettra de poser plus facilement des questions sur vos données et de rester au courant des changements. Pour plus d’informations, voir [Comment Tableau AI et Tableau Pulse réinventent l’expérience des données.](https://www.tableau.com/fr-fr/blog/tableau-pulse-and-tableau-gpt)

Parlez aux données vous permet de saisir une question dans un langage courant et d’obtenir aussitôt une réponse directement dans Tableau. Les réponses se présentent sous la forme de visualisations de données automatiques, sans nécessité de faire glisser-déposer des champs manuellement ni de comprendre les nuances de la structure de vos données.

La fonctionnalité Parlez aux données vous permet de poser des questions sophistiquées de manière naturelle. Elle prend en charge des concepts analytiques clés tels que les analyses dans le temps et l’espace, et une compréhension des phrases de conversation telles que « année dernière » et « le plus populaire ».  
  
![Créer une visualisation à l’aide de Parlez aux données](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/askdata_1.gif)  

## Accéder aux loupes Parlez aux données

Avant de pouvoir interroger une source de données avec Parlez aux données, [un auteur Tableau doit d’abord créer une Loupe](https://help.tableau.com/current/pro/desktop/fr-fr/ask_data_lenses.htm) qui spécifie le sous-ensemble de champs de données utilisé par la loupe.

Dans Tableau, voici tous les emplacements où vous pouvez accéder à une loupe Parlez aux données :

- Dans la page Toutes les loupes au niveau supérieur de votre site Tableau Cloud ou Tableau Server.
    
    ![Loupes d’analyse des campagnes publicitaires et des expéditions pour Parlez aux données.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/ask_data_all_lenses.png)
- Dans l’onglet Parlez aux données d’une source de données pour laquelle des loupes ont été créées.
    
    ![La page de la source de données Super Store s’affiche avec mise en surbrillance de trois options de loupes connectées.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/ask_data_connected_lenses.png)
- Dans un objet Parlez aux données sur un tableau de bord.
    
    ![Un tableau de bord avec une carte, un nuage de points et une liste de classement des clients.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/ask_data_in_dashboard.png)

## Parlez aux données depuis une page Loupe ou un objet de tableau de bord

### Accéder à une loupe et découvrir ses données en profondeur

1. Accédez à une loupe via la page Toutes les loupes de votre site Tableau, l’onglet Parlez aux données pour une source de données ou un objet Parlez aux données sur un tableau de bord.
2. (Facultatif) Sous Visualisations recommandées, cliquez sur une entrée pour afficher rapidement les visualisations que l’auteur de l’objectif a créées pour votre entreprise.
    
    Si les recommandations ne répondent pas à vos besoins actuels en matière d’analyse de données, [créez une requête](#Build) pour formuler votre propre question.
3. Dans le volet Données à gauche, survolez rapidement chaque champ pour en savoir plus sur les données qu’il contient.
    
    ![Visualisation avec mise en surbrillance de la chaîne Pays dans le volet latéral et affichage des détails des pays, y compris le nombre de valeurs de pays uniques et une liste de noms de pays.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/ask_data_tooltip.png)
    
    Dans un objet de tableau de bord plus étroit, le volet Données peut être masqué, mais vous pouvez voir les mêmes informations en cliquant sur le menu déroulant Champs.
    
    ![Un tableau de bord avec le menu Champs en surbrillance.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/ask_data_dashboard_fields.png)

### Créer des requêtes en saisissant du texte

1. Saisissez du texte dans la zone intitulée Rechercher des champs ou des valeurs pour créer une visualisation.
    
    ![Champ de recherche pour ajouter des champs ou des valeurs à une visualisation.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/ask_data_ask_textbox.png)
2. Au fur et à mesure de votre saisie, Parlez aux données recherche les champs de données, les fonctions et les valeurs de chaîne et affiche les résultats dans une liste déroulante. Cliquez sur les éléments de la liste pour les ajouter à votre entrée actuelle, affichée au-dessus de la zone de recherche. Pour créer automatiquement une visualisation à l’aide de l’entrée actuelle, appuyez sur Entrée à tout moment.
    
    ![L’interface utilisateur de Parlez aux données pour la recherche, avec affichage de la liste déroulante de remplissage automatique](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/ask_data_entity_search.png)
    
    Modification d’une requête en recherchant des champs et des fonctions analytiques
    
    A. Entrée actuelle B. Filtres actuels C. Zone de recherche D. Champs renvoyés E. Fonctions analytiques renvoyées F. Valeurs de champ renvoyées

### Créer des requêtes en ajoutant des phrases suggérées

Tableau suggérera des phrases basées sur les requêtes les plus courantes posées dans votre loupes et par d’autres personnes de votre organisation. Lorsque vous ouvrez votre loupe, vous voyez des suggestions qui vous aideront à obtenir des réponses rapides aux questions courantes.

Vous pouvez ajouter ces suggestions à votre requête en cliquant dessus. Au fur et à mesure que vous ajoutez des phrases à votre requête, les suggestions sont mises à jour dynamiquement avec des phrases plus pertinentes. La vue se construit automatiquement avec chaque sélection.  
  
![Créer une visualisation à l’aide de Parlez aux données](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/askdata_2.gif)  

### Créer des requêtes en ajoutant des champs et des filtres

1. Cliquez sur Ajouter un champ ou Ajouter un filtre.
    
    ![Le générateur de phrases Parlez aux données avec mise en surbrillance des options Ajouter un champ et Ajouter un filtre.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/ask_data_click_phrasebuilder.png)
2. Cliquez sur le champ souhaité. (Pour affiner une longue liste, tapez d’abord dans la zone Champs de recherche.)
    
    ![Le générateur de phrases Parlez aux données avec la mesure Sales sélectionnée pour la visualisation.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/ask_data_click_phrasebuilder_2.png)
3. Définissez les sous-options, telles que le type d’agrégation pour un champ numérique ou le regroupement pour les champs de chaîne et de date.
4. Pour ajouter d’autres champs ou filtres, cliquez sur le signe plus.
    
    ![Le générateur de phrases Parlez aux données avec l’icône Plus en surbrillance.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/ask_data_click_phrasebuilder_3.png)

### Voir comment les éléments de votre requête sont appliqués

Pour voir comment les éléments de votre requête sont appliqués, survolez-les dans la zone de texte ou l’interprétation au-dessus. Les mots qui ne sont pas utilisés s’affichent en grisé, ce qui vous aide à reformuler votre requête d’une manière plus claire pour Parlez aux données.

![Mappage Parlez aux données.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/ask_data_mapping.gif)

## Reformuler votre question

Vous pouvez reformuler les questions en cliquant sur des options, des champs de données et des filtres dans l’interface utilisateur.

### Modifier le type de visualisation

Si la visualisation par défaut ne révèle pas complètement vos données, cliquez sur le menu en haut à droite, et choisissez parmi ces types de visualisation pris en charge :

- Graphique à barres
- Barre de Gantt
- Carte de chaleur
- Histogramme
- Graphique en courbes
- Carte
- Graphique à secteurs
- Nuage de points
- Graphique à barres empilées
- Tableau de texte
- Arborescence

![Une visualisation d’une carte des États-Unis affiche le profit moyen par ville et un menu déroulant est mis en surbrillance pour afficher les options suivantes permettant de modifier le type de visualisation : carte, graphique à barres, tableau de texte, graphique à barres empilées, carte de densité et arborescence.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/ask_data_viz_change.png)

**Remarque :** pour créer automatiquement certains types de visualisation, Parlez aux données ajoute parfois des champs tels que « Number of Records » (Nombre d’enregistrements) à vos entrées.

### Modifier les champs, les filtres et les données affichées

La fonctionnalité « Parlez aux données » vous propose plusieurs manières d’ajuster l’affichage des valeurs de champ.

- Pour changer les champs utilisés pour les axes vertical et horizontal, cliquez sur le bouton Permuter les axes ![Bouton Échanger les axes.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/environ_swap.png) à gauche du menu de sélection de la visualisation :
    
    ![L’icône Échanger les axes.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/ask_data_swap_axes_context.png)
- Pour modifier un champ, cliquez d’abord dessus dans votre entrée de requête, puis cliquez sur le nom du champ ci-dessous. (Pour modifier les champs utilisés dans les calculs de différence, voir [Comparer les différences dans le temps](#Compare).)
    
    ![La mesure des émissions de CO2 est mise en surbrillance.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/ask_data_change_field.png)
- Pour modifier un champ ou son type d’agrégation ou de regroupement (par exemple, de somme à moyenne), cliquez sur le nom du champ dans la zone de texte, puis choisissez une autre agrégation ou un regroupement différent.
    
    ![Options de sélection de la méthode d’agrégation affichées pour la somme, la moyenne ou la médiane, avec la moyenne sélectionnée.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/ask_data_aggtype_short.png)
- Pour les filtres de catégorie, cliquez sur des valeurs (comme « exclure les États-Unis » dans l’exemple ci-dessous) pour modifier des valeurs spécifiques ou saisir des paramètres génériques.
    
    ![Ajustement du filtre Parlez aux données affiché avec une valeur de pays exclue.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/ask_data_adjust_filter.png)
- Pour ajuster une plage numérique, cliquez sur des mots tels que « high » (élevé) ou « cheap » (bon marché).
    
    ![Ajustement du filtre Parlez aux données affiché avec les options d’ajustement de la plage de profit.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/ask_data_adjust_range.png)
- Pour supprimer un champ ou un filtre, survolez-le et cliquez sur X.

### Ajuster les filtres de dates

Pour ajuster un filtre de dates, cliquez sur des mots tels que « last » (dernier) et « previous » (précédent). Cliquez ensuite l’une des options suivantes :

- Dates spécifiques pour entrer une période ou une valeur de date spécifique
- Dates relatives pour afficher une plage de dates par rapport au jour actuel
- Plage de dates pour entrer des points de départ et de fin spécifiques

Dates spécifiques fournit quelques options uniques dans le menu Détails de date :

- Les options Période affichent une plage de dates continue unique
- Les options de Valeur de date affichent des plages qui peuvent se répéter en plusieurs périodes. Par exemple, pour afficher les performances des vente combinées pour le premier trimestre sur plusieurs années, sous Valeur de date, choisissez Trimestres.

![Une boîte de dialogue de filtre de date pour des dates spécifiques. ](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/ask_data_specific_date.png)

## Comparer les différences dans le temps

Parlez aux données vous permet de comparer des périodes temporelles avec des expressions telles que « d’une année sur l’autre » ou « d’un trimestre sur l’autre ». Les résultats apparaissent sous forme de calculs de table Différence ou Différence de pourcentage dans les classeurs que vous sauvegardez à partir de « Parlez aux données ».

![Graphique en courbes montrant la différence d’une année sur l’autre dans la somme des ventes à la date de la commande, avec mise en surbrillance de la différence d’une année sur l’autre.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/ask_data_yoy.png)

Dans la zone de texte, cliquez sur un calcul de différence pour choisir d’autres champs, méthodes d’agrégation et périodes temporelles.

![Une boîte de dialogue affiche des options permettant de calculer la différence entre les ventes moyennes et la date de commande ou la date d’expédition.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/ask_data_yoy_revise.png)

## Appliquer des calculs simples

La fonctionnalité « Parlez aux données » prend en charge des calculs simples entre deux mesures, que vous pouvez appliquer à l’aide de ces symboles :

+ additionne les mesures

\- produit la différence entre elles

\* multiplie

/ divise

Dans les classeurs que vous sauvegardez depuis la fonctionnalité « Parlez aux données », ces calculs ne deviennent pas des champs calculés mais des calculs ad hoc sur les étagères Colonnes, Lignes ou Repères. Pour plus d’informations, consultez [Calculs ad hoc](https://help.tableau.com/current/pro/desktop/fr-fr/calculations_calculatedfields_adhoc.htm).

![Une visualisation avec mise en surbrillance de l’option de calcul Parlez aux données montrant une équation où la somme des profits est divisée par la somme des ventes.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/ask_data_calculations.png)

## Ajouter des feuilles avec d’autres visualisations

Pour créer rapidement plusieurs visualisations différentes à partir d’une loupe, ajoutez des feuilles dans Parlez aux données.

Au bas de la page Web, effectuez l’une des opérations suivantes :

- Cliquez sur l’icône Ajouter une feuille à droite des feuilles nommées.
    
    ![Onglets de feuille intitulés Feuille 1 et Feuille 2, avec un bouton pour ajouter une nouvelle feuille.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/ask_data_sheets.png)
- Cliquez avec le bouton droit de la souris sur un nom de feuille et choisissez Dupliquer ou Supprimer.
    
    (Pour renommer les feuilles depuis la fonctionnalité « Parlez aux données », vous devez les enregistrer dans un nouveau classeur.)

## Partager les visualisations Parlez aux données par e-mail, Slack ou un lien

Vous pouvez rapidement partager des visualisations Parlez aux données avec toute personne ayant accès à une loupe.

1. Dans le coin supérieur droit du navigateur, cliquez sur l’icône Partager.
    
    ![Icône Partager](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/ask_data_link.png)
2. Effectuez l’une des actions suivantes :

- Pour partager la visualisation via e-mail ou Slack, saisissez des noms d’utilisateur spécifiques dans la zone de texte. (L’intégration des e-mails et de Slack doit être préalablement configurée par votre administrateur Tableau.)
- Pour copier une URL que vous pouvez coller dans des e-mails personnalisés et d’autres messages, cliquez sur Copier le lien.

**Astuce :** pour trouver vos notifications Slack, consultez [Recevoir des notifications, effectuer des recherches et partager à l’aide de l’application Tableau pour Slack](https://help.tableau.com/current/pro/desktop/fr-fr/slack_tableau.htm).

## Envoyer des commentaires au propriétaire d’une loupe

Si vous avez des questions sur la structure d’une loupe ou sur la meilleure façon de l’utiliser avec Parlez aux données, vous pouvez envoyer des commentaires directement à l’auteur. (Cette option est activée par défaut mais les auteurs de loupes peuvent la désactiver.)

1. À gauche de la zone de requête de Parlez aux données, cliquez sur l’icône Conseils d’utilisation de Parlez aux données.
    
    ![Survol de l’icône d’information affichant l’infobulle Parlez aux données.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/ask_data_tips_button.png)
2. Au bas de la boîte de dialogue Conseils, cliquez sur Contacter l’auteur de la loupe.

## Conseils pour des requêtes réussies

Lorsque vous structurez des questions pour Parlez aux données, appliquez ces conseils pour obtenir de meilleurs résultats.

- **Utiliser des mots clés :** par exemple, au lieu de « Je veux voir tous les pays où se trouvent ces aéroports », essayez « par aéroport et pays ».
- **Utilisez l’intitulé exact pour les noms de champ et les valeurs :** par exemple, si votre loupe inclut les champs Code aéroport, Nom aéroport, Région aéroport, spécifiez-les par leur nom.
- **Consulter une liste classée :** Parlez aux données associe les termes tels que « le meilleur » et « le pire » à « 1 Premiers » et « 1 Derniers », respectivement. Si vous souhaitez afficher des classements plus étendus, utilisez « élevé » ou « bas » par exemple. Par exemple, « maisons avec prix de vente bas ».
- **Interroger les calculs de table** : dans les expressions de requête pour les champs de calcul de table, notez que vous ne pouvez pas filtrer, limiter ou inclure une « différence d’une année sur l’autre ».
- **Mettre entre guillemets les valeurs inhabituellement longues :** si vous souhaitez analyser des valeurs de champ longues incluant des retours à la ligne, des tabulations ou contenant plus de dix mots, mettez-les entre guillemets. Pour améliorer les performances, Parlez aux données n’indexe pas les champs de cette longueur, ou quoi que ce soit au-delà des 200 000 premières valeurs de champ uniques.

## Autres articles de cette section