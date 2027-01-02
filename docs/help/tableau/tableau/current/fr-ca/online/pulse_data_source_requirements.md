---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4ab7a8a582ee5528b93f5a3501557a04888cb7e817d20fbb372005eece2748d3
title: Configurer vos données pour Tableau Pulse
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/pulse_data_source_requirements.md
canonical_url: https://help.tableau.com/current/online/fr-ca/pulse_data_source_requirements.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a3aff4c0350abdb7136eae69c19960781852384c95b0a3dff3098f6aa49c5cf0
description: Data source requirements for creating metric definitions in Tableau Pulse.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Configurer vos données pour Tableau Pulse

Une définition de métrique dans Tableau Pulse est créée en se connectant à une source de données publiée Tableau Cloud. Cette source de données doit comporter des données de séries chronologiques complètes, bien structurées et clairement étiquetées. Suivez les directives de cet article pour structurer votre source de données. Pour savoir comment créer des définitions de métriques à partir d’une source de données, consultez [Créer des métriques avec Tableau Pulse](https://help.tableau.com/current/online/fr-ca/pulse_create_metrics.htm).

## Exigences générales en matière de source de données

Assurez-vous que la source de données que vous utilisez répond aux critères suivants.

- Il s’agit d’une source de données unique et publiée. Vous ne pouvez pas vous connecter à une source de données intégrée dans un classeur, ni à plusieurs sources de données ni utiliser la fusion des données si vous ne combinez pas les données avant de publier la source de données. La source de données peut être un extrait ou une connexion en direct, et elle peut utiliser une connexion virtuelle ou se connecter directement aux données.
- Vous disposez des fonctionnalités d’autorisation de connexion, de visualisation et de création de définitions de métriques pour la source de données.
- La source de données contient :
    - Une mesure à agréger telle qu’une somme, une moyenne, une médiane, un maximum ou un minimum, ou une dimension à agréger telle qu’un nombre ou un total (distinct).
    - Une dimension temporelle pour la série temporelle de la métrique. Tableau Pulse surveille progressivement les données, de sorte que les valeurs d’un point donné dans le temps ne produisent pas de métriques valides. Les granularités prises en charge pour les séries temporelles sont le jour, la semaine, le mois, le trimestre et l’année. Les données qui nécessitent un niveau de granularité inférieur (heure ou minute) ne conviennent pas à Tableau Pulse.
    - Au moins une dimension qui peut être utilisée pour filtrer les données et les découvertes.

Tableau Pulse affiche les noms et les valeurs des dimensions que vous ajoutez en tant que filtres sur les métriques et dans le texte des aperçus. Ces noms et valeurs dans votre source de données doivent être à la portée d’autrui. Pour optimiser l’expérience pour les utilisateurs Viewer, suivez ces recommandations afin que les noms et les valeurs correspondent au langage conversationnel de Tableau Pulse.

- Utilisez des majuscules de type titre plutôt que des majuscules uniquement.
- Utilisez des espaces plutôt que des tirets ou des traits de soulignement pour séparer les mots.
- N’utilisez pas de caractères spéciaux.
- N’utilisez pas de champs booléens qui apparaissent comme `true` ou `false`.
- N’utilisez pas de champs composés d’identifiants ou d’autres chaînes indéchiffrables.

Les calendriers, objectifs et seuils personnalisés nécessitent l’ajout de données supplémentaires à votre source de données. Pour en savoir plus sur la configuration de votre source de données pour ces fonctionnalités, consultez [Exigences pour les calendriers personnalisés](#ds-requirement-calendar) et [Exigences concernant les objectifs et les seuils de la source de données](#ds-requirement-goals).

## Exigences pour les calendriers personnalisés

Définissez un calendrier personnalisé dans Tableau Pulse si votre organisation n’utilise pas le calendrier grégorien standard. Par exemple, vous pouvez définir un calendrier qui s’appuie sur la structure [calendrier NRF (National Retail Federation) 4- 5- 4](https://nrf.com/resources/4-5-4-calendar).

Un calendrier personnalisé doit être défini dans votre source de données et tous les champs du calendrier doivent provenir de la même table. Le calendrier personnalisé n’a pas besoin d’appartenir à la même table que les données de vos métriques. Si le calendrier personnalisé se trouve dans une table distincte, créez une relation entre cette table et la table des données des métriques.

N’appliquez pas de sécurité au niveau des lignes ni de filtres de source de données qui supprimeraient des dates de la table calendrier. Lors de l’ajout d’un filtre à la table des transactions de votre source de données, vérifiez que la portée du filtre est configurée sur cette table uniquement, et non sur cette table et les tables connexes. Pour plus d’informations sur la configuration de la portée des filtres de source de données, consultez [Créer un filtre de source de données](https://help.tableau.com/current/pro/desktop/fr-ca/filtering_datasource.htm#create-filter).

Chaque ligne du calendrier personnalisé représente une date et contient ces champs.

- Date de référence

- La date grégorienne standard que vous associez au calendrier personnalisé
- Type de données : date
- Exemple : 2025/01/01

- Jour de l’année

- Type de données : nombre (dimension continue)
- Exemple : 333

- Semaine de l’année

- Type de données : nombre (dimension continue)
- Exemple : 48

- Mois de l’année

- Type de données : nombre (dimension continue)
- Exemple : 11

- Nom du mois

- Type de données : chaîne
- Exemple : Décembre

- Trimestre

- Type de données : nombre (dimension continue)
- Exemple : 4

- Année

- Type de données : nombre (dimension continue)
- Exemple : 2024

Le format des dates dans Tableau varie en fonction des paramètres régionaux définis par l’utilisateur, et certains champs ne sont pas utilisés dans tous les paramètres régionaux. Par exemple, les paramètres régionaux définis pour le japonais ou le chinois affichent le « mois de l’année » plutôt que le « nom du mois ».

Après avoir ajouté le calendrier personnalisé à votre source de données, configurez le calendrier dans le cadre de la définition de la métrique. Pour plus d’informations, voir [Définir un calendrier personnalisé](https://help.tableau.com/current/online/fr-ca/pulse_create_metrics.htm#custom-calendar).

### Validation du calendrier personnalisé

Vérifiez que le calendrier personnalisé est complet et cohérent, et qu’il ne manque aucune date ni chiffre. Suivez ces recommandations pour vous assurer que votre calendrier personnalisé est valide.

- Tous les champs sont présents pour chaque date de référence.
- Le type de données des champs est correct.
- La première entrée du tableau est la première date de référence.
- Les dates de référence sont dans l’ordre chronologique.
- La date de référence comprends tous les jours de l’année, même lorsqu’il n’y a pas de données commerciales.
- Le jour de l’année, la semaine de l’année, le mois de l’année et le trimestre de l’année commencent par 1 et augmentent de 1 sans passer de numéro.
- Il y a 7 jours dans une semaine. Si une année se termine par une semaine partielle, l’année suivante doit commencer par une semaine partielle de sorte que les 2 semaines totalisent 7 jours. Par exemple, si la semaine 53 d’une année ne compte que 2 jours, alors la semaine 1 de l’année suivante doit contenir 5 jours pour former une semaine de 7 jours, et la semaine 2 contiendra les jours 6 à 12.
- Le nom du mois est le même pour chaque numéro de mois pour toutes les années du calendrier.
- Il y a 4 trimestres dans une année.
- Chaque trimestre commence et se termine par un mois complet. Les mois ne peuvent pas être répartis sur plusieurs trimestres.
- Les données contiennent les 2 années civiles précédentes. Les métriques se comparant avec l’année précédente utilisent ces dates pour déterminer la période de comparaison.
- Les données sont complètes jusqu’à la fin d’une année personnalisée. Lorsque les données futures couvrent une nouvelle année personnalisée, intégrez la séquence intégrale des dates correspondantes, mais pas plus de 4 ans au-delà de la fin de l’année personnalisée en cours.

Tableau Pulse valide les champs du calendrier personnalisé. Si votre calendrier personnalisé présente un problème, vous verrez une erreur qui vous aidera à résoudre ce problème.

| Problème | Exemple de message d’erreur |
| --- | --- |
| Date de référence manquante | Il manque une date de référence pour la veille du 1er février 2026. Le calendrier personnalisé doit inclure toutes les dates d’une année. |
| Dupliquer la date de référence | La date du 1er février 2026 apparaît en double. Chaque date de référence doit être unique. |
| Jour de l’année manquant | Le 1er février 2026 correspond à un jour de l’année manquant. Le jour de l’année doit s’incrémenter de 1, sans nombre manquant. |
| Semaine de l’année manquante | Le 1er février 2026 correspond à un semaine de l’année manquante. Le semaine de l’année doit s’incrémenter de 1, sans nombre manquant. |
| Semaine de l’année incomplète | Il y a une semaine de l’année incomplète pour la semaine précédant le 1er févr. 2026. Une semaine doit comporter 7 jours. |
| Le nombre de jours dans l’année est insuffisant pour former une semaine de l’année | La semaine de l’année du 1er février 2026 n’est pas valide. Une semaine doit comporter 7 jours. |
| Mois de l’année manquant | Le 1er février 2026 correspond à un mois de l’année manquant. Le mois de l’année doit s’incrémenter de 1, sans nombre manquant. |
| Nom de mois non conforme | Le mois indiqué pour le 1er février 2026 ne correspond pas. Le nom du mois doit être le même pour chaque mois correspondant de l’année. |
| Nom de mois manquant | Aucun nom de mois n’est associé au 1er février 2026. Chaque date de référence doit obligatoirement comporter tous les champs. |
| Nom de mois en double | Le nom du mois indiqué pour le 1er février 2026 est déjà utilisé pour un autre mois. Le nom du mois ne doit correspondre qu’à un seul mois. |
| Trimestre manquant | Le 1er février 2026 correspond à un trimestre manquant. Le trimestre doit s’incrémenter de 1, sans nombre manquant. |
| Nombre de trimestres insuffisant | L’année qui prend fin le 31 janvier 2026 compte moins de 4 trimestres. Une année doit comporter 4 trimestres. |
| Trimestre en trop | L’année qui commence le 31 janvier 2026 compte plus de 4 trimestres. Une année doit comporter 4 trimestres. |
| Le nombre de mois dans l’année est insuffisant pour former un trimestre | Le trimestre débutant le 1er février 2026 n’est pas valide. Le trimestre ne doit pas être plus grand que le mois de l’année. |
| Année manquante | Le 1er février 2026 correspond à un année manquante. L’année doit s’incrémenter de 1, sans nombre manquant. |
| Le champ ne commence pas par 1 | Pour l’année qui commence le 1er février 2026, la valeur du premier jour, de la première semaine, du premier mois ou du premier trimestre est différente de 1. Ces champs doivent commencer par 1 au début d’une année. |
| La valeur est inférieure à 1 | Pour le 1er février 2026, la valeur du jour, de la semaine, du mois ou du trimestre de l’année est égale à 0 ou est négative. Ce champ doit commencer par 1. |
| Le calendrier se termine avant la date actuelle | Le calendrier personnalisé prend fin le 30 novembre 2025, sans inclure la période en cours. Incluez les dates de référence jusqu’au terme de l’année en cours du calendrier personnalisé. |

### Exemple de calendrier personnalisé

Pour comprendre comment structurer votre calendrier personnalisé, [téléchargez un exemple de calendrier personnalisé](http://help.tableau.com/samples/fr-ca/pulse/pulse_custom_calendar.csv). Le tableau ci-dessous montre dix lignes de l’exemple de calendrier personnalisé.

| Date de référence | Jour de l’année | Semaine de l’année | Mois de l’année | Nom du mois | Trimestre | Année |
| --- | --- | --- | --- | --- | --- | --- |
| 2025/01/01 | 333 | 48 | 11 | Décembre | 4 | 2024 |
| 2025/02/01 | 334 | 48 | 11 | Décembre | 4 | 2024 |
| 2025/03/01 | 335 | 48 | 11 | Décembre | 4 | 2024 |
| 2025/04/01 | 336 | 48 | 11 | Décembre | 4 | 2024 |
| 2025/05/01 | 337 | 49 | 12 | Janvier | 4 | 2024 |
| 2025/06/01 | 338 | 49 | 12 | Janvier | 4 | 2024 |
| 2025/07/01 | 339 | 49 | 12 | Janvier | 4 | 2024 |
| 2025/08/01 | 340 | 49 | 12 | Janvier | 4 | 2024 |
| 2025/09/01 | 341 | 49 | 12 | Janvier | 4 | 2024 |
| 2025/10/01 | 342 | 49 | 12 | Janvier | 4 | 2024 |

## Exigences concernant les objectifs et les seuils de la source de données

Vous pouvez configurer vos objectifs et vos seuils de deux façons : manuellement ou directement dans la source de données. Un objectif ou un seuil manuel est juste un nombre fixe saisi pour une métrique spécifique, et qui ne nécessite pas de liaison avec une source de données. Un objectif ou un seuil de la source de données est configuré au niveau de sa définition. Ces objectifs ou ces seuils utilisent un champ de la source de données pour afficher une valeur dynamique sur les métriques basées sur cette définition. Pour plus d’informations, consultez [Configure les objectifs et les seuils de la source de données](https://help.tableau.com/current/online/fr-ca/pulse_create_metrics.htm#ds-goal) et [Définir des objectifs et des seuils manuels avec Tableau Pulse](https://help.tableau.com/current/online/fr-ca/pulse_goals.htm).

Si vous souhaitez inclure un objectif ou un seuil de la source de données dans une définition de la métrique, d’autres éléments de la source de données doivent être pris en compte.

- Incluez le champ qui spécifie les valeurs d’objectif ou de seuil dans la source de données à laquelle la définition est reliée. Les définitions de métriques ne peuvent être associées qu’à une seule source de données, ce qui exclut le recours à une source de données distincte pour les données.
- Si les données d’objectif ou de seuil se trouvent dans une table distincte des données de la définition de base, créez une relation entre ces deux tables. Si vous effectuez une jointure de tables au lieu de relier les tables, la source de données pourrait contenir des valeurs d’objectif ou de seuil en double. Pour des informations sur la liaison de données, consultez [Utiliser les relations pour l’analyse des données multi-tables](https://help.tableau.com/current/online/fr-ca/datasource_multitable_normalized.htm).
- Si vous souhaitez afficher des objectifs ou des seuils plus granulaires lorsque les utilisateurs appliquent des filtres dimensionnels sur les métriques, assurez-vous d’inclure ce niveau de granularité dans vos données. Sinon, Tableau Pulse affichera la valeur d’objectif ou de seuil totale pour une dimension, même si les données sont filtrées vers un sous-ensemble de valeurs.

Ces deux tables présentent des exemples de sources de données avec des objectifs de granularité différente. S’il n’existe pas de données d’objectif ou de seuil pour chaque ligne (par exemple, dans le cas d’un objectif mensuel unique), incluez cette valeur une seule fois. Ne dupliquez pas la valeur dans chaque ligne.

Objectifs quotidiens pour chaque valeur d’une dimension
| Date | Responsable de compte | Ventes | Objectif de vente (quotidien) |
| --- | --- | --- | --- |
| 2025/01/06 | Fred Suzuki | 658 | 600 |
| 2025/01/06 | Jane Johnson | 505 | 700 |
| 2025/01/06 | Laura Rodriguez | 623 | 650 |
| 2025/02/06 | Fred Suzuki | 678 | 600 |
| 2025/02/06 | Jane Johnson | 527 | 700 |
| 2025/02/06 | Laura Rodriguez | 656 | 650 |
| 2025/03/06 | Fred Suzuki | 607 | 600 |
| 2025/03/06 | Jane Johnson | 753 | 700 |
| 2025/03/06 | Laura Rodriguez | 558 | 650 |

 Objectifs mensuels pour chaque valeur d’une dimension
| Date | Responsable de compte | Ventes | Objectif de vente (mensuel) |
| --- | --- | --- | --- |
| 2025/01/06 | Fred Suzuki | 658 | 15000 |
| 2025/01/06 | Jane Johnson | 505 | 17000 |
| 2025/01/06 | Laura Rodriguez | 623 | 16000 |
| 2025/02/06 | Fred Suzuki | 678 |  |
| 2025/02/06 | Jane Johnson | 527 |  |
| 2025/02/06 | Laura Rodriguez | 656 |  |
| 2025/03/06 | Fred Suzuki | 607 |  |
| 2025/03/06 | Jane Johnson | 753 |  |
| 2025/03/06 | Laura Rodriguez | 558 |  |