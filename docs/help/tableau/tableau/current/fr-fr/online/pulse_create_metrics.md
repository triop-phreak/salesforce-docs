---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8b309c04665116a123d50ef2412300ecda20e912f138d28ebb417e38420df094
title: Créer des métriques avec Tableau Pulse
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/pulse_create_metrics.md
canonical_url: https://help.tableau.com/current/online/fr-fr/pulse_create_metrics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d63b6d3d3d36ba6d949349233ed5700704512aca257ee65fa9f7a725ae635fdd
description: Create metric definitions and metrics in Tableau Pulse.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Créer des métriques avec Tableau Pulse

Tableau Pulse fournit des insights sur vos données en fonction des métriques que vous définissez.Après avoir créé une métrique, vous pouvez ajouter des membres de votre organisation en tant qu’abonnés. Ils recevront alors régulièrement un e-mail ou des synthèses Slack concernant leurs données.Ces synthèse mettent en avant les tendances, les valeurs atypiques et d’autres changements, tenant les abonnés au courant des données pertinentes pour leur travail.Pour en savoir plus sur les données, ces utilisateurs peuvent examiner une métrique dans Tableau Cloud et voir comment différents facteurs contribuent aux changements dans les données.Ces insights leur fournissent les informations dont ils ont besoin pour prendre des décisions basées sur les données, sans exiger qu’ils procèdent à une analyse complexe dans Tableau.

![Page d’accueil de Pulse](/tableau/current/fr-fr/online/fr-fr/Img/pulse_home.png)

## Définitions de métrique et métriques

Une définition de métrique est à la base de chaque métrique dans Tableau Pulse.Les utilisateurs de type Viewer interagissent avec les métriques.Les définitions de métriques spécifient les principales métadonnées de ces métriques.

![Relation parent-enfant entre les définitions et les métriques](/tableau/current/fr-fr/online/fr-fr/Img/pulse_metric_definition_diagram.png)

Les **définitions de métriques** désignent l’ensemble de métadonnées qui fonctionne comme source unique de vérité pour toutes les métriques qui y sont associées.Elle est définie par un utilisateur doté d’un rôle sur le site Creator, Administrateur de site - Explorer ou Explorer (peut publier).Le tableau suivant fournit un exemple des métadonnées capturées par une définition de métrique.

<table class="table--plain"><caption>Définition de métrique pour les ventes d’hypermarché</caption><tbody><tr><th>Champ de définition</th><th>Exemple de valeur</th></tr><tr><td>Nom</td><td>Ventes d’hypermarché</td></tr><tr><td>Mesure et agrégation</td><td>Somme des ventes</td></tr><tr><td>Dimension temporelle</td><td>Date de commande</td></tr><tr><td>Par rapport à</td><td>Année précédente</td></tr><tr><td>Filtres de métrique ajustables</td><td>Région, Catégorie</td></tr><tr><td>Format de nombre</td><td>Devise</td></tr><tr><td>Mesure de l’objectif de la source de données</td><td>Objectif de vente</td></tr><tr><td>Granularité de la mesure de l’objectif</td><td>Tous les jours</td></tr><tr><td>La valeur qui augmente est</td><td>Favorable</td></tr></tbody></table>

Les **métriques** sont les objets interactifs qui sont associés à une définition.Une métrique est créée lorsque les utilisateurs ajustent des filtres ou des options temporelles, ce qui signifie qu’il peut y avoir plusieurs métriques associées à une définition.Les utilisateurs suivent et explorent les métriques pour obtenir des insights.Les tableaux suivants fournissent un exemple des options configurées pour les métriques.Ces options sont appliquées en plus de la valeur principale spécifiée par la définition de métrique.

<table class="table--plain"><caption>Métrique pour les ventes d’hypermarché&nbsp;-&nbsp;Technologie</caption><tbody><tr><th>Option de métrique</th><th>Exemple de valeur</th></tr><tr><td>Période temporelle</td><td>Trimestre à ce jour</td></tr><tr><td>Filtres</td><td>Catégorie&nbsp;: Technologie</td></tr><tr><td>Objectif manuel</td><td>80&nbsp;K</td></tr></tbody></table>

<table class="table--plain"><caption><p>&nbsp;</p><p>Métrique pour les ventes d’hypermarché&nbsp;-&nbsp;Fournitures de bureau</p></caption><tbody><tr><th>Option de métrique</th><th>Exemple de valeur</th></tr><tr><td>Période temporelle</td><td>Année en cours</td></tr><tr><td>Filtres</td><td>Catégorie&nbsp;: Fournitures de bureau</td></tr><tr><td>Objectif manuel</td><td>200&nbsp;K</td></tr></tbody></table>

Pour démarrer dans Tableau Pulse, vous créez une définition de métrique qui capture la valeur fondamentale que vous souhaitez suivre.À son niveau le plus élémentaire, cette valeur est une mesure agrégée suivie sur la base d’une dimension temporelle.La définition spécifie également des options telles que les dimensions auxquelles les Viewers peuvent appliquer des filtres, la manière dont la valeur est formatée et les types d’insights affichés.

