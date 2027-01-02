---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7aef4fac31c7e42a051666afd5317038a361f757583654910535171851c0723d
title: Créer des métriques avec Tableau Pulse
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/pulse_create_metrics.md
canonical_url: https://help.tableau.com/current/online/fr-ca/pulse_create_metrics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6b16f7dc31f160c3fa1c1b2318d58a9aa9860f1f8adcdedfbcbb7cb5b706d05c
description: Create metric definitions and metrics in Tableau Pulse.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Créer des métriques avec Tableau Pulse

Tableau Pulse présente des découvertes sur vos données en fonction des métriques que vous définissez. Une fois que vous avez créé une métrique, vous pouvez ajouter des membres de votre organisation en tant qu’abonnés, et ils recevront régulièrement un courriel ou une synthèse Slack de leurs données. Cette synthèse présente les tendances, les valeurs atypiques et d’autres modifications, ce qui permet aux abonnés de se tenir au courant des données pertinentes pour leur travail. Pour en savoir plus sur les données, ces utilisateurs peuvent étudier une métrique sur Tableau Cloud et visualiser comment les différents facteurs contribuent aux variations des données. Ces découvertes leur permettent de prendre des décisions basées sur les données, sans qu’ils aient besoin d’effectuer une analyse complexe dans Tableau.

![Page d’accueil de Pulse](/tableau/current/fr-ca/online/fr-ca/Img/pulse_home.png)

## Définitions des métriques et métriques

Chaque métrique dans Tableau Pulse est soutenue par une définition de la métrique. Les utilisateurs Viewer interagissent avec les métriques. Les définitions des métriques précisent les métadonnées de base de ces métriques.

![Relation parent-enfant entre les définitions et les métriques](/tableau/current/fr-ca/online/fr-ca/Img/pulse_metric_definition_diagram.png)

**Les définitions de métriques** désignent l’ensemble des métadonnées servant de source unique et fiable pour toutes les métriques qui s’y rapportent. Défini par un utilisateur avec un rôle sur le site Creator, Administrateur de site - Explorer ou Explorer (peut publier). Le tableau suivant donne un exemple des métadonnées illustrées dans la définition d’une métrique.

<table class="table--plain"><caption>Définition de la métrique pour les ventes en hypermarché</caption><tbody><tr><th>Champ de la définition</th><th>Exemple de valeur</th></tr><tr><td>Nom</td><td>Ventes en hypermarché</td></tr><tr><td>Mesure et agrégation</td><td>Somme des ventes</td></tr><tr><td>Dimension temporelle</td><td>Date de commande</td></tr><tr><td>Comparativement à</td><td>Année précédente</td></tr><tr><td>Filtres de métriques ajustables</td><td>Zone géographique, Catégorie</td></tr><tr><td>Format de nombre</td><td>Devise</td></tr><tr><td>Mesure d’objectif de la source de données</td><td>Objectif de vente</td></tr><tr><td>Granularité de la mesure d’objectif</td><td>Tous les jours</td></tr><tr><td>La hausse de la valeur est</td><td>Favorable</td></tr></tbody></table>

**Les métriques** sont des objets interactifs qui précèdent une définition. Créé lorsque les utilisateurs ajustent les filtres ou les options d’heure, ce qui signifie que plusieurs métriques peuvent être basées sur une définition. Les utilisateurs suivent et explorent les métriques pour obtenir des enseignements. Les tableaux suivants donnent un exemple des options configurées pour les métriques. Ces options sont surimposées à la valeur de base indiquée par la définition de la métrique.

<table class="table--plain"><caption>Métrique pour les ventes en hypermarché&nbsp;–&nbsp;Technologie</caption><tbody><tr><th>Option de la métrique</th><th>Exemple de valeur</th></tr><tr><td>Période</td><td>Trimestre en cours</td></tr><tr><td>Filtres</td><td>Catégorie&nbsp;: Technologie</td></tr><tr><td>Objectif manuel</td><td>80K</td></tr></tbody></table>

<table class="table--plain"><caption><p>&nbsp;</p><p>Métrique pour les ventes en hypermarché&nbsp;–&nbsp;Fournitures de bureau</p></caption><tbody><tr><th>Option de la métrique</th><th>Exemple de valeur</th></tr><tr><td>Période</td><td>Exercice en cours</td></tr><tr><td>Filtres</td><td>Catégorie&nbsp;: Fournitures de bureau</td></tr><tr><td>Objectif manuel</td><td>200K</td></tr></tbody></table>

Pour vous initier à Tableau Pulse, créez une définition de métrique qui illustre bien la valeur de base que vous souhaitez suivre. Au niveau le plus basique, cette valeur est une mesure agrégée suivie à partir d’une dimension temporelle. La définition précise également des options telles que les dimensions que les utilisateurs Viewer peuvent filtrer, la manière dont la valeur est mise en forme et les types de découvertes affichées.

Lorsque vous créez cette définition, Tableau crée automatiquement une métrique initiale et vous dirige vers la page de cette métrique. La métrique initiale créée pour une définition ne comporte aucun filtre, mais chaque fois que vous ou un autre membre de votre organisation modifiez les filtres de la métrique ou l’option d’heure d’une nouvelle manière, Tableau Pulse crée une autre métrique.

