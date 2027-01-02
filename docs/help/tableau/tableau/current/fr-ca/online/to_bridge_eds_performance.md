---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b3e806e5c28f705e98f776bcf099e02f93c168c16a8a0ab37ef62a8c43bd14d1
title: Optimisation des performances d’actualisation Bridge
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/to_bridge_eds_performance.md
canonical_url: https://help.tableau.com/current/online/fr-ca/to_bridge_eds_performance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8fd02b704dc4edbaccb8820bf1ebb48417e2427cd87b384b3011b1f77bc3f899
description: Optimize Tableau Bridge refresh performance for embedded data sources.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Optimisation des performances d’actualisation Bridge

Tableau Bridge prend en charge les actualisations d’extraits de sources de données publiées et de sources de données intégrées. Les sources de données publiées vous permettent d’élargir le public de vos analyses de données au sein de votre organisation. Les sources de données intégrées sont enregistrées dans un classeur et peuvent être partagées facilement sans avoir à partager séparément la source de données.

Les sources de données publiées et les sources de données intégrées présentent des avantages. En général, l’utilisation d’une source de données publiée constitue la meilleure solution pour les tâches d’actualisation de longue durée. L’utilisation de Bridge pour l’actualisation d’une source de données intégrée est idéale pour les tâches d’actualisation de courte durée et pour les sources de données intégrées.

Le tableau ci-dessous présente quelques recommandations pour vous aider à choisir entre les sources de données publiées et les sources de données intégrées, en fonction des performances avec Bridge.

**Remarque** : Les performances peuvent varier en fonction du matériel et de l’infrastructure sur lesquels vous travaillez.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 280px;"><col style="width: 300px;"></colgroup><tbody><tr><td><b>Utiliser une source de données publiée </b></td><td><b>Utiliser une sources de données intégrées</b></td></tr><tr><td>La publication de sources de données est également une étape vers la centralisation de la gestion des données. Vous pouvez partager la source de données avec plusieurs classeurs et créer des stratégies visant à minimiser la prolifération des sources de données et à aider les utilisateurs à trouver les données adaptées à leur travail. Pour plus d’informations sur les sources de données publiées, voir <a href="https://help.tableau.com/current/pro/desktop/fr-ca/publish_datasources_about.htm">Meilleures pratiques pour les sources de données publiées</a>.</td><td>Il est préférable de ne pas partager les sources de données. Les données sont disponibles uniquement dans le classeur; elles ne sont pas disponibles pour une connexion par les autres utilisateurs.</td></tr><tr><td>Lors de la connexion à une source de données intégrée qui inclut uniquement des connexions réseau privées ou lorsqu’il existe uniquement des connexions publiques légères ainsi que des connexions réseau privées.</td><td>La source de données intégrée comprend de grands ensembles de données provenant d’une source de données de réseau public et des tâches de courte durée provenant de connexions de réseau privé.</td></tr><tr><td>Pour les tâches d’actualisation de longue durée et en fonction de votre déploiement Bridge, une source de données publiée peut offrir de meilleures performances.</td><td><p>Pour les tâches d’actualisation de courte durée. L’utilisation de sources de données intégrées peut ne pas offrir des performances optimales si le temps d’actualisation de votre source de données est censé être supérieur à 10&nbsp;minutes pour une source de données publiée ou un classeur existant avec des connexions directes aux données.</p><p>Pour vous assurer que les tâches d’actualisation de longue durée n’accaparent pas toutes les ressources du système et n’empêchent pas l’actualisation d’autres extraits sur votre site, Tableau Cloud applique une limite de délai d’expiration de 120&nbsp;minutes aux tâches d’actualisation. <a href="https://help.tableau.com/current/online/fr-ca/schedule_add.htm">Limite de délai d’exécution pour les actualisations d’extraits</a>.</p></td></tr></tbody></table>

## Dépannage d’une actualisation d’extrait de source de données intégrée

Si une tâche d’actualisation atteint la limite du délai d’expiration, vous pouvez essayer de résoudre le problème à l’aide des options suivantes.

- Réduisez la taille des extraits. Pour plus d’informations, consultez [Optimisation des extraits](https://help.tableau.com/current/server/fr-ca/perf_optimize_extracts.htm).
- Si vous utilisez une actualisation complète, l’utilisation d’une actualisation incrémentielle peut s’avérer utile dans certains cas. Pour plus d’informations, consultez [Rester dans la limite de délai d’expiration](https://help.tableau.com/current/online/fr-ca/schedule_add.htm).
- Convertissez la source de données intégrée en source de données publiée.