Lorsque vous créez cette définition, Tableau crée automatiquement une métrique initiale et vous dirige sur la page de cette métrique.Aucun filtre n’est appliqué à la métrique initiale créée pour une définition. Par contre, chaque fois que vous-même ou un autre membre de votre organisation ajustez les filtres de métrique ou une option temporelle d’une nouvelle manière, Tableau Pulse crée une métrique supplémentaire.

Les utilisateurs dans votre organisation suivent des métriques, et non pas des définitions de métriques.En suivant des métriques individuelles, ils obtiennent des insights spécifiques sur les dimensions qui les intéressent.L’objectif d’une définition est de vous permettre de gérer les données des métriques à partir d’un seul objet parent.Si un champ de votre source de données change, vous pouvez mettre à jour la définition de manière à refléter ce changement, et toutes les métriques basées sur cette définition refléteront également le changement.

Supposons que vous soyez membre d’une organisation commerciale et que cette organisation doive suivre des métriques concernant différents territoires et gammes de produits.Dans Tableau Pulse, vous allez créer une définition de métrique qui inclut la valeur fondamentale de la somme des ventes quotidiennes avec des filtres de métriques ajustables pour la zone géographique et la gamme de produits.Ensuite, vous allez créer des métriques pour chaque zone géographique et gamme de produits.Enfin, vous allez ajouter les membres de votre organisation en tant qu’abonnés aux métriques couvrant les produits qu’ils vendent et leurs zones géographiques.

## Qu’est-ce qui fait la spécificité de Tableau Pulse ?

Tableau Pulse présente un flux simplifié pour créer des définitions de métriques. Ainsi, en quelques sélections seulement, vous pouvez créer une définition qui nécessiterait normalement des calculs complexes pour être intégrée dans la création traditionnelle de visualisations Tableau.Les membres de votre organisation utilisent cette définition de métrique comme point de départ pour adapter les métriques à leurs besoins, en découpant les données selon des dimensions ou des options temporelles différentes.Étant donné que les insights sur ces mesures sont envoyés directement aux abonnés, vos collègues obtiennent les données dont ils ont besoin dans leur flux de travail.

Avec Tableau Pulse, les utilisateurs disposent d’un moyen simple et en libre-service pour se lancer dans une exploration guidée des données.Ils peuvent poser des questions suggérées pour voir comment différentes dimensions affectent les données.Cette exploration guidée complète l’analyse sous une forme plus libre que l’expérience de création traditionnelle de visualisations Tableau. Elle aide les utilisateurs peu familiers avec l’analyse Tableau à comprendre leurs données.

![Questions et réponses sur les données de métriques](/tableau/current/fr-fr/online/fr-fr/Img/pulse_qa.png)

Notez que, même si certaines parties de Tableau Pulse sont similaires à d’autres fonctionnalités de Tableau, Tableau Pulse combine des métriques et des informations dans une expérience simplifiée.En février 2024, avec la sortie de Tableau Pulse, Parlez aux données et l’ancienne fonctionnalité Métriques de Tableau ont été supprimés.Comme Parlez aux données, Tableau Pulse vous permet de poser des questions sur vos données pour vous aider à découvrir le comment et le pourquoi derrière les chiffres affichés.Tableau Pulse vous permet également de créer et de suivre des métriques, tout comme l’ancienne fonctionnalité Métriques. Par contre, les métriques Tableau Pulse ne sont pas autonomes.Elles sont la source d’insights sur vos données.

## Exigences en matière de source de données pour les définitions de métriques