Les membres de votre organisation suivent les métriques, et non leurs définitions. En suivant individuellement les métriques, ils obtiennent des enseignements spécifiques aux dimensions qui leur importent. La définition existe pour vous permettre de gérer les données des métriques à partir d’un seul objet parent. Si un champ de votre source de données change, vous pouvez mettre à jour la définition pour refléter cette modification, et toutes les métriques basées sur cette définition refléteront également ladite modification.

Supposons que vous soyez membre d’une organisation de ventes et que cette organisation ait besoin de suivre les métriques sur différents territoires et gammes de produits. Dans Tableau Pulse, vous devez créer une définition de métrique qui inclut la valeur de base de la somme des ventes quotidiennes avec des filtres de métriques ajustables pour la zone géographique et la gamme de produits. Ensuite, vous devez créer des métriques pour chaque zone géographique et gamme de produits. Enfin, vous pouvez ajouter des membres de votre organisation en tant qu’abonnés pour les métriques qui couvrent les lieux et les produits qu’ils vendent.

## Ce qui rend Tableau Pulse différent

Tableau Pulse présente une manière simplifiée pour créer des définitions de métriques, de sorte qu’avec seulement quelques sélections, vous pouvez créer une définition qui nécessiterait normalement des calculs complexes dans le cadre de la création traditionnelle de visualisations Tableau. Les membres de votre organisation utilisent cette définition de métrique comme un point de départ pour adapter les métriques à leurs besoins, en découpant les données en fonction de plusieurs dimensions ou options d’heure. Les découvertes sur ces métriques étant envoyées directement aux abonnés, vos collègues obtiennent les données dont ils ont besoin dans le cadre de leur travail.

Avec Tableau Pulse, les utilisateurs ont un accès simple et en libre-service pour faire une exploration guidée des données. Ils peuvent présenter des propositions de questions pour savoir comment les différentes dimensions affectent les données. Cette exploration guidée complète l’analyse de forme plus libre possible grâce à l’expérience traditionnelle de création de visualisations Tableau, et permet aux utilisateurs qui ne maîtrisent pas l’analyse Tableau de comprendre leurs données.

![Questions et réponses sur les données des métriques](/tableau/current/fr-ca/online/fr-ca/Img/pulse_qa.png)

Bien que certaines parties de Tableau Pulse soient similaires à d’autres fonctionnalités de Tableau, Tableau Pulse propose une expérience simplifiée en combinant métriques et connaissances. En février 2024, avec le lancement de Tableau Pulse, Parlez aux données et l’ancienne fonctionnalité Métriques de Tableau ont été retirés. À l’instar de Parlez aux données, Tableau Pulse vous permet de poser des questions sur vos données, afin de comprendre le pourquoi et le comment des chiffres que vous voyez. Tableau Pulse vous permet également de créer et de suivre des métriques, à l’instar de l’ancienne fonctionnalité Métriques, mais les métriques Tableau Pulse ne sont pas autonomes. Ces métriques constituent une source de découvertes sur vos données.

## Source de données requises pour les définitions des métriques

