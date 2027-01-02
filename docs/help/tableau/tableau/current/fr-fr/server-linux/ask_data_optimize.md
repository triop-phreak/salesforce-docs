---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8259fdff2850d2d15b1f49ecc5b8587fe9b1b88b50e6ea874efb402b5d7a06cf
title: Optimiser les données pour la fonctionnalité « Parlez aux données » (Ask Data)
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/ask_data_optimize.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/ask_data_optimize.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a46d03565df06e36a828c6c40f9daaeaaacfff46e6678ea7b6530bfe5166128e
description: Changements importants à venir pour les fonctionnalités Parlez aux données et Métriques
products:
  - Tableau Server
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Optimiser les données pour la fonctionnalité « Parlez aux données » (Ask Data)

**Changements importants à venir pour les fonctionnalités Parlez aux données et Métriques**

Les fonctionnalités Parlez aux données et Métriques de Tableau seront supprimées de Tableau Cloud en février 2024 et de Tableau Server version 2024.2. Grâce aux progrès des technologies du langage naturel, nous développons une interface améliorée qui permettra de poser plus facilement des questions sur vos données et de rester au courant des changements. Pour plus d’informations, voir [Comment Tableau AI et Tableau Pulse réinventent l’expérience des données.](https://www.tableau.com/fr-fr/blog/tableau-pulse-and-tableau-gpt)

Si vous gérez ou publiez des sources de données, voici quelques conseils pour aider les utilisateurs de la fonctionnalité « Parlez aux données » (Ask Data) à obtenir de meilleurs résultats. En consacrant un peu plus de temps à ce processus, vous ouvrirez l’analyse de données à un éventail plus large d’utilisateurs dans votre entreprise, en les aidant à répondre à des questions de manière indépendante et à aboutir à des découvertes plus approfondies.

## Optimiser les données dans Parlez aux données

Dans le volet Données à gauche de l’interface de Parlez aux données, les propriétaires de sources de données peuvent ajouter des synonymes pour des champs et exclure les valeurs non pertinentes.

### Modification des paramètres au niveau de la source de données ou de la loupe

Lorsque vous modifiez des paramètres dans le volet Données pour Parlez aux données, vérifiez bien si vous êtes au niveau de la source de données ou de la loupe. (Pour plus d’informations, consultez [Créer des loupes qui adaptent Parlez aux données à des publics spécifiques](https://help.tableau.com/current/pro/desktop/fr-fr/ask_data_lenses.htm).)

- Au niveau de la source de données, vous voyez l’icône de source de données cylindrique en haut à gauche. Ici, les modifications que vous apportez au volet Données s’appliquent par défaut à toutes les loupes créées par la suite.
    
    **Remarque :** pour les extraits, deux cylindres apparaîtront.
    
    ![Tableau de bord Hypermarché avec l’icône de la source de données en surbrillance.](/tableau/current/fr-fr/server-linux/fr-fr/Img/ask_data_edit_data_source.png)
- Pour une loupe individuelle, vous voyez l’icône de guillemet en haut à gauche. Ici, les modifications que vous apportez au volet Données s’appliquent uniquement à cette loupe.
    
    ![Tableau de bord Hypermarché avec l’icône de la loupe de données en surbrillance.](/tableau/current/fr-fr/server-linux/fr-fr/Img/ask_data_edit_data_lens.png)

### Ajouter des synonymes pour les noms et les valeurs de champ

Les personnes n’utilisent pas nécessairement la même terminologie que votre source de données. Les propriétaires de sources de données et les administrateurs de Tableau peuvent donc [ajouter des synonymes pour des champs et valeurs de données spécifiques](https://help.tableau.com/current/pro/desktop/fr-fr/ask_data_synonyms.htm). Les synonymes que vous entrez sont disponibles dans toute l’entreprise, ce qui facilite et accélère l’analyse de données pour tout le monde.

### Exclure des valeurs de champs spécifiques des interprétations de requêtes

Pour améliorer la facilité d’utilisation des résultats de recherche dans Parlez aux données, vous pouvez exclure des valeurs de champs spécifiques de l’indexation. Bien que Parlez aux données n’ajoute pas de valeurs non indexées aux résultats de la recherche, les valeurs continuent d’apparaître dans les résultats de visualisation lorsqu’elles sont pertinentes. Par exemple, si vous n’indexez pas les valeurs d’un champ « Produit » parce qu’elles ajoutent des détails inutiles aux résultats de la recherche. Parlez aux données peut toujours afficher des valeurs telles que « iPhone 12 » dans les visualisations de données qui en résultent. Et les utilisateurs peuvent ajouter manuellement des valeurs non indexées aux requêtes en les entourant de guillemets (par exemple, « Ventes de produits contenant "iPhone 12" »).

**Remarque :** ce paramètre au niveau du champ est ignoré si [le paramètre d’indexation de valeur de la source de données](https://help.tableau.com/current/pro/desktop/fr-fr/ask_data_enable.htm#Indexing) est défini sur Désactivé. Les noms de champ et les synonymes connexes sont toujours indexés.

1. Accédez à l’onglet Parlez aux données pour une source de données ou une loupe individuelle.
2. Survolez un champ de source de données sur la gauche et cliquez sur l’icône Modifier les détails du champ (le crayon).
    
    ![Une liste de champs avec l’icône de modification à côté d’une valeur.](/tableau/current/fr-fr/server-linux/fr-fr/Img/ask_data_synonyms.png)
3. Désélectionnez Indexer les valeurs de champs.

Cliquez sur la zone de texte qui s’affiche pour réindexer la source de données maintenant, ou laissez-la être réindexée en fonction de son calendrier d’indexation habituel.

## Optimiser les sources de données

Pour créer la meilleure expérience pour les utilisateurs de Parlez aux données, optimisez la source de données d’origine.

**Remarque :** Parlez aux données ne prend pas en charge les sources de données multidimensionnelles de type cube ni les sources de données non relationnelles telles que Google Analytics, ni les sources de données avec une connexion virtuelle.

### Optimiser l’indexation pour Parlez aux données

Les propriétaire de sources de données peuvent modifier la fréquence d’indexation des valeurs de champ pour Parlez aux données afin d’optimiser les performances du système.

1. En haut du volet Source de données, cliquez sur l’icône Détails :
    
    ![Le nom de la source de données Indicateurs Mondiaux s’affiche avec l’icône d’information en surbrillance.](/tableau/current/fr-fr/server-linux/fr-fr/Img/ask_data_datasource_details.png)
2. Dans la section Parlez aux données, cliquez sur Modifier.
3. Choisissez une option d’indexation pour les valeurs de champ :
    
    - L’option Automatique recherche les modifications toutes les 24 heures et analyse la source de données si elle est active, est associée à un extrait actualisé ou a été republiée. Choisissez cette option pour une source de données fréquemment utilisée avec la fonctionnalité Parlez aux données. Elle sera ainsi prête avant que les utilisateurs ne l’interrogent.
    - Manuel analyse la source de données uniquement lorsque les créateurs de Tableau déclenchent manuellement l’indexation sur le volet Source de données. Choisissez cette option si la source de données change fréquemment mais que les utilisateurs ne l’interrogent que de manière occasionnelle avec la fonctionnalité Parlez aux données.
        
        Pour déclencher l’indexation manuelle, accédez au volet Source de données., cliquez sur le « i » dans un cercle sur le volet Données à gauche, puis cliquez sur Réindexer la source de données.
        
        ![La section Données indexées affiche la date et l’heure de la dernière indexation des données et fournit un bouton pour réindexer la source de données.](/tableau/current/fr-fr/server-linux/fr-fr/Img/ask_data_reindex.png)
    - L’option Désactivé analyse uniquement les noms de champs et non les valeurs.
4. Cliquez sur Enregistrer.

### Utiliser des extraits de données pour des performances plus rapides

Pour améliorer les performances et la prise en charge d’ensembles de données volumineux, utilisez la fonctionnalité « Parlez aux données » avec des extraits publiés plutôt que des sources de données en direct. Pour plus d’informations, consultez [Créer un extrait](https://help.tableau.com/current/pro/desktop/fr-fr/extracting_data.htm).

### S’assurer que les utilisateurs peuvent accéder à la source de données

Pour utiliser la fonctionnalité « Parlez aux données », les utilisateurs doivent être autorisés à se connecter à la source de données individuelle. Si une source de données possède des autorisations au niveau des lignes, ces autorisations s’appliquent également à la fonctionnalité « Parlez aux données » (Ask Data), qui ne reconnaîtra pas les valeurs sécurisées ou ne proposera pas des recommandations statistiques associées.

### Gardez à l’esprit les fonctionnalités de source de données non prises en charge

La fonctionnalité « Parlez aux données » prend en charge toutes les fonctionnalités de source de données Tableau à l’exception des éléments suivants. Si votre source de données contient ces éléments, les utilisateurs de Parlez aux données ne seront pas être en mesure d’interroger les champs associés.

- Ensembles
- Champs combinés
- Paramètres

### Anticiper les questions des utilisateurs

Anticipez le type de questions que vos utilisateurs poseront, puis optimisez votre source de données pour ces questions à l’aide des techniques suivantes :

- Nettoyer et organiser des données [dans Tableau Prep](https://help.tableau.com/current/prep/fr-fr/prep_clean.htm) ou outil similaire.
- [Lier des données](https://help.tableau.com/current/pro/desktop/fr-fr/joining_tables.htm) pour inclure tous les champs à propos desquels les utilisateurs pourront avoir des questions en une seule table, afin d’améliorer les performances.
- Ajouter des [champs calculés](https://help.tableau.com/current/pro/desktop/fr-fr/calculations_calculatedfields.htm) qui répondent à des questions courantes d’utilisateurs.
- Créer des [compartiments de taille appropriée](https://help.tableau.com/current/pro/desktop/fr-fr/calculations_bins.htm) pour les variables quantitatives que les utilisateurs souhaiteront probablement voir sous forme d’histogramme ou autre forme compartimentée.

### Simplifier les données

Pour faciliter la compréhension des données à la fois pour les utilisateurs et la fonctionnalité « Parlez aux données » (Ask Data), simplifiez la source de données autant que possible pendant le processus de préparation des données.

1. Supprimez tous les champs inutiles pour améliorer les performances.
2. Donnez à chaque champ un nom unique et descriptif.
    - Par exemple, si cinq noms de champs commencent par « Ventes ... », il est conseillé de les différencier afin que « Parlez aux données » (Ask Data) puisse correctement interpréter le terme « ventes ».
    - De même, choisissez un autre nom plus descriptif pour « Nombre d’enregistrements ». Par exemple, utilisez « Nombre de tremblements de terre » dans une source de données où chaque enregistrement est un tremblement de terre.
    - Évitez les noms de champ qui sont des nombres, des dates ou des valeurs booléennes (« true » ou « false »).
    - Évitez les noms qui ressemblent à des expressions analytiques, par exemple « Ventes en 2015 » ou « Moyenne de produits vendus ».
3. Créez des [alias signifiants pour les valeurs de champ](https://help.tableau.com/current/pro/desktop/fr-fr/datafields_fieldproperties_aliases_ex1editing.htm), qui reflètent les termes que les personnes utiliseraient dans une conversation.

### Définir des paramètres par défaut appropriés pour les champs

Pour aider « Parlez aux données » (Ask Data) à analyser correctement les données, assurez-vous que les paramètres de champ par défaut reflètent le contenu de chaque champ.

- [Définissez les types de données](https://help.tableau.com/current/pro/desktop/fr-fr/datafields_typesandroles_datatypes.htm) pour le texte, l’heure, la géographie et autres valeurs.
- [Attribuez le type de données approprié](https://help.tableau.com/current/pro/desktop/fr-fr/datafields_typesandroles.htm) : dimension ou mesure, continu ou discret.
- Pour chaque mesure, [affectez les paramètres par défaut appropriés](https://help.tableau.com/current/pro/desktop/fr-fr/datafields_fieldproperties.htm) dans Tableau Desktop, comme la couleur, l’ordre de tri, le format de nombre (pourcentage, devise, etc.) et la fonction d’agrégation. Par exemple, SUM peut convenir pour « Ventes », mais AVERAGE peut être une valeur par défaut plus pertinente pour « Score de test ».
    
    **Conseil :** il est particulièrement utile de définir un commentaire par défaut pour chaque champ, car ces commentaires apparaissent sous la forme de descriptions informatives lorsque les utilisateurs survolent des champs dans « Parlez aux données » (Ask Data).

### Créer des hiérarchies pour les champs géographiques et catégoriels

Pour les données temporelles, « Parlez aux données » crée automatiquement des hiérarchies pour que les utilisateurs puissent rapidement descendre et monter dans la hiérarchie des visualisations (par exemple de jour à semaine à mois). Toutefois, pour les données géographiques et catégorielles, nous vous recommandons de [créer des hiérarchies personnalisées](https://help.tableau.com/current/pro/desktop/fr-fr/qs_hierarchies.htm) afin que « Parlez aux données » (Ask Data) produise des visualisations reflétant les relations entre les champs. Sachez que « Parlez aux données » (Ask Data) n’affichera pas les hiérarchies dans le volet Données.

« Parlez aux données » (Ask Data) n’indexe pas les noms des hiérarchies, mais uniquement les noms des champs dans les hiérarchies. Par exemple, si une hiérarchie géographique nommée « Emplacement » contient les champs « Pays » et « Ville », les utilisateurs doivent entrer « Pays » et « Ville » dans leurs questions à « Parlez aux données » (Ask Data).