Vous créez une définition de métrique en vous connectant à une source de données publiée.Pour des informations sur la structuration de cette source de données, consultez [Configuration de vos données pour Tableau Pulse](https://help.tableau.com/current/online/fr-fr/pulse_data_source_requirements.htm).

## Configurer la définition principale

Après avoir vérifié que votre source de données fonctionnera avec Tableau Pulse, vous pouvez commencer à créer votre définition.L’éditeur de définition est optimisé pour les écrans de plus grande taille. Vous devez donc créer votre définition à l’aide d’un ordinateur de bureau ou portable plutôt que d’un appareil mobile.

Pour créer des définitions de métriques, vous avez besoin d’un rôle de site Creator, Administrateur de site - Explorer ou Explorer (peut publier) sur Tableau Cloud.Si vous disposez d’un rôle sur le site Viewer, vous pouvez suivre les métriques et découvrir des insights, mais vous ne pouvez pas créer des définitions de métriques.

1. Dans la page d’accueil de Tableau Pulse, sélectionnez Nouvelle définition de métrique.
2. Sélectionnez une source de données à laquelle vous connecter, puis sélectionnez Connexion.
3. Dans Nom, entrez un nom qui n’est pas utilisé par d’autres définitions de métriques.
    
    Ce nom apparaît dans toutes les métriques basées sur une définition. Choisissez par conséquent un nom que les autres utilisateurs comprendront facilement.
4. Dans Description (facultatif), entrez quelques brefs détails pour donner aux autres utilisateurs une idée du sens des données.
    
    La description apparaît dans la page de définition.Dans la page d’exploration des insights de chaque métrique, la description s’affiche lorsque les utilisateurs sélectionnent l’icône d’informations.
5. Dans Liens (facultatif), ajoutez jusqu’à cinq liens.Ces liens apparaissent dans la page d’exploration des insights d’une métrique.Les liens doivent commencer par `https://`.
6. Pour Balises, ajoutez jusqu’à 10 balises.Vous pouvez réutiliser les balises existantes dans d’autres contenus Tableau ou créer de nouvelles balises.Ces balises apparaissent sur la définition de la métrique et sur toutes les métriques basées sur la définition.Dans la page d’accueil Tableau Pulse, les utilisateurs peuvent trier leurs métriques suivies et filtrer les définitions de métrique par balise.

### Définir la valeur de la métrique

1. Dans Mesure, sélectionnez le champ à suivre.
    
    Vous pouvez sélectionner une mesure ou une dimension, mais les dimensions doivent être regroupées sous forme de total ou de total (distinct) pour générer une mesure pouvant être suivie.
2. Dans Agrégation, sélectionnez la manière dont Tableau Pulse doit agréger le champ que vous suivez.
    
    Si vous avez besoin d’une agrégation plus complexe, voir [Créer une définition avancée](#advanced).
3. Comme Temporalité, sélectionnez Au fil du temps ou Point temporel le plus récent.
    
    Le paramètre de temporalité contrôle si la valeur de la métrique et la valeur des points sur un graphique de métrique sont cumulées sur la période ou affichent une valeur d’instantané pour la date la plus récente.Par exemple, une métrique avec une période Mois en cours et une temporalité Au fil du temps afficherait, le 15e jour du mois, une valeur cumulée pour les jours 1 à 15.Cette même métrique avec une temporalité Point temporel le plus récent afficherait une valeur qui capture les données telles qu’elles se présentent le 15.
    
    Ce paramètre affecte également les options disponibles pour le paramètre Afficher les valeurs sparkline jusqu’à ce jour.Les métriques avec une temporalité Point temporel le plus récent ont toujours un graphique non cumulé.Outre le fait que le graphique global n’est pas cumulé, pour la temporalité Point temporel le plus récent, chaque point du graphique de métrique montre la valeur de la date la plus récente dans la période couverte par ce point.Ainsi, pour un graphique où chaque point représente une semaine de données, la valeur concerne la dernière date de cette semaine.
4. Dans Afficher les valeurs sparkline à ce jour comme, indiquez si vous souhaitez que les points du graphique de la métrique s’affichent sous la forme de total cumulé ou de valeurs non cumulées.
    
    Ce paramètre s’applique au sparkline, au graphique en courbes de présentation et aux insights applicables.Pour les métriques qui sont des sommes, la valeur actuelle affichée en haut de la métrique sera toujours un total cumulé pour la période que vous suivez.
5. Dans Filtres de définition (facultatif), sélectionnez des valeurs pour limiter les données de métriques.
    
    Les filtres de définition affecteront les données de toutes les métriques basées sur la définition et ne pourront pas être ajustés par l’observateur.Les champs ajoutés en tant que filtres de définition modifient la signification de la définition.Par exemple, un filtre de définition peut exclure les commandes retournées de manière à établir le montant des ventes nettes.Si vous souhaitez simplement utiliser un champ pour segmenter les données, ajoutez un filtre de métrique réglable, disponible dans la section Options.Pour plus d’informations, voir [Définir les options des métriques](#options).
6. Dans Dimension temporelle, sélectionnez le champ pour définir la série chronologique.En mars 2025, les paramètres temporels avancés ont été déplacés vers l’étape Heure.Pour configurer ces options, consultez [Configurer les paramètres temporels](#time-settings).

#### Comment les calendriers fiscaux fonctionnent avec les métriques

Si votre dimension temporelle est configurée pour utiliser un calendrier fiscal, Tableau Pulse utilise ce calendrier.Les métriques basées sur une définition avec un calendrier fiscal affichent les années fiscales et les trimestres fiscaux sur les graphiques et les insights.Lorsque vous créez une définition, le mois de début d’exercice est répertorié sous le champ de dimension temporelle, si ce dernier a été défini.Vous ne pouvez pas ajuster le calendrier fiscal dans Tableau Pulse.Pour le modifier, modifiez la source de données utilisée par la définition.Pour plus d’informations, voir [Dates fiscales](https://help.tableau.com/current/pro/desktop/fr-fr/dates_fiscal.htm).

#### Créer une définition avancée

Si vous préférez la flexibilité de l’environnement classique de création de visualisations Tableau ou si vous avez besoin de créer des champs calculés, utilisez l’éditeur d’analytique avancée.L’utilisation de l’éditeur d’analytique avancée est facultative.

1. Dans le volet de définition, sélectionnez Créer une définition avancée.
2. Ajoutez des champs aux étagères de mesure, de dimension temporelle et de filtres.
    
    Seuls les champs, y compris les champs calculés, que vous ajoutez à ces étagères sont enregistrés par l’éditeur.Les modifications apportées à la mise en forme des nombres, les ajustements de granularité ou les calculs de table dans l’éditeur avancé ne sont pas transférés.Utilisez plutôt les paramètres de définition pour définir une [granularité temporelle minimale](#minimum-time) ou [modifier le format de nombre](#number-format).
3. Sélectionnez Appliquer.
    
    Les champs que vous avez ajoutés dans l’éditeur remplacent les champs équivalents dans le volet de définition.Pour modifier ces champs, rouvrez l’éditeur.Vous ne pouvez pas modifier les champs configurés dans l’éditeur d’analytique avancée dans le volet de définition.

### Définir les options des métriques

1. Dans Filtres métriques ajustables, ajoutez au moins une option.
    
    Ces options de filtrage apparaissent sur les métriques et permettent aux utilisateurs de définir les données en fonction de leurs besoins.Le filtrage crée des métriques supplémentaires à partir d’une définition.Les 20 premiers champs que vous ajoutez en tant que filtres de métriques ajustables déterminent également les dimensions utilisées pour générer des insights sur les données.Si vous ajoutez plus de 20 champs, ces options apparaissent toujours sous forme de filtres, mais elles ne sont pas utilisées pour générer des insights ni disponibles comme options de répartition.
2. Dans Format de nombre, vous pouvez spécifier les unités personnalisées à afficher pour la valeur, ou vous pouvez définir la valeur à afficher sous forme de devise ou de pourcentage.
3. Pour Décimales, sélectionnez le nombre de décimales à afficher pour les valeurs de métriques.Par défaut, Tableau Pulse détermine automatiquement le nombre de décimales à afficher.À mesure que les nombres augmentent, Tableau Pulse affiche moins de décimales.

## Configurer les paramètres temporels

Les paramètres temporels sont facultatifs et vous permettent d’ajuster les séries chronologiques et les comparaisons des métriques afin qu’elles correspondent à vos données.

### Définir un décalage de date

Un décalage de date modifie le point final de la série chronologique d’une métrique en un nombre défini de jours dans le passé.Un décalage est utile si les données de votre source de données sont actualisées avec un délai.Sinon, s’il n’y a pas de données pour le point final de la série chronologique, la métrique affiche une valeur nulle.

On distingue deux types de décalage : fixe et dynamique.Un décalage fixe décale la fin de la série chronologique d’un nombre de jours spécifié.Une métrique avec un décalage fixe de 2 jours affiche la période « 2 jours auparavant » au lieu de « Aujourd’hui ».

Un décalage de date dynamique s’ajuste automatiquement pour afficher la date la plus récente comportant des données au lieu de « Aujourd’hui ».Par conséquent, si la source de données ne se met pas à jour pendant plusieurs jours, le décalage augmente pour continuer à afficher la date la plus récente comportant des données.

1. Dans Décalage de date, sélectionnez Fixe ou Dynamique.
2. Pour un décalage fixe, entrez le nombre de jours de décalage de la série chronologique.

#### Écrire des champs calculés qui fonctionnent avec des décalages dynamiques

Si la mesure d’une définition de métrique utilise un calcul pour agréger plusieurs champs, si l’un de ces champs a une valeur null pour une date, il en résultera une valeur agrégée null pour cette date.Un décalage dynamique ignore les dates qui ont une valeur null pour trouver la date la plus récente comportant des données.

Pour vous assurer que Tableau Pulse n’ignore pas des dates qui comportent des données, utilisez une instruction IF dans le calcul pour identifier les dates qui ont au moins un champ non nul, puis appliquez la fonction ZN (zéro si nul).La fonction ZN transforme les valeurs null en zéros afin qu’elles puissent être agrégées avec les autres champs comportant des données, et le décalage dynamique identifie alors cette date comme comportant des données.Pour plus d’informations sur ces fonctions, consultez [Fonctions de nombre (ZN)](https://help.tableau.com/current/pro/desktop/fr-fr/functions_functions_number.htm#zn) et [Fonctions logiques (IF).](https://help.tableau.com/current/pro/desktop/fr-fr/functions_functions_logical.htm#if)

### Définir la granularité minimale

La granularité minimale contrôle les options temporelles disponibles lorsque les utilisateurs filtrent les métriques.De cette façon, les utilisateurs ne peuvent pas sélectionner les options qui ne contiennent aucune donnée.

1. Dans Granularité temporelle minimum, sélectionnez une granularité plus grande si des unités plus petites telles que le jour ou la semaine n'ont pas de sens au regard de vos données.

### Personnaliser la comparaison

1. Dans Comparaison temporelle > Principal, sélectionnez Période précédente pour effectuer une comparaison avec le jour, la semaine, le mois, le trimestre ou l’année d’avant, ou sélectionnez Année précédente pour effectuer une comparaison avec la même plage temporelle un an auparavant.La comparaison temporelle principale est affichée dans les synthèses et les informations ainsi que sur la fiche de vues d’ensemble des métriques.
2. Pour Comparaison temporelle > Secondaire, si vous ne souhaitez pas que les métriques affichent une comparaison secondaire, sélectionnez Aucune.La comparaison secondaire apparaît en plus de la comparaison principale dans la page d’exploration des insights d’une métrique.

#### Définir une comparaison quotidienne personnalisée

Une comparaison quotidienne personnalisée vous permet de remplacer la comparaison standard pour les métriques dont la plage temporelle est « Aujourd’hui » ou « Hier ».Une comparaison personnalisée nécessite deux champs dans votre source de données : la comparaison quotidienne personnalisée et la date de référence.La date de référence définit les dates affichant une comparaison personnalisée, et la comparaison quotidienne personnalisée fournit les dates alternatives.Les champs de date de référence et de comparaison quotidienne personnalisée doivent appartenir à la même table dans la source de données.

Utilisez ce paramètre pour comparer les événements qui ne tombent pas à une date fixe chaque année.Par exemple, vous pouvez comparer le Black Friday de cette année au Black Friday de l’année dernière.En l’absence de comparaison personnalisée, une métrique présentant les données du 28 novembre 2025 affiche une comparaison par rapport à l’année précédente avec le 28 novembre 2024.Avec une comparaison personnalisée, vous pouvez spécifier une comparaison quotidienne du 29 novembre 2024 pour la date de référence du 28 novembre 2025.De cette façon, Tableau Pulse compare les données de vente pour le même événement.

1. Dans Comparaison quotidienne personnalisée, sélectionnez un champ de date.Ce champ contient les dates alternatives pour la comparaison quotidienne.
2. Dans Date de référence, sélectionnez un champ de date.Ce champ détermine les dates affichant une comparaison personnalisée.Vous pouvez réutiliser la dimension temporelle de la définition de base tant qu’elle appartient à la même table de données que la comparaison quotidienne personnalisée.

### Définir un calendrier personnalisé

Le calendrier doit être défini dans votre source de données et tous les champs du calendrier doivent provenir de la même table.Pour plus d’informations, consultez [Exigences en matière de source de données pour les définitions de métriques](#ds-requirement-calendar).

1. Sous Calendrier, sélectionnez Définir le calendrier.
2. Sélectionnez les champs de votre source de données qui définissent le calendrier personnalisé.

- Jour de l’année (type de données : nombre)
- Semaine de l’année (type de données : nombre)
- Mois de l’année (type de données : nombre)
- Nom du mois (type de données : chaîne)
- Trimestre (type de données : nombre)
- Année (type de données : nombre)
- Date de référence (type de données : date)

4. Sélectionnez Appliquer.

## Configurer les objectifs et les seuils de source de données

La configuration d’un objectif ou d’un seuil de source de données est facultative.Pour plus d’informations sur la structuration de votre source de données pour des objectifs et des seuils, consultez [Exigences en matière de source de données pour les définitions de métriques](#ds-requirement-goals).

Un objectif ou un seuil de source de données utilise un champ de votre source de données pour afficher des valeurs d’objectif ou de seuil dynamiques sur les métriques.Pour les objectifs, Tableau Pulse affiche la progression d’une métrique vers la valeur de l’objectif.Si l’insight Progression vers l’objectif est activé, vous voyez également si la métrique devrait atteindre l’objectif d’ici la fin de la période.Pour les seuils, Tableau Pulse indique où en est la métrique par rapport à la valeur de seuil.

Les objectifs ou les seuils de source de données apparaissent sur toutes les métriques basées sur une définition.La valeur de l’objectif ou du seuil est filtrée par les filtres appliqués à une métrique s’ils existe des données pour ce niveau de granularité.S’il n’existe pas de données pour des valeurs ou des dimensions spécifiques, Tableau Pulse affiche la valeur d’objectif ou de seuil pour le niveau de détail supérieur contenant ces données.Cette valeur d’objectif ou de seuil de niveau supérieur n’est pas nécessairement pertinente pour la métrique filtrée. Assurez-vous donc que votre source de données contient des données au niveau de granularité approprié.

1. Dans l’étape Objectif et seuil, sélectionnez Type.Vous pouvez configurer un objectif ou un seuil, mais pas les deux.
2. Dans Mesure, sélectionnez le champ de votre source de données à utiliser comme valeur d’objectif ou de seuil.
3. Les objectifs et les seuils de source de données héritent des filtres de définition de la définition principale, sauf si ces filtres ont été définis dans l’éditeur avancé.Si les filtres de définition n’ont pas été hérités, ajoutez les filtres appropriés.
4. Dans Agrégation, sélectionnez la manière dont les données sont agrégées pour les périodes supérieures à la granularité de l’objectif.
5. Dans Dimension temporelle, sélectionnez le champ à utiliser pour la série chronologique.
6. Dans Granularité minimum, sélectionnez le niveau de détail représenté par chaque ligne de la mesure.Les métriques avec des plages de temps inférieures à cette granularité n’affichent pas d’objectif ou de seuil.
7. Si vous définissez un seuil, dans Plage défavorable, sélectionnez si la plage défavorable se situe au-dessus ou en dessous du seuil.La plage défavorable s’affiche avec une trame de fond rouge sur le graphique de la métrique.Lorsque la valeur agrégée de la métrique entre dans cette plage, les abonnés reçoivent une alerte.Pour en savoir plus, consultez la rubrique [Recevoir des alertes Tableau Pulse](https://help.tableau.com/current/online/fr-fr/pulse_alerts.htm).
8. Pour modifier l’étiquette de l’objectif ou du seuil, sous Étiquette d’objectif personnalisée, saisissez un nom.Cette étiquette personnalisée apparaît sur l’indicateur de progression des objectifs, le graphique et les insights.

### Objectifs et seuils avancés

Pour configurer un objectif ou un seuil de source de données qui utilise des champs calculés, créez un objectif ou un seuil avancé.L’éditeur d’analytique avancée vous permet d’utiliser l’environnement familier de création de visualisations Tableau pour créer des calculs qui définissent votre objectif ou votre seuil.

Avec l’éditeur avancé, vous pouvez écrire des calculs à l’aide des champs de votre source de données, ou écrire des calculs définissant des valeurs numériques statiques pour des objectifs ou des seuils.Ces valeurs statiques apparaissent sur toutes les métriques basées sur la définition.Si vous définissez des valeurs statiques, vous pouvez utiliser des fonctions logiques pour définir la façon dont les valeurs correspondent à différentes conditions.Par exemple, utilisez les instructions « IF » pour définir les objectifs ou les seuils qui apparaissent pour des valeurs de filtre spécifiques.Pour plus d’informations sur la création de calculs logiques, consultez [Fonctions logiques](https://help.tableau.com/current/pro/desktop/fr-fr/functions_functions_logical.htm).

### Remplacement d’objectifs et de seuils manuels

Un objectif ou un seuil manuel est un numéro unique que toute personne disposant de l’autorisation nécessaire peut définir sur des métriques individuelles.Si quelqu’un définit un objectif ou un seuil manuel pour une métrique, cette valeur remplace l’objectif ou le seuil de source de données.Si le remplacement manuel est supprimé, l’objectif ou le seuil de source de données réapparaît.Pour en savoir plus sur les objectifs et les seuils manuels, consultez [Définir des objectifs et des seuils manuels avec Tableau Pulse](https://help.tableau.com/current/online/fr-fr/pulse_goals.htm).

## Configurer les insights

Dans l’onglet Insights, les champs sous Dimensions d’insights sont les mêmes champs que ceux que vous avez ajoutés en tant que filtres de métriques ajustables.Tableau Pulse utilise ces dimensions lors de la surveillance de vos données pour faire apparaître des informations pertinentes, comme indiqué dans l’aperçu des insights.

### Ajouter des liens de dimension

Une page de métrique affiche un graphique de répartition pour chaque dimension d’insight.Les liens de dimension que vous ajoutez apparaissent sur ce graphique de répartition ainsi que sur les graphiques à barres des insights de métriques.Les observateurs peuvent explorer les liens entre les dimensions en cliquant sur les barres du graphique.

1. Sous Liens de dimension, sélectionnez Ajouter un lien.
2. Pour Dimension, sélectionnez la dimension à laquelle ajouter le lien.Vous ne pouvez sélectionner que les dimensions que vous avez ajoutées en tant que filtres de métrique ajustables à l’étape Définition principale.En effet, les filtres de métriques ajustables déterminent les dimensions des insights pour les métriques.
3. Pour Texte, saisissez l’étiquette qui apparaîtra sur le graphique pour ce lien.Ce texte est identique pour tous les membres de dimension, choisissez donc une étiquette qui a du sens pour chaque membre.
4. Pour Lien, saisissez une URL qui commence par `https://`.Vous pouvez insérer jusqu’à trois dimensions sous forme de variables dans cette URL pour rendre le lien dynamique.
5. Sélectionnez Appliquer pour ajouter le lien.Vous pouvez ajouter jusqu’à 20 liens de dimension.

### Définir le sentiment

1. Dans La valeur qui augmente est, indiquez si le changement est neutre, favorable ou défavorable.Cette option contrôle la couleur de la valeur de changement : bleu pour neutre, vert pour favorable et rouge pour défavorable.Cela affecte également le langage utilisé dans les insights relatifs au changement.

### Activation ou désactivation des types d’insights

Vous pouvez sélectionner les insights qui s’afficheront pour les métriques en les activant ou en les désactivant.Pour une présentation des types d’insights et de la plate-forme Insights, consultez [Plate-forme Insights et types d’insights dans Tableau Pulse](https://help.tableau.com/current/online/fr-fr/pulse_insights_platform_insight_types.htm).

1. Sous Types d’insights, sélectionnez l'option Activer ou le menu …, puis sélectionnez Désactiver pour ajuster les types d’insights affichés.Survolez l’icône d’information pour lire une description de chaque type.

#### Métriques corrélées

Lorsque cet insight est activé, vous devez sélectionner jusqu’à cinq définitions de métriques qui peuvent être prises en compte pour la corrélation avec la métrique que vous définissez.L’insight des métriques corrélées n’apparaît que pour une métrique désignée comme candidate à la corrélation si le coefficient de corrélation entre deux métriques est supérieur ou égal à 0,7.En outre, la corrélation doit être trouvée dans la période couverte par la métrique ou sur laquelle vous posez la question, dans le cas de Tableau Agent dans Pulse.

1. Sélectionnez Ajouter des candidats.
2. Dans la boîte de dialogue Gérer les candidats de corrélation, sélectionnez les définitions de métriques pour lesquelles Tableau Pulse doit rechercher les corrélations.Essayez de sélectionner des définitions de métriques intéressantes qui n’ont pas déjà de relation causale évidente.
3. Sélectionnez Appliquer lorsque vous avez terminé.

#### Valeur atypique au niveau des enregistrements

Lorsqu’il est activé, cet insight nécessite une configuration supplémentaire.

1. Pour Identifiant de l'enregistrement, sélectionnez un champ de vos données qui possède une valeur unique pour chaque enregistrement, par exemple ID de commande.
2. Pour Nom de l'identifiant de l'enregistrement (facultatif), sélectionnez un champ de vos données dont le nom correspond à l'identifiant de l'enregistrement, par exemple Nom de la commande.
3. Pour Singulier et Pluriel (facultatif), ajoutez des noms pour les enregistrements tels qu'ils doivent apparaître dans le texte des insights, par exemple Commande et Commandes.

## Configurer la gouvernance

Les paramètres de gouvernance pour une définition de métrique sont facultatifs.

### Certifier la définition

Les métriques basées sur des définitions certifiées affichent un badge qui indique leur état fiable et recommandé.Certifiez une métrique pour indiquer aux autres utilisateurs qu’ils peuvent s’appuyer sur ces données pour prendre des décisions métier.

1. Sous Approbation, activez le bouton-bascule Définition certifiée.

Pour certifier une définition de métrique, vous devez disposer de la capacité d’autorisation Créer des définitions de métriques pour la source de données à laquelle la définition est connectée.La certification d’une définition de métrique est une action distincte de la certification d’une source de données, et la certification de source de données n’apparaît pas sur les métriques.Pour en savoir plus sur les sources de données certifiées, consultez [Utiliser la certification pour aider les utilisateurs à trouver des données fiables](https://help.tableau.com/current/online/fr-fr/datasource_certified.htm).

### Limiter la modification des définitions ainsi que des objectifs et seuils manuels

Par défaut, tout utilisateur disposant du rôle sur le site approprié peut modifier ou supprimer une définition de métrique.Tous les utilisateurs peuvent définir, modifier ou supprimer des objectifs ou des seuils manuels pour les métriques basées sur cette définition.Vous pouvez limiter ces actions à des utilisateurs et des groupes spécifiques.Les administrateurs Tableau ont toujours l’autorisation de modifier parce que leur rôle sur le site leur en donne l’accès.

Les utilisateurs disposant d’un rôle sur le site Creator, Administrateur de site - Explorer ou Explorer (peut publier) peuvent modifier des définitions de métrique.Si vous accordez un accès Viewer pour modifier une définition, cet utilisateur ne pourra pas modifier la définition, car son rôle sur le site ne l’y autorise pas.La possibilité de modifier des objectifs et des seuils manuels n’est pas limitée par le rôle sur le site.

1. Sous Modifier la définition ou Modifier les objectifs et les seuils manuels, sélectionnez Tout le monde peut apporter des modifications.
2. Sélectionnez le bouton bascule Restreindre la modification.
3. Entrez les utilisateurs et les groupes à ajouter en tant qu'éditeurs.
4. Sélectionnez Ajouter.
5. Fermez la boîte de dialogue Gérer les éditeurs.

### Enregistrer la définition de la métrique

1. Vérifiez que les aperçus des métriques et des insights se présentent comme prévu, puis sélectionnez Enregistrer la définition.

Tableau Pulse crée la définition ainsi que la métrique initiale basée sur cette définition, sans appliquer aucun filtre de métrique ajustable.Vous pouvez retrouver votre définition dans l’onglet Parcourir les métriques de la page d’accueil de Tableau Pulse.

## Créer des métriques

Après avoir créé votre définition de métrique, vous êtes dirigé vers la métrique initiale correspondant à cette définition.Cette page est la page d’exploration des insights de cette métrique.Vous pouvez y voir des insights basés sur les dimensions que vous sélectionnez et vous pouvez créer d’autres métriques en ajustant les filtres.

1. Dans une métrique basée sur votre définition, sélectionnez Filtre.Les étiquettes de filtre deviennent interactives.
2. Sélectionnez les boutons pour modifier les options temporelles et de filtre.
3. Sélectionnez le bouton de coche.Si une métrique associée à cette combinaison de filtres n’existe pas encore, Tableau Pulse en crée une.

Pour savoir comment les Viewers interagissent avec ces métriques, consultez [Explorer les métriques avec Tableau Pulse](https://help.tableau.com/current/online/fr-fr/pulse_explore_metrics.htm).

### Pourquoi le graphique d’une métrique est-il incomplet ?

La création de métriques avec des périodes différentes peut révéler des problèmes avec vos données.S’il manque des données pour la période couverte par le graphique, la valeur de la métrique ou la plage attendue peut sembler incomplète.

#### La valeur de métrique est incomplète ou manquante

Une valeur de métrique incomplète peut indiquer un problème avec les données. Ce peut aussi être une conséquence normale de la période couverte par le graphique.Au début de la période pour une métrique de la période jusqu’à ce jour, le graphique ne montre qu’un seul point de données.Si vous préférez voir les données les plus récentes sur 7, 30 ou 90 jours, filtrez pour afficher une fenêtre de temps glissante.S’il n’y a pas de données pour la période actuelle mais qu’il y a des données pour les périodes précédentes, la source de données à laquelle la métrique est connectée peut être actualisée avec un retard.Vous pouvez définir un décalage de date pour tenir compte de ce retard.

#### La plage attendue est incomplète

La plage attendue apparaît pour les points du graphique qui contiennent des données.Sur les graphiques non cumulés, la valeur de métrique et la plage attendue sont toutes deux absentes pour les points sans données.Pour les métriques qui affichent un total cumulé, s’il existe des données pour au moins deux points de la période, le graphique affiche une ligne cumulée pour la valeur de métrique, mais les points sans données n’ont pas de plage attendue.

Pour les métriques avec une période de trimestre jusqu’à ce jour, il peut arriver que le trimestre commence au milieu d’une semaine.Si la première semaine du trimestre est une semaine partielle, aucune plage attendue n’est affichée pour cette semaine.

## Gérer les abonnés

Pour des informations sur l’ajout et la suppression d’abonnés dans les métriques, consultez [Suivre les métriques et gérer les abonnés dans Tableau Pulse](https://help.tableau.com/current/online/fr-fr/pulse_manage_followers.htm).

## Modifier une définition de métrique

Si votre source de données change et que les métriques basées dessus ne fonctionnent plus, modifiez la définition de la métrique pour tenir compte de ces modifications.Toute modification que vous apportez à la définition affectera toutes les métriques basées dessus.

1. Ouvrez une métrique basée sur la définition que vous souhaitez modifier.
2. Sélectionnez le menu Actions, puis Modifier la définition.
    
    ![Bouton Modifier la définition](/tableau/current/fr-fr/online/fr-fr/Img/pulse_edit_definition.png)

### Comment la modification d’une définition affecte les métriques et les objectifs

Lorsque vous modifiez une définition, vos modifications peuvent affecter les métriques basées sur la définition ainsi que les objectifs basés sur ces métriques.

<table class="table--plain"><tbody><tr><th>Champ modifié</th><th>Fonctionnalité affectée</th><th>Incidence</th></tr><tr><td>Filtres de définition, filtres de métriques ajustables</td><td>Métriques</td><td>Si vous supprimez un filtre de métrique ajustable ou ajoutez un filtre de définition qui exclut une valeur utilisée dans un filtre de métrique, les métriques utilisant ce filtre ne sont pas supprimées.Les abonnés existants d’une métrique affectée peuvent ajuster le filtre et ajouter d’autres abonnés.Cependant, les utilisateurs qui ne sont pas déjà abonnés ne peuvent pas suivre cette métrique par eux-mêmes.<p>Pour que les utilisateurs ne voient plus les métriques basées sur les filtres éliminés, supprimez les abonnés de ces métriques.Sinon, si vous souhaitez supprimer toutes les métriques associées à une définition, supprimez la définition.</p></td></tr></tbody></table>

## Cloner une définition de métrique

Si vous avez besoin de créer plusieurs définitions de métriques similaires, clonez une définition existante.Le clonage d’une définition de métrique copie l’ensemble de la configuration de la définition d’origine, à l’exception de l’étape de gouvernance.Étant donné que vous ne pouvez pas avoir deux définitions de métriques identiques dans Tableau Pulse, vous devez ajuster la définition clonée avant de l’enregistrer.

1. Dans la page d’une définition de métrique, sélectionnez Cloner une définition.Vous pouvez également sélectionner Cloner la définition dans le menu Actions (⋯) de la page d’exploration des insights d’une métrique.
2. À l’étape Définition principale, modifiez au moins un des filtres ajustables de métrique, de mesure, d’agrégation ou de dimension temporelle.
3. Passez en revue les autres étapes et apportez les ajustements nécessaires.
4. Sélectionnez Enregistrer.Une définition clonée ne persiste pas tant que vous ne l’avez pas enregistrée.

## Supprimer une définition de métrique

La suppression d’une définition de métrique supprime également toutes les métriques qui sont basées dessus.

1. Dans la page d’accueil de Tableau Pulse, sélectionnez l’onglet Parcourir les métriques.
2. Dans la définition de métrique que vous souhaitez supprimer, sélectionnez le menu d’actions (...), puis sélectionnez Supprimer.

## Ajouter des métriques aux tableaux de bord et créer des métriques à partir de tableaux de bord

Pour plus d’informations sur l’objet de tableau de bord Métrique Pulse et pour obtenir des recommandations de métriques basées sur les données de tableau de bord, consultez [Utiliser les métriques et les tableaux de bord Tableau Pulse](https://help.tableau.com/current/online/fr-fr/pulse_dashboard.htm).

## Intégrer des métriques

Vous pouvez utiliser l’API Embedding pour intégrer des métriques Tableau Pulse dans des pages Web.Pour en savoir plus, consultez la rubrique [Intégrer Tableau Pulse](https://help.tableau.com/current/api/embedding_api/fr-fr/docs/embedding_api_pulse.html).