Vous créez une définition de métrique en vous connectant à une source de données publiée. Pour plus d’informations sur la manière de structurer cette source de données, consultez [Configurer vos données pour Tableau Pulse](https://help.tableau.com/current/online/fr-ca/pulse_data_source_requirements.htm).

## Configurer la définition de base

Après avoir vérifié que votre source de données fonctionne avec Tableau Pulse, vous êtes prêt à créer votre définition. L’éditeur de définition est optimisé pour les grands écrans. Vous devez donc créer votre définition à l’aide d’un ordinateur de bureau ou portable plutôt que d’un appareil mobile.

Pour créer des définitions de métriques, vous devez disposer d’un rôle sur le site Creator, Administrateur de site - Explorer ou Explorer (peut publier) sur Tableau Cloud. Avec un rôle sur le site Viewer, vous pouvez suivre les métriques et générer des enseignements, mais vous ne pouvez pas créer de définitions de métriques.

1. Sur la page d’accueil de Tableau Pulse, sélectionnez Nouvelle définition de métrique.
2. Sélectionnez une source de données à laquelle vous connecter, puis sélectionnez Connexion.
3. Pour le Nom, entrez un nom qui n’est pas utilisé par d’autres définitions de métriques.
    
    Ce nom apparaît sur toutes les métriques basées sur la définition, choisissez donc un nom facile à comprendre par des tiers.
4. Pour la Description (facultatif), fournissez quelques précisions pour aider les autres à donner un sens aux données.
    
    La description apparaît sur la page des définitions. Sur la page d’exploration des découvertes de chaque métrique, la description s’affiche lorsque les utilisateurs sélectionnent l’icône d’information.
5. Pour Liens (facultatif), ajoutez jusqu’à cinq liens. Ces liens apparaissent sur la page Exploration des connaissances d’une métrique. Les liens doivent commencer par `https://`.
6. Pour Balises, ajoutez jusqu’à 10 balises. Vous pouvez réutiliser les balises qui existent pour d’autres contenus Tableau ou en créer de nouvelles. Ces balises apparaissent sur la définition de métrique et sur toutes les métriques basées sur cette définition. Sur la page d’accueil de Tableau Pulse, les utilisateurs peuvent trier les métriques suivies et filtrer les définitions de métriques par balise.

### Définir la valeur de la métrique

1. Pour la Mesure, sélectionnez le champ que vous souhaitez suivre.
    
    Vous pouvez sélectionner une mesure ou une dimension, mais les dimensions doivent être agrégées sous la forme d’un nombre ou d’un total (distinct) afin d’obtenir une mesure qui peut être suivie.
2. Pour l’Agrégation, sélectionnez la manière dont Tableau Pulse doit agréger le champ que vous suivez.
    
    Si vous avez besoin d’une agrégation plus complexe, consultez la section [Créer une définition avancée](#advanced).
3. Pour connaître la temporalité, sélectionnez Dans le temps ou Dernier point dans le temps.
    
    Le paramètre de temporalité permet de choisir si la valeur de la métrique et celle des points sur un graphique de métrique sont cumulées au cours de la période, ou de choisir une valeur ponctuelle à la date la plus récente. Par exemple, prenons une métrique couvrant la période Mois en cours, avec une temporalité dans le temps. Le 15 du mois, cette métrique affichera une valeur cumulée pour les jours 1 à 15. Pour cette même métrique, si on utilise une temporalité Point dans le temps, la valeur affichée reflètera les données telles qu’elles apparaissent le 15.
    
    Ce paramètre affecte également les options disponibles pour le paramètre Afficher les valeurs courantes du graphique sparkline. Les métriques avec une temporalité Point dans le temps présentent toujours un graphique non cumulatif. Non seulement le graphique global est non cumulatif, mais dans le cas d’une temporalité Point dans le temps, chaque point du graphique de la métrique affiche la valeur de la date la plus récente de la période couverte par ce point. Donc, pour un graphique où chaque point représente une semaine de données, la valeur concerne la dernière date de cette semaine.
4. Pour Afficher les valeurs courantes du graphique sparkline sous, indiquez si vous souhaitez que les points du graphique de métriques s’affichent sous forme de total cumulé ou de valeurs non cumulatives.
    
    Ce paramètre s’applique au graphique sparkline, au graphique linéaire de la présentation et aux découvertes concernées. Dans le cas des métriques qui représentent des sommes, la valeur actuelle qui apparaît en haut de la métrique sera toujours un total cumulé pour la période que vous suivez.
5. Pour les Filtres de définition (facultatif), sélectionnez des valeurs pour limiter les données des métriques.
    
    Les filtres de définition affectent les données de toutes les métriques basées sur la définition et ne peuvent pas être ajustés par l’utilisateur Viewer. Les champs ajoutés en tant que filtres de définition changent la signification de la définition. Par exemple, un filtre de définition peut exclure les commandes retournées pour définir les ventes nettes. Si vous souhaitez simplement utiliser un champ pour segmenter les données, ajoutez un filtre de métriques ajustable, disponible dans la section Options. Pour plus d’informations, consultez [Définir les options des métriques](#options).
6. Pour la Dimension temporelle, sélectionnez le champ pour définir la série temporelle. En mars 2025, les paramètres d’heure avancés ont été déplacés vers l’étape Heure. Pour configurer ces options, consultez [Configurer les paramètres de l’heure](#time-settings).

#### Comment les calendriers fiscaux fonctionnent avec les métriques

Si votre dimension temporelle est configurée pour utiliser un calendrier fiscal, Tableau Pulse utilise ce calendrier. Les métriques basées sur une définition utilisant un calendrier fiscal affichent les exercices financiers et les trimestres fiscaux dans des graphiques et des aperçu de connaissances. Lorsque vous créez une définition, le premier mois de l’exercice financier est répertorié dans le champ de dimension temporelle, s’il a été configuré. Vous ne pouvez pas ajuster le calendrier fiscal dans Tableau Pulse. Pour le changer, modifiez la source de données utilisée par la définition. Pour plus d’information, consultez [Dates fiscales](https://help.tableau.com/current/pro/desktop/fr-ca/dates_fiscal.htm).

#### Créer une définition avancée

Si vous préférez la souplesse offerte par l’environnement traditionnel de création de visualisations Tableau, ou si vous devez créer des champs calculés, utilisez l’éditeur d’analytique avancé. L’utilisation de l’éditeur d’analytique avancée est facultative.

1. Dans le volet Définition, sélectionnez Créer une définition avancée.
2. Ajoutez des champs aux étagères mesure, dimension temporelle et filtres.
    
    Seuls les champs que vous ajoutez à ces étagères sont sauvegardés par l’éditeur, y compris les champs calculés. Les modifications du format de nombre, les ajustements de granularité ou les calculs de table appliqués sur ces champs dans l’éditeur avancé ne sont pas reportés. Utilisez plutôt les paramètres de définition pour définir une [granularité temporelle minimale](#minimum-time) ou [changer le format de nombre](#number-format).
3. Sélectionnez Appliquer.
    
    Les champs que vous avez ajoutés dans l’éditeur remplacent les champs équivalents dans le volet Définition. Pour modifier ces champs, ouvrez à nouveau l’éditeur. Vous ne pouvez pas modifier les champs configurés dans l’éditeur d’analytique avancé du volet Définition.

### Définir les options des métriques

1. Pour les Filtres de métriques ajustables, ajoutez au moins une option.
    
    Ces options de filtre apparaissent sur les métriques et permettent aux utilisateurs d’adapter les données à leurs besoins. L’utilisation des filtres permet de créer des métriques supplémentaires à partir d’une définition. Les 20 premiers champs que vous ajoutez en tant que filtres de métriques ajustables déterminent également les dimensions utilisées pour générer des aperçus sur les données. Si vous ajoutez plus de 20 champs, ces options apparaissent toujours sous forme de filtres, mais elles ne seront plus utilisées pour générer des aperçus ni disponibles comme options de répartition.
2. Pour le Format de nombre, vous pouvez préciser les unités personnalisées à afficher pour la valeur, ou vous pouvez définir la valeur à afficher sous forme de devise ou de pourcentage.
3. Pour Nombre de décimales, sélectionnez le nombre de décimales à afficher pour les valeurs des métriques. Par défaut, Tableau Pulse détermine automatiquement le nombre de décimales à afficher. À mesure que les nombres augmentent, Tableau Pulse affiche moins de décimales.

## Configurer les paramètres de l’heure

Les paramètres de l’heure sont facultatifs. Ils vous permettent d’ajuster les séries chronologiques et les comparaisons des métriques afin qu’elles correspondent à vos données.

### Définir un décalage de date

Un décalage de date modifie la fin de la série chronologique d’une métrique d’aujourd’hui à un jour dans le passé. Un décalage est utile si les données de la source de données de votre métrique apparaissent avec du retard. Sinon, s’il n’y a pas de données pour la fin de la série chronologique, une métrique affiche une valeur nulle.

Il existe deux types de décalages : fixe et dynamique. Un décalage fixe décale la fin de la série chronologique d’un nombre de jours spécifique. Une métrique avec un décalage fixe de 2 jours affiche la période « Il y a 2 jours » au lieu de « Aujourd’hui ».

Un décalage de date dynamique s’ajuste automatiquement pour afficher la date la plus récente présentant des données au lieu d’afficher « Aujourd’hui ». Par conséquent, si la source de données ne se met pas à jour pendant plusieurs jours, le décalage augmente pour continuer à afficher la date la plus récente comportant des données.

1. Pour le décalage de date, sélectionnez Fixe ou Dynamique.
2. Pour un décalage fixe, entrez le nombre de jours de décalage de la série chronologique.

#### Écrire des champs calculés qui fonctionnent avec des décalages dynamiques

Si la mesure d’une définition de métrique utilise un calcul pour agréger plusieurs champs, si l’un de ces champs a une valeur nulle pour une date, la valeur agrégée pour cette date sera nulle. Un décalage dynamique ignore les dates qui ont une valeur nulle pour trouver la date la plus récente comportant des données.

Pour vous assurer que Tableau Pulse n’ignore pas de dates qui contiennent des données, utilisez une instruction « IF » dans le calcul pour identifier les dates qui ont au moins un champ non null, puis appliquez la fonction ZN (zéro si null). La fonction ZN transforme les valeurs nulles en zéros afin qu’elles puissent être agrégées avec les autres champs contenant des données, et le décalage dynamique identifie alors cette date comme contenant des données. Pour plus d’informations sur ces fonctions, consultez [Fonctions de nombre (ZN)](https://help.tableau.com/current/pro/desktop/fr-ca/functions_functions_number.htm#zn) et [Fonctions logiques (IF).](https://help.tableau.com/current/pro/desktop/fr-ca/functions_functions_logical.htm#if)

### Définir la granularité minimale

Ce paramètre contrôle la granularité minimale des options de temps disponibles lorsque les utilisateurs filtrent les métriques. De cette façon, les utilisateurs ne peuvent pas sélectionner des options qui ne contiennent aucune donnée.

1. Pour la Granularité temporelle minimale, sélectionnez une granularité plus grande si des unités plus petites comme le jour ou la semaine n’ont aucun sens dans le contexte de vos données.

### Personnaliser la comparaison

1. Pour Comparaison temporelle > Principale, sélectionnez Période précédente pour effectuer une comparaison avec l’année, le trimestre, le mois, la semaine, le jour précédent, ou sélectionnez Année précédente pour effectuer une comparaison avec la même plage de temps il y a un an. La comparaison temporelle principale est affichée dans les synthèses et les aperçus ainsi que sur la carte de présentation des métriques.
2. Pour Comparaison temporelle > Secondaire, si vous ne souhaitez pas que les métriques affichent une comparaison secondaire, sélectionnez Aucune. La comparaison secondaire apparaît en plus de la comparaison principale sur la page Exploration des connaissances d’une métrique.

#### Définir une comparaison quotidienne personnalisée

Une comparaison quotidienne personnalisée vous permet de remplacer la comparaison standard pour les métriques dont la plage de temps est « Aujourd’hui » ou « Hier ». Une comparaison personnalisée nécessite deux champs dans votre source de données : la comparaison quotidienne personnalisée et la date de référence. La date de référence définit les dates affichant une comparaison personnalisée, et la comparaison quotidienne personnalisée fournit les dates alternatives. Les champs de la date de référence et de la comparaison quotidienne personnalisée doivent appartenir à la même table dans la source de données.

Utilisez ce paramètre pour comparer les événements qui ne tombent pas à la même date chaque année. Par exemple, vous pouvez comparer le Vendredi fou de cette année au Vendredi fou de l’année dernière. En l’absence d’une comparaison personnalisée, une métrique présentant des données pour le 28 novembre 2025 affiche une comparaison avec le 28 novembre 2024. Avec une comparaison personnalisée, vous pouvez spécifier une date de comparaison quotidienne du 29 novembre 2024 pour la date de référence du 28 novembre 2025. De cette façon, Tableau Pulse compare les données de vente pour le même événement.

1. Pour Comparaison quotidienne personnalisée, sélectionnez un champ de date. Ce champ contient les dates alternatives pour la comparaison quotidienne.
2. Dans Date de référence, sélectionnez un champ de date. Ce champ détermine les dates qui affichent une comparaison personnalisée. Vous pouvez réutiliser la dimension temporelle de la définition de base tant qu’elle appartient à la même table de données que la comparaison quotidienne personnalisée.

### Définir un calendrier personnalisé

Le calendrier doit être défini dans votre source de données et tous les champs du calendrier doivent provenir de la même table. Pour plus d’informations, voir [Source de données requises pour les définitions des métriques](#ds-requirement-calendar).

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

## Configure les objectifs et les seuils de la source de données

La configuration d’un objectif ou d’un seuil de la source de données est facultative. Pour plus d’informations sur la structuration des objectifs et des seuils de votre source de données, consultez [Source de données requises pour les définitions des métriques](#ds-requirement-goals).

Un objectif ou un seuil de la source de données utilise un champ de votre source de données pour afficher des valeurs d’objectif ou de seuil dynamiques sur les métriques. Pour les objectifs, Tableau Pulse affiche l’avancement d’une métrique par rapport à sa valeur cible. Si la progression vers objectif est activée, vous voyez également si la métrique est susceptible d’atteindre l’objectif d’ici la fin de la période. Pour les seuils, Tableau Pulse affiche l’écart entre la métrique et la valeur seuil.

Les objectifs ou les seuils de la source de données s’affichent sur toutes les métriques basées sur une définition. La valeur d’objectif ou de seuil est filtrée selon les filtres appliqués à une métrique, si des données existent pour ce niveau de granularité. Si aucune donnée n’existe pour des valeurs ou des dimensions spécifiques, Tableau Pulse affiche la valeur d’objectif ou de seuil avec un niveau de détail supérieur. Cette valeur d’objectif ou de seuil de niveau supérieur pourrait ne pas être pertinente pour la métrique filtrée. Vérifiez que votre source de données présente une granularité appropriée des données.

1. Dans l’étape Objectif et seuil, sélectionnez le Type. Vous pouvez configurer un objectif ou un seuil, mais pas les deux.
2. Pour Mesure, sélectionnez le champ de votre source de données qui sera utilisé comme valeur d’objectif ou de seuil.
3. Les objectifs et les seuils de la source de données héritent des filtres de définition de base, sauf si ces filtres ont été configurés dans l’éditeur avancé. Si les filtres de définition n’ont pas été hérités, ajoutez les filtres appropriés.
4. Pour Agrégation, sélectionnez la manière dont les données sont agrégées pour des périodes de temps supérieures à la granularité de l’objectif.
5. Pour Dimension temporelle, sélectionnez le champ à utiliser pour la série chronologique.
6. Pour Granularité minimum, sélectionnez le niveau de détail représenté par chaque ligne de la mesure. Les métriques avec des plages temporelles plus petites que cette granularité n’affichent pas d’objectif ou de seuil.
7. Si vous définissez un seuil, précisez pour la plage défavorable, si les valeurs au-dessus ou en dessous du seuil sont défavorables. La plage défavorable est grisée en rouge sur le graphique de la métrique. Lorsque la valeur agrégée de la métrique franchit cette plage, les abonnés reçoivent une alerte. Pour plus d’informations, consultez [Recevoir des alertes Tableau Pulse](https://help.tableau.com/current/online/fr-ca/pulse_alerts.htm).
8. Pour modifier l’étiquette de l’objectif ou du seuil, sous Étiquette d’objectif personnalisée, entrez un nom. Cette étiquette personnalisée s’affiche sur l’indicateur de progression des objectifs, dans le graphique et dans les connaissances.

### Objectifs et seuils avancés

Pour configurer un objectif ou un seuil de la source de données qui utilise des champs calculés, créez un objectif ou un seuil avancé. L’éditeur d’analytique avancée vous permet d’utiliser l’environnement familier de création de visualisations Tableau pour créer des calculs définissant votre objectif ou votre seuil.

L’éditeur avancé permet de créer des calculs utilisant des champs de votre source de données, ou de créer des calculs qui définissent des valeurs numériques statiques pour des objectifs ou des seuils. Ces valeurs statiques s’affichent sur toutes les métriques basées sur la définition. Pour des valeurs statiques, vous pouvez utiliser des fonctions logiques pour définir comment ces valeurs s’appliquent à différentes conditions. Par exemple, utilisez les instructions IF pour définir les objectifs ou les seuils qui s’appliquent à des valeurs de filtre spécifiques. Pour plus d’informations sur la création de calculs logiques, consultez [Fonctions logiques](https://help.tableau.com/current/pro/desktop/fr-ca/functions_functions_logical.htm).

### Remplacements manuels d’objectifs et de seuils

Un objectif ou seuil manuel est un nombre unique que tout utilisateur autorisé peut définir pour une métrique spécifique. Si un utilisateur définit un objectif ou un seuil manuel pour une métrique, cette valeur remplace tout objectif ou seuil de la source de données. Si le remplacement manuel est supprimé, l’objectif ou le seuil de la source de données réapparaît. Pour en savoir plus sur les objectifs et les seuils manuels, consultez [Définir des objectifs et des seuils manuels avec Tableau Pulse](https://help.tableau.com/current/online/fr-ca/pulse_goals.htm).

## Configurer les aperçus

Dans l’onglet Connaissances, les champs sous Dimensions des connaissances sont les mêmes que ceux que vous avez ajoutés comme filtres de métriques ajustables. Tableau Pulse utilise ces dimensions lors de la surveillance de vos données afin d’en tirer des découvertes pertinentes, comme le montre l’aperçu des découvertes.

### Ajouter des liens aux dimensions

Une page de métrique affiche un graphique de ventilation pour chaque dimension de connaissance. Les liens que vous ajoutez aux dimensions apparaissent sur ce graphique de ventilation ainsi que sur les graphiques à barres pour les connaissances sur les métriques. Les utilisateurs de type Viewer peuvent explorer les liens des dimensions en cliquant sur les barres du graphique.

1. Sous Liens de dimension, sélectionnez Ajouter un lien.
2. Pour Dimension, sélectionnez la dimension à laquelle vous souhaitez ajouter le lien. Vous ne pouvez sélectionner que les dimensions que vous avez ajoutées en tant que filtres de métriques ajustables lors de la définition de base. En effet, les filtres de métriques ajustables déterminent les dimensions des connaissances pour les métriques.
3. Pour le Texte, saisissez l’étiquette qui apparaîtra sur le graphique pour ce lien. Ce texte est le même pour tous les membres de dimension. Choisissez donc une étiquette qui est pertinente pour l’ensemble des membres.
4. Pour le Lien, entrez une URL qui commence par `https://`. Vous pouvez insérer jusqu’à trois dimensions en tant que variables dans cette URL pour rendre le lien dynamique.
5. Sélectionnez Appliquer pour ajouter le lien. Vous pouvez ajouter jusqu’à 20 liens de dimension.

### Définir le sentiment

1. Pour La hausse de la valeur est, indiquez si la modification est neutre, favorable ou défavorable. Cette option contrôle la couleur de la valeur de la modification : bleu pour neutre, vert pour favorable et rouge pour défavorable. Elle affecte également le langage utilisé dans les découvertes qui font référence à la modification.

### Activer ou désactiver les types de connaissances

Vous pouvez sélectionner les connaissances qui s’affichent pour les métriques en les activant ou en les désactivant. Pour une vue d’ensemble des types d’aperçus et de la plateforme des aperçus, consultez la section [La plateforme d’aperçus et les types d’aperçus dans Tableau Pulse](https://help.tableau.com/current/online/fr-ca/pulse_insights_platform_insight_types.htm).

1. Sous Types d’aperçus, cliquez sur Activer ou sélectionnez le menu …, puis cliquez sur Désactiver pour ajuster les types d’aperçus affichés. Survolez l’icône d’information pour obtenir une description de chaque type.

#### Métriques corrélées

Lorsque cette connaissance est activée, vous devez sélectionner jusqu’à cinq définitions de métriques qui peuvent être prises en compte pour établir une corrélation avec la métrique que vous définissez. La connaissance des métriques corrélées s’affiche uniquement pour une métrique indiquée comme candidate à la corrélation lorsque le coefficient de corrélation entre deux métriques est de 0,7 ou plus. En outre, la corrélation doit cadrer avec la période couverte par la métrique ou faisant l’objet de la requête, dans le cas de Tableau Agent dans Pulse.

1. Sélectionnez Ajouter des candidats.
2. Dans la boîte de dialogue Gérer les candidats à la corrélation, sélectionnez les définitions de métriques que vous souhaitez que Tableau Pulse surveille pour les corrélations. Essayez de sélectionner des définitions de métriques pertinentes qui n’ont pas encore une relation causale évidente.
3. Sélectionnez Appliquer lorsque vous avez terminé.

#### Valeur atypique au niveau de l’enregistrement

Lorsqu’elle est activée, cette connaissance nécessite une configuration supplémentaire.

1. Pour l’identifiant de l’enregistrement, sélectionnez dans vos données un champ doté d’une valeur unique pour chaque enregistrement, par exemple ID commande.
2. Pour le nom de l’identifiant de l’enregistrement (facultatif), sélectionnez dans vos données un champ dont le nom correspond à l’identifiant de l’enregistrement, par exemple Nom de la commande.
3. Pour Singulier et Pluriel (facultatif), ajoutez les noms des enregistrements tels qu’ils doivent apparaître dans le texte de l’aperçu, par exemple Commande et Commandes.

## Configurer la gouvernance

Les paramètres de gouvernance pour une définition de métrique sont facultatifs.

### Certifier la définition

Les métriques basées sur des définitions certifiées affichent un badge qui indique leur statut fiable et recommandé. Certifiez une métrique pour indiquer aux autres utilisateurs qu’ils peuvent s’appuyer sur ces données pour prendre des décisions d’affaire.

1. Sous Approbation, activez le bouton Définition certifiée.

Pour certifier une définition de métrique, vous devez disposer de l’autorisation de Créer des définitions de métriques pour la source de données à laquelle la définition est connectée. La certification d’une définition de métrique est une action distincte de la certification d’une source de données, et la certification d’une source de données n’apparaît pas sur les métriques. Pour en savoir plus sur les sources de données certifiées, consultez [Utiliser la certification pour aider les utilisateurs à trouver des données fiables](https://help.tableau.com/current/online/fr-ca/datasource_certified.htm).

### Limiter la modification des définitions et des objectifs et seuils manuels

Par défaut, tout utilisateur disposant du rôle sur le site approprié peut modifier ou supprimer une définition de métrique. Tous les utilisateurs peuvent définir, modifier ou supprimer des objectifs ou des seuils manuels pour les métriques basées sur cette définition. Vous pouvez restreindre ces actions à des utilisateurs et des groupes spécifiques. Les administrateurs Tableau sont systématiquement autorisés à apporter des modifications parce que leur rôle sur le site le leur permet.

Les utilisateurs ayant un rôle sur le site Creator, Administrateur de site - Explorer ou Explorer (peut publier) peuvent modifier des définitions de métriques. Si vous autorisez un Viewer à modifier une définition, cet utilisateur ne pourra pas modifier la définition, car le rôle sur le site ne le permet pas. La possibilité de modifier des objectifs et des seuils manuels n’est pas limitée par le rôle sur le site.

1. Sous Modifier la définition ou Modifier les objectifs et les seuils manuels, sélectionnez N’importe qui peut modifier.
2. Cliquez sur Restreindre la modification.
3. Entrez les utilisateurs et les groupes à ajouter comme éditeurs.
4. Sélectionnez Ajouter.
5. Fermez la boîte de dialogue Gérer les éditeurs.

### Enregistrer la définition de métrique

1. Vérifiez que les aperçus des métriques et des découvertes sont conformes aux attentes, puis sélectionnez Enregistrer la définition.

Tableau Pulse crée la définition en même temps que la métrique initiale basée sur cette définition, à laquelle aucun filtre de métrique ajustable n’est appliqué. Vous trouverez votre définition sous l’onglet Parcourir les métriques de la page d’accueil de Tableau Pulse.

## Créer des métriques

Une fois que vous avez créé votre définition, vous accédez à la métrique initiale correspondant à cette définition. Cette page est la page d’exploration des découvertes pour cette métrique. Sur cette page, vous pouvez voir des aperçus en fonction des dimensions que vous sélectionnez et vous pouvez créer plus de métriques en ajustant les filtres.

1. Sur une métrique de votre définition, sélectionnez Filtrer. Les étiquettes de filtre deviennent interactives.
2. Sélectionnez les boutons pour modifier les options d’heure et de filtre.
3. Sélectionnez le bouton de case à cocher. S’il n’existe pas encore de métrique avec cette combinaison de filtres, Tableau Pulse en crée une.

Pour savoir comment les utilisateurs Viewer interagissent avec ces métriques, consultez [Explorer les métriques avec Tableau Pulse](https://help.tableau.com/current/online/fr-ca/pulse_explore_metrics.htm).

### Pourquoi le graphique d’une métrique est-il incomplet?

Les métriques créées avec des périodes différentes peut révéler des problèmes dans vos données. S’il manque des données pour la période couverte par le graphique, la valeur de métrique ou la plage attendue risque d’être incomplète.

#### La valeur de métrique est incomplète ou manquante

Si la valeur de métrique est incomplète, cela peut indiquer un problème dans les données ou être une conséquence normale de la période couverte par le graphique. En début de période pour une métrique couvrant la période jusqu’à ce jour, le graphique affiche un seul point de données uniquement. Si vous souhaitez plutôt visualiser les données les plus récentes des 7, 30 ou 90 derniers jours, appliquez un filtre pour afficher une fenêtre temporelle continue. Si des données n’existent pas pour la période courante, mais existent pour les périodes précédentes, il se peut que la source de données à laquelle la métrique est connectée soit actualisée avec du retard. Vous pouvez définir un décalage de date pour tenir compte de ce retard.

#### La plage attendue est incomplète

La plage attendue s’affiche pour les points du graphique qui contiennent des données. Sur les graphiques non cumulatifs, la valeur de métrique et la plage attendue n'apparaissent pas pour les points sans données. Pour les métriques avec un total cumulé et au moins deux points de données dans la période, le graphique montre une ligne cumulative pour la valeur de métrique, mais les points sans données n’ont aucune plage attendue.

Pour les métriques dont la période correspond au trimestre en cours, le trimestre peut commencer au milieu d’une semaine. Si la première semaine du trimestre est une semaine partielle, aucune plage attendue n’apparaît pour cette semaine.

## Gérer les abonnés

Pour en savoir plus sur l’ajout et la suppression d’abonnés des métriques, consultez [Suivre les métriques et gérer les abonnés dans Tableau Pulse](https://help.tableau.com/current/online/fr-ca/pulse_manage_followers.htm).

## Modifier une définition de métrique

Si des modifications sont apportées à votre source de données et les métriques basées sur cette source de données cessent de fonctionner, modifiez la définition de la métrique pour tenir compte de ces modifications. Toute modification que vous apportez à la définition aura une incidence sur toutes les métriques qui sont basées sur elle.

1. Ouvrez une métrique pour la définition que vous souhaitez modifier.
2. Sélectionnez le menu Actions, puis cliquez sur Modifier la définition.
    
    ![Bouton Modifier la définition](/tableau/current/fr-ca/online/fr-ca/Img/pulse_edit_definition.png)

### Comment la modification d’une définition affecte les métriques et les objectifs

Lorsque vous modifiez une définition, vos modifications peuvent affecter les métriques basées sur la définition et les objectifs basés sur ces métriques.

<table class="table--plain"><tbody><tr><th>Champ modifié</th><th>Fonctionnalité affectée</th><th>Incidence</th></tr><tr><td>Filtres de définition, filtres de métriques ajustables</td><td>Métriques</td><td>Si vous supprimez un filtre de métrique ajustable ou vous ajoutez un filtre de définition qui exclut une valeur utilisée dans un filtre de métrique, les métriques utilisant ce filtre ne sont pas supprimées. Les abonnés existants d’une métrique affectée peuvent ajuster le filtre et ajouter d’autres abonnés. Cependant, les utilisateurs qui ne sont pas déjà abonnés ne peuvent pas suivre cette métrique par eux-mêmes.<p>Pour que les métriques basées sur les filtres éliminés ne soient plus visibles par les utilisateurs, supprimez les abonnés de ces métriques. Par ailleurs, si vous souhaitez vous débarrasser de toutes les métriques d’une définition, supprimez la définition.</p></td></tr></tbody></table>

## Cloner une définition de métrique

Si vous avez besoin de créer plusieurs définitions de métriques similaires, clonez une définition existante. Le clonage d’une définition de métrique copie l’ensemble de la configuration de la définition d’origine, à l’exception de l’étape de gouvernance. Étant donné que vous ne pouvez pas avoir deux définitions de métriques identiques dans Tableau Pulse, vous devez ajuster la définition clonée avant de l’enregistrer.

1. Sur la page d’une définition de métrique, sélectionnez Cloner une définition. Vous pouvez également sélectionner « Définition de clonage » dans le menu « Actions (⋯) » de la page d’exploration des aperçus d’une métrique.
2. À l’étape « Définition de base » de la définition clonée, modifiez au moins un des filtres de mesure, d’agrégation, de dimension temporelle ou de métrique ajustable.
3. Vérifiez les autres étapes et apportez les ajustements nécessaires.
4. Sélectionnez Enregistrer. Une définition clonée ne persiste pas tant que vous ne l’avez pas enregistrée.

## Supprimer une définition de métrique

Si vous supprimez une définition de métrique, toutes les métriques qui en découlent seront aussi supprimées.

1. Sur la page d’accueil de Tableau Pulse, sélectionnez l’onglet Parcourir les métriques.
2. Dans la définition de la métrique que vous souhaitez supprimer, sélectionnez le menu des actions (...), puis sélectionnez Supprimer.

## Ajouter des métriques aux tableaux de bord et créer des métriques à partir de tableaux de bord

Pour plus d’informations sur l’objet de tableau de bord des métriques Pulse et pour des recommandations de métriques basées sur les données du tableau de bord, consultez [Utiliser les métriques et les tableaux de bord Tableau Pulse](https://help.tableau.com/current/online/fr-ca/pulse_dashboard.htm).

## Intégrer des métriques

Vous pouvez utiliser l’API d’incorporation pour intégrer des métriques Tableau Pulse dans des pages Web. Pour plus d’informations, consultez [Intégrer Tableau Pulse](https://help.tableau.com/current/api/embedding_api/fr-ca/docs/embedding_api_pulse.html).