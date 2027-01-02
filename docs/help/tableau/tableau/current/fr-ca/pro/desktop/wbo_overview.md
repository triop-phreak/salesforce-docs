---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: aa3828710f397bab8eb01674f5a886cfa173892a520c8acf69a7595786b3a1b2
title: Optimiseur de classeur
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/wbo_overview.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/wbo_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3065712aeda93f7bf17d6d039663e041505fb6a307a6b7d32dc576803a3b3e2e
description: Use the Workbook Optimizer to check workbook performance best practices.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Optimiseur de classeur

L’optimiseur de classeur est un outil qui identifie si un classeur suit certaines bonnes pratiques en matière de performances. Ces directives se limitent à ce qui peut être analysé à partir des métadonnées du classeur et évalué par un algorithme de moteur de règles. Toutes ses recommandations ne seront pas applicables ou appropriées pour chaque classeur. De nombreux aspects des performances ne sont pas capturés par l’optimiseur, dont certains peuvent offrir des gains faciles. Pour plus d’informations, reportez-vous à [Rationaliser votre classeur](https://help.tableau.com/current/pro/desktop/fr-ca/wbo_streamline.htm) et au document technique [Concevoir des classeurs de production efficaces](https://www.tableau.com/fr-ca/learn/whitepapers/designing-efficient-workbooks).

## Exécuter l’optimiseur de classeur

### Dans Tableau Desktop

L’optimiseur de classeur est disponible dans le menu Serveur ou la boîte de dialogue de publication.

1. Dans le menu Serveur, cliquez sur Exécuter l’optimiseur.
2. Le classeur est automatiquement évalué par rapport aux directives et les résultats s’affichent dans l’une des trois catégories suivantes : Prendre des mesures, Révision nécessaire ou Réussie (ou Réussie et ignorée).

- Vous voyez peut-être moins de trois catégories. Si aucune directive n’entre dans une catégorie, elle ne s’affiche pas.
- Développez chaque catégorie pour voir les directives. Vous pouvez également développer chaque directive pour plus d’informations sur les raisons pour lesquelles il s’agit d’une recommandation. Certaines contiennent des informations supplémentaires spécifiques à votre classeur.
- Vous pouvez choisir de répondre à l’une ou l’autre des directives. L’exécution de l’optimiseur étant une étape volontaire du processus de publication, elle ne vous empêche pas de publier.

4. Pour fermer la boîte de dialogue et revenir au classeur, cliquez sur Fermer.
5. Pour fermer la boîte de dialogue et revenir à (ou ouvrir) la boîte de dialogue de publication, cliquez sur Publier.

### Dans la création Web

L’optimiseur de classeur est disponible dans le menu de publication et la boîte de dialogue de publication dans la création Web.

## Catégories d’optimiseurs

L’optimiseur divise ses directives en trois catégories : Prendre des mesures, Révision nécessaire ou Réussi.

**Prendre des mesures** indique que la mise à jour du classeur pour suivre ces meilleures pratiques a un impact minimal sur la fonctionnalité du classeur. Il n’y a probablement aucune raison d’éviter de faire ces changements.

**Révision nécessaire** indique que le respect de ces meilleures pratiques peut impliquer de modifier le classeur de manière plus complexe, comme la restructuration d’une source de données ou la simplification d’un tableau de bord.

- Pour ces lignes directrices, utilisez votre meilleur jugement pour déterminer ce qu’il est possible ou pratique d’aborder.
- Certaines recommandations peuvent nécessiter beaucoup d’efforts pour un gain de performances minimal et n’en valent pas la peine.
- Il peut être utile d’utiliser l’Enregistreur de performances pour obtenir une référence de performance.
- Certains peuvent être des choix délibérés que vous avez faits.

En tant qu’auteur, vous êtes l’autorité finale sur ce qui rendra un classeur aussi efficace que possible. _N’oubliez pas que certaines pratiques exemplaires doivent être rompues afin de diffuser efficacement du contenu._ Comparez toujours l’objectif du classeur aux modifications apportées pour améliorer les performances.

**Réussi** indique que les directives sont respectées et que le manuel suit déjà les pratiques exemplaires dans ce domaine. Mais n’oubliez pas que de nombreux aspects des performances ne sont pas capturés par l’optimiseur. Cette catégorie est renommée **Réussie et ignorée** si des directives sont ignorées pour le classeur.

## Ignorer une directive

Les directives ne sont pas toujours applicables à votre situation. Vous publiez peut-être un modèle de classeur pour que d’autres puissent l’utiliser et vous avez besoin de conserver les champs et les sources de données inutilisés. Vous ne souhaitez pas que l’optimiseur continue à vous informer de ces directives.

Il est possible d’ignorer une directive pour un classeur.

1. À partir d’une directive spécifique, cliquez sur le bouton Ignorer.
    - La directive est mise en sourdine et passe dans la section **Réussie et ignorée**. Même si vous exécutez l’optimiseur à nouveau, cette directive n’apparaîtra pas dans la section Prendre des mesures ni dans Révision nécessaire.

1. Pour reprendre l’évaluation de la directive, recherchez sa ligne dans la section Réussie et ignorée et cliquez à nouveau sur le bouton Ignorer.
    - L’optimiseur s’exécute à nouveau et la directive est évaluée. Elle continue d’être vérifiée à chaque exécution de l’optimiseur.

## Correction automatique d’une directive

Certaines suggestions de l’optimiseur de classeur peuvent être implémentées sans intervention de l’utilisateur. Pour ces directives, un bouton permet de corriger automatiquement la règle. Si le bouton n’apparaît pas, vous devez résoudre le problème manuellement.

À partir d’une directive spécifique, cliquez sur le bouton Correction automatique.

- L’action recommandée (telle que la fermeture d’une source de données inutilisée) est effectuée en coulisses et la directive passe dans la section Réussie.
- Si la correction automatique échoue pour une raison quelconque, vous serez averti et invité à résoudre le problème manuellement.
- Si le bouton n’est pas disponible, cette directive ne peut pas être corrigée automatiquement et doit être traitée manuellement.

## Les lignes directrices

Chaque ligne directrice contient une déclaration « à prendre en considération » qui suggère une manière potentielle de traiter l’impact sur les performances. Celles-ci sont nécessairement générales et peuvent ne pas s’appliquer à toutes les situations. Ces suggestions ne sont qu’un point de départ; cadrez toujours vos décisions dans le contexte de votre environnement et des objectifs de votre classeur.

**Remarque :** Toutes les suggestions ne peuvent pas être exécutées dans le navigateur et peuvent nécessiter une [modification dans Tableau Desktop](https://www.tableau.com/fr-ca/2021-2-features#item-81389) à la place.

* * *

Accédez à une directive par lettre : [A](#C) . [B](#C) . [C](#C) . [D](#D) . [E](#F) . [F](#F) . [G](#L) . [H](#L) . [I](#L) . [J](#L) . [K](#L) . [L](#L) . [M](#M) . [N](#N) . [O](#U) . [P](#U) . [Q](#U) . [R](#U) . [S](#U) . [T](#U) . [U](#U) . [V](#U) . [W](#U) . [X](#U) . [Y](#U) . [Z](#U)

* * *

### Longueur de calcul

#### À partir de l’optimiseur de classeur

_Exemple de message de sortie :_ Le calcul **Mon calcul** comporte 600 caractères  

Le calcul des résultats de calculs complexes peut avoir un impact sur les performances.

Envisagez de séparer le calcul et de déplacer tout ce qui est possible vers la base de données, ou d’utiliser Tableau Prep pour créer les calculs avant l’analyse.

#### Informations supplémentaires

Les calculs complexes et longs peuvent être écrits dans un calcul unique ou être imbriqués (avec des composants écrits en tant que calculs autonomes et utilisés dans un autre calcul). La création d’un calcul avec des composants imbriqués peut faciliter le dépannage et la maintenance, mais cela peut ajouter des complications et un traitement supplémentaire. Si possible, repousser ces composants vers la source de données peut améliorer les performances.

Les commentaires dans les calculs sont pris en compte dans la longueur, donc cette directive peut être déclenchée par un long commentaire plutôt que par un calcul long et complexe.

* * *

### Le calcul utilise plusieurs sources de données

#### À partir de l’optimiseur de classeur

_Exemple de message de sortie :_ la source de données **Chaîne d’approvisionnement** comprend 17 calculs utilisant des champs d’une autre source de données.

Lorsque les calculs utilisent des champs provenant de plusieurs sources de données, Tableau ne peut utiliser aucune optimisation et doit effectuer le calcul localement.

Envisagez d’utiliser Tableau Prep pour créer le calcul et d’utiliser un extrait.

#### Informations supplémentaires

En déplaçant le calcul de la base de données croisée vers la couche de données, le traitement peut être effectué avant même que l’utilisateur ne demande le tableau de bord. Voir [Joindre vos données (préparation)](https://help.tableau.com/current/prep/fr-ca/prep_combine.htm#Join) et [Créer des calculs de niveau de détail et de classement](https://help.tableau.com/current/prep/fr-ca/prep_calculations.htm) pour plus d’informations.

Dans certaines conditions, un paramètre peut déclencher cette ligne directrice. Si un calcul est indiqué qui n’utilise pas plusieurs sources de données, vérifiez s’il a un paramètre et si ce paramètre peut être simplifié.

* * *

### La taille du tableau de bord n’est pas fixe

#### À partir de l’Optimiseur de classeur

_Exemple de message de sortie :_ l’**analyse du tableau de bord Q3** n’est pas de taille fixe.

Les tableaux de bord de taille fixe peuvent être mis en cache, car ils ont une taille prévisible. L’utilisation du dimensionnement automatique du tableau de bord signifie que les résultats dépendent de l’écran de l’utilisateur et que, par conséquent, le tableau de bord doit être rendu à chaque fois. Le rendu des tableaux de bord s’accompagne plus souvent d’une baisse des performances.

Envisagez d’utiliser une taille de tableau de bord fixe.

#### Informations supplémentaires

Bien que les éléments réactifs soient une bonne pratique dans la conception Web, laisser votre tableau de bord redimensionner peut déformer la mise en page du contenu en plus de l’impact sur les performances du rendu. Pour les visualisations Tableau, il est préférable d’utiliser une [taille de tableau de bord fixe](https://help.tableau.com/current/pro/desktop/fr-ca/dashboards_organize_floatingandtiled.htm) et d’utiliser des [tableaux de bord spécifiques de l’appareil](https://help.tableau.com/current/pro/desktop/fr-ca/dashboards_dsd_create.htm) pour prendre en charge différents appareils et différentes tailles d’écran.

* * *

### Le filtre utilise une logique conditionnelle

#### À partir de l’Optimiseur de classeur

_Exemple de message de sortie :_ le filtre **Type d’échantillon** utilise une logique conditionnelle.

Le filtrage des dimensions peut être effectué de diverses manières, par exemple sur une liste de valeurs, par correspondance avec des caractères génériques ou à l’aide d’une logique conditionnelle. La logique conditionnelle peut être lente.

Envisagez de modifier le filtre pour ne pas utiliser de logique conditionnelle. Si nécessaire, assurez-vous que votre logique teste d’abord le résultat le plus fréquent et utilisez ELSEIF ou CASE lorsque cela est possible.

#### Informations supplémentaires

Pour plus d’informations sur le filtrage, consultez [Filtrer vos données](https://help.tableau.com/current/pro/desktop/fr-ca/filtering.htm#filter-categorical-data-dimensions).

* * *

### Le filtre utilise « Les valeurs pertinentes uniquement »

#### À partir de l’Optimiseur de classeur

_Exemple de message de sortie :_ Le filtre **Type d’échantillon** utilise « Les valeurs pertinentes uniquement ».

Lorsqu’un filtre utilise « Les valeurs pertinentes uniquement », le contrôle de filtre interactif affiche uniquement les options applicables compte tenu de l’état actuel de la vue. Chaque fois qu’une modification est apportée à d’autres filtres, la liste des valeurs à afficher doit être interrogée à nouveau, ce qui a un impact sur les performances.

Envisagez plutôt d’utiliser des actions de filtrage de tableau de bord. Si l’avantage pour l’utilisateur final est suffisamment important pour que cette fonctionnalité soit utilisée, envisagez d’extraire les données et d’optimiser l’extraction.

#### Informations supplémentaires

Dans certaines situations, l’utilisation de « Les valeurs pertinentes uniquement » est nécessaire pour éviter une lourde liste de filtres. Au lieu d’utiliser des filtres interactifs dans cette situation, essayez d’utiliser des [filtres d’action](https://help.tableau.com/current/pro/desktop/fr-ca/actions_filter.htm). Par exemple, considérez un tableau de bord doté de filtres en cascade pour la catégorie, la sous-catégorie et l’ID de produit, où l’ID de produit est défini pour afficher « Les valeurs pertinentes uniquement ». La suppression de cette restriction élargirait considérablement la liste des produits. Plutôt que d’utiliser des filtres, vous pouvez créer des visualisations simples (comme un graphique à barres de catégorie et de sous-catégorie) et les utiliser comme filtre. L’utilisateur clique sur une barre et le filtre d’action est appliqué au reste des visualisations du tableau de bord. Pour plus d’informations, consultez [Actions et tableau de bord](https://help.tableau.com/current/pro/desktop/fr-ca/actions_dashboards.htm).

* * *

### Connexions de données en direct

#### À partir de l’Optimiseur de classeur

_Exemple de message de sortie :_ la source de données **Chaîne d’approvisionnement** n’est pas un extrait.

Les extraits Tableau sont conçus pour être aussi efficaces que possible pour une utilisation avec l’analyse. L’utilisation d’extraits est l’un des moyens les plus simples d’améliorer les performances grâce à la source de données. Les extraits ont également de nombreuses fonctionnalités natives pour l’optimisation.

Envisagez d’extraire la source de données.

#### Informations supplémentaires

Dans certains cas, prendre un extrait peut exercer une pression indésirable sur les ressources Tableau Server ou du site Tableau. Travaillez avec votre administrateur Tableau pour déterminer les meilleures mesures à prendre.

Le document technique [Conception de classeurs efficaces](https://www.tableau.com/fr-ca/learn/whitepapers/designing-efficient-workbooks) contient une information détaillée sur les extraits et sur la manière de les utiliser pour améliorer les performances. (Vous devrez peut-être vous connecter pour accéder au livre blanc.)

### Connexions multiples dans une source de données

#### À partir de l’optimiseur de classeur

_Exemple de message de sortie :_ la source de données **Chaîne d’approvisionnement** utilise plusieurs connexions de données.

Les sources de données qui incluent plusieurs connexions ne peuvent pas être calculées localement.

Envisagez de combiner les sources de données dans Tableau Prep et d’utiliser un extrait pour l’analyse.

#### Informations supplémentaires

Consultez [Joindre vos données (Prep)](https://help.tableau.com/current/prep/fr-ca/prep_combine.htm#Join) pour plus d’informations.

* * *

### Calculs imbriqués

#### À partir de l’Optimiseur de classeur

_Exemple de message de sortie :_ le calcul **Mon calcul** fait référence à un autre calcul.

Les calculs d’imbrication peuvent ajouter des complications et un traitement supplémentaire, en particulier avec les instructions IF et d’autres fonctions gourmandes en performances.

Envisagez de pousser les calculs vers la source de données ou de les matérialiser dans un extrait.

#### Informations supplémentaires

Cette règle peut être déclenchée pour un calcul qui n’est pas dans la visualisation elle-même, mais qui est référencé par un calcul dans la visualisation. Par exemple, imaginez quatre champs :

1. **Points gagnés** (un champ dans la source de données)
2. **Score du questionnaire** = `[Points earned]*10`
3. **Courbe de notation** = `[Quiz score]*1.05`
4. **Classement alphabétique** =`IF [Curved grade] >= 90 THEN "A" ELSEIF [ Curved grade] >= 80 THEN "B" ELSEIF [Curved grade] >=70 THEN "C" ELSEIF [Curved grade] >=60 THEN "D" ELSE "F" END`

La **note du questionnaire** est un calcul non imbriqué qui ne fait référence qu’à un champ. La **courbe de notation** et le **classement alphabétique** sont des calculs imbriqués, car ils contiennent des références à d’autres calculs. Même si seul le **classement alphabétique** est utilisé dans la visualisation, la **courbe de notation** déclenche également la règle de calcul imbriquée car elle est utilisée dans le **classement alphabétique**.

Pour plus d’informations sur la matérialisation des calculs dans un extrait (Compute Calculations Now), consultez [Matérialiser les calculs dans vos extraits](https://help.tableau.com/current/pro/desktop/fr-ca/extracting_optimize.htm).

Pour plus d’informations sur la création de calculs dans Tableau Prep, consultez [Calculs dans Tableau Prep](https://help.tableau.com/current/prep/fr-ca/prep_calculations.htm).

* * *

### Calculs non matérialisés

#### À partir de l’optimiseur de classeur

_Exemple de message de sortie :_ La source de données **Chaîne d’approvisionnement** n’a pas été pré-calculée.

Le calcul des résultats d’un calcul peut avoir un impact sur les performances.

Envisagez de pousser les calculs vers la source de données lorsque cela est possible. Si vous utilisez un extrait, matérialisez les calculs pour précalculer leurs résultats.

#### Informations supplémentaires

Précalculez les données et les calculs dans un extrait ou dans votre source de données principale. En déplaçant ce traitement supplémentaire vers la couche de données, le traitement est terminé avant même que l’utilisateur ne demande le tableau de bord.

Prendre un extrait de vos données augmentera souvent les performances, bien qu’il y ait des compromis dans la fraîcheur des données et certaines fonctionnalités. Consultez [Extraire vos données](https://help.tableau.com/current/pro/desktop/fr-ca/extracting_data.htm) pour plus d’informations sur les options des extraits et [Matérialiser les calculs dans vos extraits](https://help.tableau.com/current/pro/desktop/fr-ca/extracting_optimize.htm) pour plus d’informations sur la matérialisation des calculs.

Extrayez vos données : faites un clic droit sur le nom de la source de données en haut du volet Données et sélectionnez Extraire les données. Dans la boîte de dialogue de configuration, choisissez Effectuer les calculs maintenant.

* * *

### Nombre de sources de données

#### À partir de l’optimiseur de classeur

_Exemple de message de sortie :_ le classeur contient 17 sources de données.

Chaque source de données contribue au temps que Tableau consacre au chargement et au rendu d’un classeur.

Envisagez de combiner les sources de données si possible, en particulier lorsque le niveau de granularité est le même ou qu’elles prennent en charge la même analyse.

#### Informations supplémentaires

Consultez [Relier vos données](https://help.tableau.com/current/pro/desktop/fr-ca/relate_tables.htm) pour plus d’informations sur la combinaison de sources de données ou envisagez d’utiliser Tableau Prep.

Cependant, méfiez-vous de trop combiner les sources de données. Les classeurs fonctionnent mieux lorsque chaque type d’analyse est construit à partir d’une source de données bien conçue. S’il est difficile de combiner vos sources de données, cela peut indiquer que l’analyse doit être divisée en plusieurs classeurs, chacun ayant un objectif plus ciblé.

**Pour répartir votre analyse sur plusieurs classeurs** , essayez l’une des méthodes suivantes :

- Enregistrez une copie du classeur et supprimez les feuilles, tableaux de bord et sources de données inutiles de chacun. Consultez Rationaliser votre classeur pour plus d’informations.
- Copiez des feuilles spécifiques dans un nouveau classeur. Cela peut être plus efficace car la copie d’un tableau de bord dans un nouveau classeur ne reporte que ce qui est nécessaire pour ce tableau de bord. Les options de formatage ne seront cependant pas toutes transférées. Consultez [Copie d’informations d’un classeur à l’autre](https://help.tableau.com/current/pro/desktop/fr-ca/copy_b_wkbks.htm) pour plus d’informations.

* * *

### Nombre de filtres

#### À partir de l’optimiseur de classeur

_Exemple de message de sortie :_ la feuille **Répartition en classe** contient 17 filtres.

Des filtres excessifs sur une vue créent une requête plus complexe.

Envisagez de réduire le nombre de filtres et d’utiliser des actions de filtrage dans la mesure du possible. Tous les types et formats de filtres ne sont pas créés égaux en termes de performances, pensez donc à optimiser les filtres nécessaires.

#### Informations supplémentaires

Le document technique [L’art de concevoir des classeurs efficaces](https://www.tableau.com/fr-ca/learn/whitepapers/designing-efficient-workbooks) contient une section entière sur les filtres qui va beaucoup plus en détail. En bref :

- Réduire le nombre global de filtres
- Les filtres appliqués à plusieurs feuilles de calcul déclenchent plusieurs requêtes à chaque modification
- Limitez l’utilisation de Afficher uniquement les valeurs pertinentes. L’utilisation d’un extrait aide à optimiser cette fonctionnalité si nécessaire.
- Évitez les filtres d’inclusion/exclusion à cardinalité élevée
- Utilisez le bouton Appliquer pour empêcher plusieurs actualisations lorsque l’utilisateur interagit avec le filtre
- Filtrez sur les champs présents dans la vue
- Utilisez des filtres de date continus plutôt que des filtres de date discrets
- Les filtres de contexte ne doivent pas être utilisés uniquement pour améliorer les performances

Les actions de filtrage sont un moyen efficace de guider l’utilisateur dans un tableau de bord. Consultez [Actions de filtre](https://help.tableau.com/current/pro/desktop/fr-ca/actions_filter.htm) pour plus d’informations.

* * *

### Nombre de conteneurs de disposition

#### À partir de l’Optimiseur de classeur

_Exemple de message de sortie :_ l’**analyse Q3** du tableau de bord contient 42 conteneurs de disposition.

Les conteneurs de disposition peuvent compliquer le rendu du tableau de bord.

Envisagez de supprimer les conteneurs de disposition inutiles et de simplifier la conception du tableau de bord.

#### Informations supplémentaires

Pour plus d’informations sur les conteneurs de disposition et le volet Disposition, consultez [Regrouper les éléments à l’aide de conteneurs de disposition](https://help.tableau.com/current/pro/desktop/fr-ca/dashboards_organize_floatingandtiled.htm#Group).

* * *

### Nombre de calculs LOD

#### À partir de l’optimiseur de classeur

_Exemple de message de sortie :_ le classeur contient 42 calculs LOD.

Le calcul des résultats de calculs complexes peut avoir un impact sur les performances. Souvent, les niveaux de détail sont utilisés à la volée pour résoudre les problèmes de granularité dans la source de données qui pourraient être traités avant l’analyse.

Envisagez d’adapter la source de données à l’analyse pour éviter d’avoir besoin d’autant de niveaux de détail.

#### Informations supplémentaires

Les calculs de niveau de détail sont des outils puissants, mais ils sont coûteux. Assurez-vous de ne les utiliser que lorsque cela est nécessaire.

Les bases de données de production sont conçues pour gérer des charges de requêtes importantes et constituent une excellente option pour déplacer le traitement hors de Tableau. Les calculs FIXED LOD peuvent parfois être effectués par la base de données. Tableau Prep prend également en charge les calculs FIXED LOD. Consultez [Créer des calculs de niveau de détail et de classement](https://help.tableau.com/current/prep/fr-ca/prep_calculations.htm) pour plus d’informations.

* * *

### Nombre de vues dans un tableau de bord

#### À partir de l’optimiseur de classeur

_Exemple de message de sortie :_ l’**analyse Q3** du tableau de bord contient 17 vues

Un tableau de bord doit charger tous les éléments avant de pouvoir être affiché. Plus un tableau de bord contient de vues, plus il met de temps à se charger. Bien qu’il implique souvent une refonte, réduire le nombre de vues dans un tableau de bord est souvent le meilleur moyen de gagner en efficacité.

Envisagez de rationaliser le tableau de bord pour qu’il soit aussi efficace et simple que possible en réduisant le nombre de vues, de filtres et d’autres éléments. Commencez par tout ce qui peut être supprimé immédiatement. Consultez Rationaliser votre classeur pour d’autres façons de réduire l’encombrement dans votre tableau de bord

#### Informations supplémentaires

Si une refonte plus importante est nécessaire, n’oubliez pas que toutes les vues n’ont pas le même impact sur les performances. Concentrez-vous sur les feuilles comportant le plus de repères, de filtres ou d’autres éléments complexes. Une bonne stratégie peut consister à limiter le tableau de bord initial à des renseignements récapitulatifs et à ne fournir des détails supplémentaires que lorsque l’utilisateur les demande. Il existe de nombreuses stratégies pour ce type d’exploration guidée, notamment :

- Utilisez des filtres d’action. Consultez [Actions de filtre](https://help.tableau.com/current/pro/desktop/fr-ca/actions_filter.htm) pour plus d’informations.
- Masquez les vues détaillées dans un conteneur à l’aide d’un conteneur de mise en page avec un bouton afficher/masquer. Consultez [Afficher et masquer les objets en cliquant sur un bouton](https://help.tableau.com/current/pro/desktop/fr-ca/dashboards_create.htm#Show) pour plus d’informations.
- Divisez le tableau de bord en plusieurs tableaux de bord et utilisez les boutons de navigation. Consultez [Options détaillées pour les objets de navigation et de téléchargement](https://help.tableau.com/current/pro/desktop/fr-ca/dashboards_create.htm#Detailed) pour plus d’informations

* * *

### Nombre de feuilles de classeur

#### À partir de l’optimiseur de classeur

_Exemple de message de sortie :_ le classeur contient 42 feuilles visibles  
  
La taille globale d’un classeur a un impact sur la durée de traitement et d’affichage. Toutes les feuilles visibles doivent être chargées avant que Tableau puisse afficher un classeur ou une vue. Réduire le nombre de feuilles peut aider à accélérer le temps de chargement.  
  
Envisagez de réduire le nombre de feuilles dans le classeur en fermant les feuilles inutiles, en masquant les feuilles utilisées dans un tableau de bord ou en divisant l’analyse en plusieurs classeurs.

#### Informations supplémentaires

**Supprimer les feuilles qui ne sont pas nécessaires à l’analyse :** faites un clic droit sur l’onglet de la feuille en bas du classeur et sélectionnez Supprimer.

**Masquer les feuilles utilisées :** les feuilles de calcul utilisées dans un tableau de bord ou une histoire ne peuvent pas être supprimées, mais elles peuvent être masquées. Consultez [Gérer les feuilles dans les tableaux de bord et les histoires](https://help.tableau.com/current/pro/desktop/fr-ca/environ_workbooksandsheets_sheets_hideshow.htm) pour plus d’informations.

- Masquer toutes les feuilles d’un tableau de bord : cliquez avec le bouton droit sur l’onglet du tableau de bord en bas du classeur et sélectionnez Masquer toutes les feuilles.
- Masquer une feuille spécifique : cliquez avec le bouton droit sur l’onglet de la feuille en bas du classeur et sélectionnez Masquer.

**Si toutes les feuilles sont nécessaires**, décidez si l’analyse peut être divisée en plusieurs classeurs, chacun ayant un objectif plus ciblé.

- Enregistrez une copie du classeur et supprimez les feuilles, tableaux de bord et sources de données inutiles de chacun. Consultez Rationaliser votre classeur pour plus d’informations.
- Copiez des feuilles spécifiques dans un nouveau classeur. Cela peut être plus efficace car la copie d’un tableau de bord dans un nouveau classeur ne reporte que ce qui est nécessaire pour ce tableau de bord. Les options de formatage ne seront cependant pas toutes transférées. Consultez [Copie d’informations d’un classeur à l’autre](https://help.tableau.com/current/pro/desktop/fr-ca/copy_b_wkbks.htm) pour plus d’informations.

* * *

### Sources de données inutilisées

#### À partir de l’optimiseur de classeur

_Exemple de message de sortie :_ la source de données **Chaîne d’approvisionnement** n’est pas utilisée dans le classeur.

Chaque source de données contribue au temps que Tableau consacre au chargement et au rendu d’un classeur.

Envisagez de fermer les sources de données qui ne sont pas utilisées.

#### Informations supplémentaires

Si des sources de données ne sont pas utilisées, fermez-les : faites un clic droit sur le nom de la source de données en haut du volet Données et sélectionnez Fermer.

* * *

### Champs inutilisés

#### À partir de l’optimiseur de classeur

_Exemple de message de sortie :_ la source de données **Chaîne d’approvisionnement** contient 42 champs qui ne sont pas utilisés.

Masquer les champs inutilisés évitera qu’ils soient interrogés inutilement et réduira la taille des extraits.

Envisagez de masquer tous les champs qui ne sont pas utilisés, que la source de données soit ou non un extrait.

#### Informations supplémentaires

**Masquer les champs inutilisés**

- Dans Tableau Desktop : ouvrez le menu déroulant en haut du volet Données et sélectionnez Masquer tous les champs inutilisés.
- Dans la création Web : faites un clic droit sur un champ inutilisé et sélectionnez Masquer. Il n’existe aucun moyen de masquer en bloc les champs inutilisés dans la création Web. Si le masquage des champs individuellement est prohibitif, envisagez de les [modifier dans Tableau Desktop](https://www.tableau.com/fr-ca/2021-2-features#item-81389) au lieu de travailler dans le navigateur.

* * *

### Utilise la fusion des données

#### À partir de l’Optimiseur de classeur

_Exemple de message de sortie :_ la feuille **Distribution de classes** utilise la fusion des données.

Les performances de la fusion des données dépendent du nombre de membres uniques dans les champs de liaison.

Envisagez d’utiliser des relations lorsque cela est possible. Si un mélange est requis, essayez d’utiliser des champs de liaison à faible cardinalité.

#### Informations supplémentaires

Il existe [plusieurs façons de combiner des données](https://help.tableau.com/current/pro/desktop/fr-ca/datasource_plan.htm#methods-of-combining-data) issues de plusieurs sources. La [fusion des données](https://help.tableau.com/current/pro/desktop/fr-ca/multiple_connections.htm) envoie deux requêtes distinctes à deux sources de données distinctes et affiche les résultats ensemble dans la visualisation. Ces requêtes se situent au niveau des [champs de liaison](https://help.tableau.com/current/pro/desktop/fr-ca/multiple_connections.htm#establish-a-link) et les résultats sont fusionnés en mémoire dans Tableau. Les résultats de requête volumineux nécessitent davantage de traitement pour générer la visualisation finale.

> [!TIP]
> 
> **Conseil :** si vous n’utilisez pas la fusion des données, mais que l’optimiseur de classeur n’a pas satisfait cette règle, vérifiez si le classeur utilise le [filtrage de sources de données croisées](https://help.tableau.com/current/pro/desktop/fr-ca/filter_across_datasources.htm). Le filtrage des sources de données présente des problèmes de performances similaires touchant la cardinalité des champs.

* * *

### Utilise les calculs de date

#### À partir de l’Optimiseur de classeur

_Exemple de message de sortie :_ la source de données **Chaîne d’approvisionnement** contient 17 calculs de date.

La logique de date peut être compliquée. Réduisez le nombre de calculs de date et de conversions que vous devez effectuer dans Tableau.

Envisagez d’utiliser DATEPARSE et MAKEDATE avant d’autres méthodes et essayez d’utiliser des fonctions intégrées telles que DATEDIFF() lorsque cela est possible. Si vous filtrez sur une date, utilisez des filtres de date relatifs ou un filtre de date continu au lieu d’un filtre discret.

#### Informations supplémentaires

Le traitement des calculs dans Tableau peut avoir un impact significatif sur les performances, en particulier pour les [fonctions de date](https://help.tableau.com/current/pro/desktop/fr-ca/functions_functions_date.htm#date-functions-available-in-tableau). Envisagez de prendre un extrait et de [matérialiser des calculs](https://help.tableau.com/current/pro/desktop/fr-ca/extracting_optimize.htm), ou de transmettre des calculs à votre source de données. Pour plus d’informations sur la création de calculs dans Tableau Prep, consultez [Créer des calculs dans Tableau Prep](https://help.tableau.com/current/prep/fr-ca/prep_calculations.htm).

**Remarque :** si un calcul de date est imbriqué dans un autre calcul, l’optimiseur de classeur signale le calcul de date imbriqué, même si le calcul parent est le champ utilisé dans la visualisation.

* * *

### Utilise le regroupement

#### À partir de l’Optimiseur de classeur

_Exemple de message de sortie :_ La source de données **Chaîne d’approvisionnement** utilise 17 champs regroupés

La fonctionnalité de regroupement native de Tableau charge l’intégralité du domaine du champ, ce qui peut avoir un impact sur les performances.

Envisagez d’utiliser un champ calculé avec une instruction CASE ou des ensembles au lieu de groupes.

#### Informations supplémentaires

Dans les tests effectués pour le document technique sur la [Conception de classeurs efficaces](https://www.tableau.com/fr-ca/learn/whitepapers/designing-efficient-workbooks), le regroupement avec CASE et les ensembles a donné de meilleurs résultats que la fonctionnalité de regroupement native.

La fonction [CASE](https://help.tableau.com/current/pro/desktop/fr-ca/functions_functions_logical.htm) peut être utilisée pour créer des groupes. Imaginez un scénario où les données impliquent un jeu de cartes. Il y a un champ pour la valeur de la carte (2– 10, J, Q, K, A) mais l’analyse doit comparer les cartes faciales aux cartes numériques. La déclaration de cas pour faire ce regroupement peut être

```
CASE [Value]
        WHEN "J" THEN "Face card"
        WHEN "Q" THEN "Face card"
        WHEN "K" THEN "Face card"
        ELSE "Number card"
        END
```

Les ensembles présentent l’avantage supplémentaire d’actions d’ensemble, qui rendent les ensembles plus puissants et plus flexibles que le regroupement traditionnel. Pour plus d’informations, consultez [Créer des ensembles](https://help.tableau.com/current/pro/desktop/fr-ca/sortgroup_sets_create.htm) et [Actions d’ensemble](https://help.tableau.com/current/pro/desktop/fr-ca/actions_sets.htm).