---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f2f22ba36752431a72d33c5a81e64e8d387e8ccf90ec9387ddab2edde3d08d80
title: Définir des objectifs et des seuils manuels avec Tableau Pulse
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/pulse_goals.md
canonical_url: https://help.tableau.com/current/online/fr-fr/pulse_goals.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c514452cfa1a81a166050a0e8291a73c116172ef72b51c3a6ce7c8677407127c
description: Set manual goals and thresholds to track metric performance in Tableau Pulse.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Définir des objectifs et des seuils manuels avec Tableau Pulse

Tableau Pulse vous permet de suivre des métriques importantes et de recevoir, par e-mail ou sur Slack, des mises à jour directement là où vous travaillez. Et lorsque vous définissez un objectif ou un seuil dans Tableau Pulse, vous pouvez suivre la progression d’une métrique vers cette valeur. Pour les objectifs, Tableau Pulse affiche la progression d’une métrique vers la valeur de l’objectif. Si l’insight Progression vers l’objectif est activé, vous voyez également si la métrique devrait atteindre l’objectif d’ici la fin de la période. Pour les seuils, Tableau Pulse indique où en est la métrique par rapport à la valeur de seuil.

Les objectifs et les seuils peuvent être définis de deux manières dans Tableau Pulse : dans le cadre de la source de données ou manuellement. Les objectifs et les seuils de la source de données sont configurés sur une définition de métrique. Ces objectifs et seuils s’appuient sur un champ de votre source de données pour afficher une valeur dynamique qui peut être filtrée. Pour en savoir plus sur les objectifs et des seuils de source de données, consultez [Configurer les objectifs et les seuils de source de données](https://help.tableau.com/current/online/fr-fr/pulse_create_metrics.htm#ds-goal).

Un objectif ou un seuil manuel est défini sur une métrique individuelle et correspond à un nombre statique unique. Si vous définissez un objectif ou un seuil manuel sur une métrique qui a un objectif ou un seuil de source de données, la valeur manuelle remplace la valeur de la source de données. L’objectif ou le seuil manuel que vous créez est visible par toute personne qui consulte la métrique.

## Créer un objectif ou un seuil manuel

Lorsque vous créez un objectif ou un seuil manuel, il est basé sur les filtres appliqués à la métrique actuelle. Par exemple, une métrique Mois en cours a une valeur d’objectif mensuel.

1. Ouvrez une métrique depuis votre e-mail ou votre synthèse Slack ou dans la page d’accueil de Tableau Pulse.
2. Dans le coin supérieur droit, choisissez le menu Actions (...).
3. Sélectionnez Définir un objectif ou un seuil. S’il existe un objectif ou un seuil de source de données, l’option est Remplacer l’objectif ou le seuil.
4. Dans Type, choisissez si vous souhaitez définir un objectif ou un seuil.
5. Entrez la valeur. Vous pouvez saisir des nombres positifs, des nombres négatifs ou 0.
6. Si vous définissez un seuil, dans Plage défavorable, sélectionnez si la plage défavorable se situe au-dessus ou en dessous du seuil. La plage défavorable s’affiche avec une trame de fond rouge sur le graphique de la métrique. Lorsque la valeur agrégée de la métrique entre dans cette plage, les abonnés reçoivent une alerte. Pour en savoir plus, consultez la rubrique [Recevoir des alertes Tableau Pulse](https://help.tableau.com/current/online/fr-fr/pulse_alerts.htm).
7. Pour modifier l’étiquette de l’objectif ou du seuil, sous **Étiquette d’objectif personnalisée**, saisissez un nom. Cette étiquette personnalisée apparaît sur l’indicateur de progression des objectifs, le graphique et les insights.
8. Sélectionnez Enregistrer.

Une fois l’objectif ou le seuil manuel créé, vous pouvez le voir dans vos synthèses Tableau Pulse et sur votre page d’accueil Tableau Pulse.

![Une métrique Tableau Pulse qui a atteint 53,6 % de l’objectif de 30 000. Il reste 9 jours pour atteindre cet objectif.](/tableau/current/fr-fr/online/fr-fr/Img/Pulse_goals.png)

Pour modifier la valeur, revenez à la page Exploration des insights, sélectionnez le menu Actions (...), puis sélectionnez Modifier l’objectif ou le seuil. Vous pouvez également sélectionner Supprimer dans la boîte de dialogue Définir un objectif ou un seuil manuel. La modification ou la suppression de l’objectif modifie l’objectif ou le seuil pour tous les utilisateurs qui suivent cette métrique.

## Gérer qui peut créer, modifier ou supprimer un objectif ou un seuil manuel

Par défaut, tous les utilisateurs peuvent créer, modifier ou supprimer des objectifs et des seuils manuels. Si vous avez accès à la modification de la définition de la métrique, vous pouvez restreindre qui peut modifier les objectifs et les seuils manuels. Pour plus d’informations sur les paramètres d’autorisation des définitions de métriques, consultez [Limiter la modification des définitions ainsi que des objectifs et seuils manuels](https://help.tableau.com/current/online/fr-fr/pulse_create_metrics.htm#edit-permissions).

## Comprendre les limites

Vous ne pouvez pas définir d’objectifs ou de seuils manuels pour des métriques filtrées sur la dernière période complète. Cela inclut les métriques dont la plage de dates est hier, la semaine dernière, le mois dernier, le dernier trimestre et l’année dernière.

Si une définition de métrique est modifiée, toutes les métriques basées sur cette définition sont également mises à jour. Par exemple, si une définition est modifiée de manière à utiliser une mesure ou une dimension temporelle différente, les objectifs et seuils manuels existants sont conservés, même si les données des métriques ont changé. Passez en revue les objectifs ou seuils manuels préexistants pour vérifier qu’ils font toujours sens avec les données métriques mises à jour.