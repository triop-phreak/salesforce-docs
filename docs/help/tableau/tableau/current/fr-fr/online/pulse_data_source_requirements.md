---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 99054c34cd889180a0dfcd79be5a1288309c53cd87b43244fcffdb7dffa41441
title: Configuration de vos données pour Tableau Pulse
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/pulse_data_source_requirements.md
canonical_url: https://help.tableau.com/current/online/fr-fr/pulse_data_source_requirements.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bf51ec0900a4c55ef49414abcf7177effa715340ab30a857c230fc7ed8d0856a
description: Data source requirements for creating metric definitions in Tableau Pulse.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Configuration de vos données pour Tableau Pulse

Vous créez une définition de métrique dans Tableau Pulse en vous connectant à une source de données publiée sur Tableau Cloud. Cette source de données doit contenir des données chronologiques complètes, bien structurées et clairement étiquetées. Suivez les instructions de cet article pour structurer votre source de données. Pour plus d’informations sur la création de définitions et de métriques basées sur une source de données, consultez [Créer des métriques avec Tableau Pulse](https://help.tableau.com/current/online/fr-fr/pulse_create_metrics.htm).

## Exigences générales relatives aux sources de données

Assurez-vous que la source de données avec laquelle vous travaillez répond aux critères suivants.

- Il s’agit d’une source de données publiée unique. Vous ne pouvez pas vous connecter à une source de données intégrée dans un classeur ou à plusieurs sources de données, ni utiliser la fusion des données, sauf si vous combinez les données avant de publier la source de données. La source de données peut être un extrait ou une connexion en direct, et elle peut utiliser une connexion virtuelle ou se connecter directement aux données.
- Vous disposez des capacités d’autorisation de connexion, d’affichage et de création de définition de métrique pour la source de données.
- La source de données contient :
    - Une mesure à agréger sous forme de somme, moyenne, médiane, maximum ou minimum ou une dimension à agréger sous forme de total ou de total (distinct).
    - Une dimension temporelle pour la série chronologique de la métrique. Étant donné que Tableau Pulse surveille les données au fil du temps, des valeurs ponctuelles uniques ne produiront pas une métrique valide. Les granularités prises en charge pour les séries chronologiques sont le jour, la semaine, le trimestre et l’année. Les données qui nécessitent un niveau de granularité inférieur (heure ou minute) ne conviennent pas à Tableau Pulse.
    - Au moins une dimension pouvant être utilisée pour filtrer les données et les informations.

Tableau Pulse affiche les noms et les valeurs des dimensions que vous ajoutez en tant que filtres sur les métriques et dans le texte des insights. Ces noms et valeurs dans votre source de données doivent être faciles à comprendre pour les autres utilisateurs. Pour créer une expérience optimale à l’attention des observateurs, suivez ces recommandations afin que les noms et les valeurs correspondent au langage conversationnel de Tableau Pulse.

- Utilisez des majuscules de type titre plutôt que de mettre tout le texte en majuscules.
- Utilisez des espaces plutôt que des tirets ou des traits de soulignement pour séparer les mots.
- N’utilisez pas de caractères spéciaux.
- N’utilisez pas de champs booléens qui apparaissent comme `true` ou `false`.
- N’utilisez pas de champs composés d’identifiants ou d’autres chaînes indéchiffrables.

Les calendriers, les objectifs et les seuils personnalisés nécessitent l’ajout de données supplémentaires à votre source de données. Pour des informations sur la configuration de votre source de données pour ces fonctionnalités, consultez [Exigences relatives aux calendriers personnalisés](#ds-requirement-calendar) et [Exigences relatives aux objectifs et aux seuils de source de données](#ds-requirement-goals).

## Exigences relatives aux calendriers personnalisés

Définissez un calendrier personnalisé dans Tableau Pulse si votre organisation n’utilise pas de calendrier grégorien standard. Par exemple, vous pouvez définir un calendrier qui s’aligne sur le [calendrier 4-5-4 de la National Retail Federation](https://nrf.com/resources/4-5-4-calendar).

Un calendrier personnalisé doit être défini dans votre source de données et tous les champs du calendrier doivent appartenir à la même table. Le calendrier personnalisé n’a pas besoin d’appartenir à la même table que vos données de métriques. Si le calendrier personnalisé se trouve dans une table distincte, créez une relation entre cette table et la table de données des métriques.

N’ajoutez pas de sécurité au niveau des lignes ou de filtres de source de données qui suppriment des dates de la table Calendrier. Si vous ajoutez un filtre à la table des transactions dans votre source de données, assurez-vous que la portée du filtre est définie sur cette table uniquement, et non sur cette table et des tables reliées. Pour plus d’informations sur la définition de la portée des filtres de source de données, consultez [Créer un filtre de source de données](https://help.tableau.com/current/pro/desktop/fr-fr/filtering_datasource.htm#create-filter).

Chaque ligne du calendrier personnalisé représente une date et contient ces champs.

- Date de référence

- La date grégorienne standard que vous associez au calendrier personnalisé
- Type de données : date
- Exemple : 1 janvier 2025

- Jour de l’année

- Type de données : nombre (dimension continue)
- Exemple : 333

- Semaine de l’année

- Type de données : nombre (dimension continue)
- Exemple : 48

- Mois de l’année

- Type de données : nombre (dimension continue)
- Exemple : 11

- Nom du mois

- Type de données : chaîne
- Exemple : Décembre

- Trimestre

- Type de données : nombre (dimension continue)
- Exemple : 4

- Année

- Type de données : nombre (dimension continue)
- Exemple : 2024

Le format des dates dans Tableau varie en fonction des paramètres régionaux définis par l’utilisateur, et certains champs ne sont pas utilisés dans tous les paramètres régionaux. Par exemple, les paramètres régionaux définis sur le japonais ou le chinois affichent le « mois de l’année » au lieu du « nom du mois ».

Après avoir ajouté le calendrier personnalisé à votre source de données, vous configurez le calendrier dans le cadre de la définition de la métrique. Pour plus d’informations, consultez [Définir un calendrier personnalisé](https://help.tableau.com/current/online/fr-fr/pulse_create_metrics.htm#custom-calendar).

### Validation du calendrier personnalisé

Assurez-vous que le calendrier personnalisé est complet et cohérent, et qu’il ne saute pas de dates ni de nombres. Suivez ces consignes pour vous assurer que votre calendrier personnalisé est valide.

- Tous les champs sont présents pour chaque date de référence.
- Les champs présentent le type de données correct.
- La première entrée de la table est la première date de référence.
- Les dates de référence sont dans l’ordre chronologique.
- La date de référence inclut chaque jour de l’année, même s’il n’y a pas de données d’entreprise pour ce jour.
- Le jour de l’année, la semaine de l’année, le mois de l’année et le trimestre de l’année commencent par 1 et augmentent de 1 sans sauter de numéros.
- Une semaine comporte 7 jours. Si une année se termine par une semaine partielle, l’année suivante doit commencer par une semaine partielle de sorte que les 2 semaines totalisent 7 jours. Par exemple, si la semaine 53 d’une année ne compte que 2 jours, la semaine 1 de l’année suivante doit contenir 5 jours pour constituer une semaine de 7 jours, et la semaine 2 contiendra les jours 6 à 12.
- Le nom du mois est le même pour chaque numéro de mois pour toutes les années du calendrier.
- Une année comporte 4 trimestres.
- Chaque trimestre commence et se termine par un mois complet. Les mois ne peuvent pas être divisés en trimestres.
- Les données contiennent les 2 années civiles précédentes. Les métriques incluant une comparaison avec l’année précédente utilisent ces dates pour déterminer la comparaison correcte.
- Les données sont complètes jusqu’à la fin d’une année personnalisée. Si les données futures sont intégrées dans une nouvelle année personnalisée, incluez l’ensemble complet de dates pour cette année, mais n’incluez pas plus de 4 ans au-delà de la fin de l’année personnalisée en cours.

Tableau Pulse valide les champs du calendrier personnalisé. En cas de problème avec votre calendrier personnalisé, vous verrez une erreur qui vous aidera à résoudre les problèmes liés au calendrier.

| Problème | Exemple de message d’erreur |
| --- | --- |
| Date de référence ignorée | Une date de référence a été ignorée pour la date antérieure au 1er février 2026. Le calendrier personnalisé doit inclure toutes les dates d’une année. |
| Dupliquer la date de référence | Il y a une entrée en double pour le 1er février 2026. Chaque date de référence ne doit apparaître qu’une seule fois. |
| Jour de l’année ignoré | Un jour de l’année a été ignoré le 1er février 2026. Le jour de l’année doit augmenter de 1 sans qu’aucun nombre soit ignoré. |
| Semaine de l’année ignorée | Une semaine de l’année a été ignorée le 1er février 2026. La semaine de l’année doit augmenter de 1 sans qu’aucun nombre soit ignoré. |
| Semaine incomplète de l’année | Il y a une semaine de l’année incomplète pour la semaine précédant le 1er février 2026. Une semaine doit avoir 7 jours. |
| Il n’y a pas assez de jours dans l’année pour que la semaine de l’année soit possible | La semaine de l’année au 1er février 2026 n’est pas valide. Une semaine doit avoir 7 jours. |
| Mois de l’année ignoré | Un mois de l’année a été ignoré au 1 février 2026. Le mois de l’année doit augmenter de 1 sans qu’aucun nombre soit ignoré. |
| Nom de mois incohérent | Le nom du mois est incohérent le 1 février 2026. Le nom du mois doit être le même pour chaque mois de l’année correspondant. |
| Nom de mois manquant | Il n’y a pas de nom de mois le 1er février 2026. Tous les champs sont obligatoires pour chaque date de référence. |
| Nom de mois en double | Le nom du mois le 1er février 2026 est déjà utilisé pour un autre numéro de mois. Le nom du mois doit correspondre à un seul numéro de mois. |
| Trimestre ignoré | Un trimestre a été ignoré le 1 février 2026. Le trimestre doit augmenter de 1 sans qu’aucun nombre soit ignoré. |
| Nombre insuffisant de trimestres | Il y a moins de 4 trimestres pour l’année qui se termine le 31 janvier 2026. Une année doit comporter 4 trimestres. |
| Trimestre supplémentaire | Il y a plus de 4 trimestres dans une année commençant le 31 janvier 2026. Une année doit comporter 4 trimestres. |
| Nombre insuffisant de mois dans l’année pour que le trimestre soit possible | Le trimestre commençant le 1er février 2026 n’est pas valide. Le trimestre ne peut pas être supérieur au mois de l’année. |
| Année ignorée | Un année a été ignorée le 1 février 2026. L’année doit augmenter de 1 sans aucun nombre ignoré. |
| Le champ ne commence pas à 1 | Le premier jour de l’année, la première semaine de l’année, le premier mois de l’année ou le premier trimestre a une valeur autre que 1 pour l’année commençant le 1er février 2026. Ces champs doivent commencer par 1 au début d’une année. |
| La valeur est inférieure à 1 | Le jour de l’année, la semaine de l’année, le mois de l’année ou le trimestre est 0 ou une valeur négative le 1er février 2026. Ce champ doit commencer par 1. |
| Le calendrier se termine avant la date en cours | Le calendrier personnalisé se termine le 30 novembre 2025 et ne couvre pas la période actuelle. Incluez les dates de référence jusqu’à la fin d’une année personnalisée complète. |

### Exemple de calendrier personnalisé

Pour comprendre comment structurer votre calendrier personnalisé, [téléchargez un exemple de calendrier personnalisé](http://help.tableau.com/samples/fr-fr/pulse/pulse_custom_calendar.csv). Le tableau ci-dessous montre dix lignes de l’exemple de calendrier personnalisé.

| Date de référence | Jour de l’année | Semaine de l’année | Mois de l’année | Nom du mois | Trimestre | Année |
| --- | --- | --- | --- | --- | --- | --- |
| 01/01/2025 | 333 | 48 | 11 | Décembre | 4 | 2024 |
| 02/01/2025 | 334 | 48 | 11 | Décembre | 4 | 2024 |
| 03/01/2025 | 335 | 48 | 11 | Décembre | 4 | 2024 |
| 04/01/2025 | 336 | 48 | 11 | Décembre | 4 | 2024 |
| 05/01/2025 | 337 | 49 | 12 | Janvier | 4 | 2024 |
| 06/01/2025 | 338 | 49 | 12 | Janvier | 4 | 2024 |
| 07/01/2025 | 339 | 49 | 12 | Janvier | 4 | 2024 |
| 08/01/2025 | 340 | 49 | 12 | Janvier | 4 | 2024 |
| 09/01/2025 | 341 | 49 | 12 | Janvier | 4 | 2024 |
| 10/01/2025 | 342 | 49 | 12 | Janvier | 4 | 2024 |

## Exigences relatives aux objectifs et aux seuils de source de données

Il existe deux manières de définir des objectifs et des seuils : manuellement ou dans le cadre de la source de données. Un objectif ou un seuil manuel est simplement un nombre statique saisi pour une métrique individuelle, il n’y a donc aucune exigence au niveau de la source de données. Un objectif ou un seuil de la source de données est configuré au niveau de la définition. Ces objectifs ou ces seuils utilisent un champ de votre source de données pour afficher une valeur dynamique sur les métriques basées sur cette définition. Pour plus d’informations, consultez [Configurer les objectifs et les seuils de source de données](https://help.tableau.com/current/online/fr-fr/pulse_create_metrics.htm#ds-goal) et [Définir des objectifs et des seuils manuels avec Tableau Pulse](https://help.tableau.com/current/online/fr-fr/pulse_goals.htm).

Si vous souhaitez inclure un objectif ou un seuil de source de données dans le cadre d’une définition de métrique, vous devez prendre en compte des considérations supplémentaires en matière de source de données.

- Incluez le champ qui spécifie les valeurs d’objectif ou de seuil dans la source de données à laquelle la définition se connecte. Les définitions de métriques se connectent à une seule source de données. Vous ne pouvez donc pas vous connecter à une source de données distincte pour ces données.
- Si les données d’objectif ou de seuil se trouvent dans une table distincte des données de la définition principale, créez une relation entre les deux tables. Si vous optez pour une jointure plutôt que pour une relation entre les tables, la source de données risque de contenir des valeurs d’objectif ou de seuil en double. Pour des informations sur la relation entre des données, consultez [Utiliser les relations pour l’analyse des données multi-tables](https://help.tableau.com/current/online/fr-fr/datasource_multitable_normalized.htm).
- Si vous souhaitez qu’un objectif ou un seuil plus précis s’affiche lorsque les utilisateurs appliquent des filtres dimensionnels sur des métriques, incluez ce niveau de granularité dans vos données. Dans le cas contraire, Tableau Pulse affiche la valeur totale de l’objectif ou du seuil pour une dimension, même lorsque les données sont filtrées sur un sous-ensemble de valeurs.

Ces deux tables présentent des exemples de sources de données avec des objectifs de granularité différente. S’il n’y a pas de données d’objectif ou de seuil pour chaque ligne, par exemple dans le cas où il n’y a qu’un objectif mensuel, incluez cette valeur une seule fois. Ne dupliquez pas la valeur dans chaque ligne.

Objectifs quotidiens pour chaque valeur d’une dimension
| Date | Chargé de compte | Ventes | Objectif de vente (par jour) |
| --- | --- | --- | --- |
| 01/06/2025 | Fred Suzuki | 658 | 600 |
| 01/06/2025 | Jane Johnson | 505 | 700 |
| 01/06/2025 | Laura Rodriguez | 623 | 650 |
| 02/06/2025 | Fred Suzuki | 678 | 600 |
| 02/06/2025 | Jane Johnson | 527 | 700 |
| 02/06/2025 | Laura Rodriguez | 656 | 650 |
| 03/06/2025 | Fred Suzuki | 607 | 600 |
| 03/06/2025 | Jane Johnson | 753 | 700 |
| 03/06/2025 | Laura Rodriguez | 558 | 650 |

 Objectifs mensuels pour chaque valeur d’une dimension
| Date | Chargé de compte | Ventes | Objectif de vente (mensuel) |
| --- | --- | --- | --- |
| 01/06/2025 | Fred Suzuki | 658 | 15000 |
| 01/06/2025 | Jane Johnson | 505 | 17000 |
| 01/06/2025 | Laura Rodriguez | 623 | 16000 |
| 02/06/2025 | Fred Suzuki | 678 |  |
| 02/06/2025 | Jane Johnson | 527 |  |
| 02/06/2025 | Laura Rodriguez | 656 |  |
| 03/06/2025 | Fred Suzuki | 607 |  |
| 03/06/2025 | Jane Johnson | 753 |  |
| 03/06/2025 | Laura Rodriguez | 558 |  |