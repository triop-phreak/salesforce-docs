---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2520a7461c86db0900939ff97848d60e545f84aa26287de18a52f1caf86ee51c
title: "Configurer les paramètres des Récits analytiques dans Tableau : Pilotes"
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/data_stories_drivers.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/data_stories_drivers.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8147d013a304598c25964768b9ee4e95f37a4c28896892248793ce50c413b628
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Configurer les paramètres des Récits analytiques dans Tableau : Pilotes

**Changements importants pour les Récits analytiques Tableau**

La fonction Récits analytiques de Tableau sera supprimée de Tableau Desktop, Tableau Cloud et Tableau Server en janvier 2025 (version 2025.1). Grâce aux progrès des technologies du langage naturel, nous développons une interface améliorée qui permettra de poser plus facilement des questions sur vos données et de rester au courant des changements. Pour plus d’informations, consultez [Comment Tableau Pulse optimisé par Tableau AI réinvente l’expérience des données.](https://www.tableau.com/fr-fr/blog/tableau-pulse-and-tableau-ai)

Imaginons par exemple que vos ventes d’un mois à l’autre aient augmenté de manière importante. Qu’est-ce qui a généré cette augmentation des ventes ? Et qu’est-ce qui aurait pu réduire (compenser) cette augmentation des ventes ? La configuration des contributeurs dans vos récits analytiques peut répondre à ces questions.

Dans les récits analytiques, les contributeurs participent à une valeur totale. Les compensateurs viennent réduire une valeur totale. Vous trouverez des informations exploitables sur les contributeurs et compensateurs dans les histoires discrètes et continues. Ces informations permettent de comprendre facilement ce qui se passe dans les données et pourquoi.

## Définir les contributeurs de dimension

1. [Ajouter une histoire basée sur des données Tableau à un tableau de bord](https://help.tableau.com/current/public/desktop/fr-fr/data_stories_create.htm).
2. Depuis votre tableau de bord, cliquez sur l’icône Paramètres dans le coin supérieur gauche de votre objet Histoire basée sur des données.
3. Dans la boîte de dialogue Histoire basée sur des données, cliquez sur l’onglet Contributeurs.
4. Dans la section Contributeurs de dimension, sélectionnez le type de contributeur qui a le plus d’impact sur votre analyse :  
    Pour Total, définissez le nombre maximal de contributeurs et de compensateurs.  
    Pour % individuel, définissez des seuils d’écriture sur les contributeurs et compensateurs individuels  
    Pour % cumulé, définissez des seuils d’écriture sur les contributeurs et compensateurs en fonction de leur valeur collective.
5. Cliquez sur Enregistrer.

## Comprendre les types de contributeurs de dimension

- Total spécifie le nombre d’entités (contributeurs et compensateurs) appelées dans votre histoire. Par exemple, utilisez Total pour voir les trois principaux contributeurs et compensateurs dans vos données.
- % individuel définit un seuil et les valeurs supérieures à ce seuil sont incluses dans votre histoire. Par exemple, utilisez % individuel pour spécifier que vous souhaitez écrire uniquement sur les entités qui représentent plus de 5 % de la valeur totale.
- % cumulé définit un seuil de pourcentage de la valeur totale que les entités incluses représentent collectivement. Par exemple, utilisez % cumulé pour spécifier que vous souhaitez écrire sur les entités qui ont contribué à au moins 90 % de cette valeur totale. Dans cet exemple, les entités sont décrites par ordre de grandeur jusqu’à ce que la valeur cumulée de ces entités représente 90 % de la valeur totale.

## Utiliser des contributeurs secondaires

Pour utiliser des contributeurs secondaires, vous devez avoir une deuxième dimension qui n’est pas le temps. Lorsque vous utilisez des contributeurs secondaires, chaque pilote dont il est question contient également des détails sur les pilotes de son contributeur secondaire. Par exemple, si vous analysez les ventes des magasins, un contributeur secondaire serait une classe au sein d’un département. Les contributeurs secondaires permettent une analyse plus approfondie. Mais les contributeurs secondaires peuvent également contenir de nombreuses informations à intégrer dans une seule phrase de votre histoire.

## Définir les contributeurs de métrique

Pour les mesures composées d’autres mesures de sous-catégorie, l’analyse des contributeurs peut expliquer l’impact que chaque mesure a eu sur la valeur de niveau supérieur. Par exemple, les coûts des matériaux et les coûts d’exploitation contribuent au coût total.

Pour utiliser des contributeurs de métrique, vous devez disposer de plusieurs mesures pour l’analyse des métriques. Ensuite, vous pouvez spécifier les relations entre chaque mesure.

1. [Ajouter une histoire basée sur des données Tableau à un tableau de bord](https://help.tableau.com/current/public/desktop/fr-fr/data_stories_create.htm).
2. Depuis votre tableau de bord, cliquez sur l’icône Paramètres dans le coin supérieur gauche de votre objet Histoire basée sur des données.
3. Dans la boîte de dialogue Histoire basée sur des données, cliquez sur l’onglet Contributeurs.
4. Dans la section Contributeurs de métrique, choisissez d’abord la mesure qui est une sous-catégorie d’une autre mesure.
5. Ensuite, choisissez la mesure qui est la catégorie principale.
6. Cliquez sur Enregistrer.

> [!TIP]
> 
> **Conseil :** le paramètre de verbosité s’applique également aux contributeurs. En modifiant le paramètre de verbosité de votre histoire, vous pouvez ajuster la façon dont les informations sont écrites. Si vous utilisez une verbosité élevée, vous verrez plus d’informations entre parenthèses. Si vous utilisez une faible verbosité, vous obtiendrez un aperçu plus concis de vos contributeurs. Pour plus d’informations, consultez [Configurer les paramètres des Récits analytiques Tableau : Narration](https://help.tableau.com/current/public/desktop/fr-fr/data_stories_narrative.htm).

![Animation du clic sur l’icône Paramètres dans un objet Histoire basée sur des données, de la définition des contributeurs de dimension, de la définition des contributeurs de métrique et de l’enregistrement.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/data_stories_drivers.gif)