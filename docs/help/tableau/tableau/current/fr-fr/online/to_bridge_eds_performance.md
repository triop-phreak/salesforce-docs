---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8778ce2d5a07877c42b8c61e0b052121be66d4c5c0ad32443a51dac28da9c73d
title: Optimiser les performances d’actualisation de Bridge
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/to_bridge_eds_performance.md
canonical_url: https://help.tableau.com/current/online/fr-fr/to_bridge_eds_performance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e1e0cddaf5b124875b5c1b73ea85d3e56b7cebd891ff0567cd67d26f1923d253
description: Optimize Tableau Bridge refresh performance for embedded data sources.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Optimiser les performances d’actualisation de Bridge

Tableau Bridge prend en charge les actualisations d’extraits de sources de données publiées et de sources de données intégrées. Vous pouvez publier des sources de données afin d’élargir le public de votre analyse de données au sein de votre organisation. Les sources de données intégrées sont enregistrées dans un classeur et vous pouvez les partager facilement sans avoir à partager séparément la source de données.

Les sources de données publiées et les sources de données intégrées présentent toutes deux des avantages. En général, une actualisation de la source de données publiée via Bridge est la meilleure solution pour les tâches d’actualisation de longue durée. Une actualisation de source de données intégrée via Bridge est idéale pour les tâches d’actualisation de courte durée et pour les sources de données intégrées.

Le tableau ci-dessous présente quelques recommandations pour vous aider à choisir entre les sources de données publiées et les sources de données intégrées en fonction des performances lors de l’utilisation de Bridge.

**Remarque** : les performances peuvent varier en fonction du matériel et de l’infrastructure sur lesquels vous utilisez.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 280px;"><col style="width: 300px;"></colgroup><tbody><tr><td><b>Utiliser une source de données publiée </b></td><td><b>Utiliser une source de données intégrée</b></td></tr><tr><td>La publication de sources de données est également une étape vers la centralisation de la gestion des données. Vous pouvez partager la source de données avec plusieurs classeurs et créer des stratégies visant à minimiser la prolifération des sources de données et à aider les utilisateurs à trouver les données adaptées à leur travail. Pour plus d’informations sur les sources de données publiées, consultez <a href="https://help.tableau.com/current/pro/desktop/fr-fr/publish_datasources_about.htm">Meilleures pratiques pour les sources de données publiées</a>.</td><td>Vous ne souhaitez pas partager les sources de données. Les données sont disponibles uniquement dans le classeur et les autres utilisateurs n’ont pas la possibilité de s’y connecter.</td></tr><tr><td>Lors de la connexion à une source de données intégrée qui inclut uniquement des connexions de réseau privé ou lorsqu’il existe uniquement des connexions publiques légères ainsi que des connexions de réseau privé.</td><td>La source de données intégrée comprend de grands ensembles de données provenant d’une source de données de réseau public et des tâches de courte durée provenant de connexions de réseau privé.</td></tr><tr><td>Pour les tâches d’actualisation de longue durée et en fonction de votre déploiement Bridge, une source de données publiée peut offrir de meilleures performances.</td><td><p>Pour les tâches d’actualisation de courte durée. L’utilisation de sources de données intégrées peut ne pas fournir des performances optimales si vous anticipez un temps d’actualisation de votre source de données supérieur à 10 minutes sur une source de données publiée ou un classeur existant avec des connexions directes aux données.</p><p>Pour être sûr que les tâches d’actualisation à exécution longue n’accaparent pas toutes les ressources système et n’empêchent pas l’exécution d’autres extraits sur votre site, Tableau Cloud applique une limite temporelle, également appelée limite de délai d’expiration, de 120 minutes aux tâches d’actualisation. Voir <a href="https://help.tableau.com/current/online/en-gb/schedule_add.htm">Limite temporelle pour les actualisations d’extraits</a>.</p></td></tr></tbody></table>

## Résolution des problèmes d’actualisation d’extrait d’une source de données intégrée

Si une tâche d’actualisation atteint le délai d’expiration, vous pouvez essayer de résoudre le problème à l’aide des options suivantes.

- Réduisez la taille des extraits. Pour plus d’informations, consultez [Optimisation des extraits](https://help.tableau.com/current/server/fr-fr/perf_optimize_extracts.htm).
- En cas d’actualisation complète, l’utilisation d’une actualisation incrémentielle peut s’avérer utile dans certains cas. Pour plus d’informations, consultez [Rester dans la limite de délai d’expiration](https://help.tableau.com/current/online/fr-fr/schedule_add.htm).
- Convertissez la source de données intégrée en source de données publiée.