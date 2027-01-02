---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6ade89cc83847daf22cf7a0b434330d53223abe42d0fe4864212bad81654d662
title: Incidents Resource Monitoring Tool
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/blueprint/bp_monitoring_incidents.md
canonical_url: https://help.tableau.com/current/blueprint/fr-fr/bp_monitoring_incidents.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f490a2bf183ca3099e0278a4ac2f35238059d4f2278e1847f9866a56b7c40f28
description: Blueprint overview of the Resource Monitoring Tool for tracking Tableau Server health and incidents.
---
[Passer au contenu principal](#main-content)

# Incidents Resource Monitoring Tool

> [!TIP]
> 
> Ce contenu fait partie de Tableau Blueprint, un cadre de maturité qui vous permet de réaliser une évaluation approfondie et d’améliorer la manière dont votre organisation utilise les données pour générer un impact. Pour commencer votre parcours, répondez aux questions de notre [évaluation](https://www.tableau.com/fr-fr/learn/webinars/tableaus-blueprint-self-assessment).

Remarque : cette rubrique s'applique uniquement à Tableau Server.

À partir de Tableau 2019.3, [Resource Monitoring Tool](https://help.tableau.com/current/server/fr-fr/rmt-intro.htm) est proposé en tant que composant de [Tableau Advanced Management](https://help.tableau.com/current/server/fr-fr/itm_intro.htm) et donne un aperçu complet de l'état de Tableau Server, grâce à une interface utilisateur Web pour toutes les fonctionnalités. L'[agent Resource Monitoring Tool](https://help.tableau.com/current/server/fr-fr/rmt-concepts.htm#agent-service) s'exécute sur chacun des nœuds de votre cluster Tableau pour surveiller les performances et les activités. Les informations recueillies sont ensuite rassemblées par le [serveur maître Resource Monitoring Tool](https://help.tableau.com/current/server/fr-fr/rmt-concepts.htm#master-service).

Les incidents sont configurés et utilisés pour faciliter la détection de situations anormales, pouvant inclure différents évènements relatifs à Tableau Server et au serveur sur lequel il s'exécute. Vous pouvez configurer des incidents globaux, qui peuvent être remplacés pour chaque environnement. Il existe trois niveaux pour les incidents : Information, Avertissement et Critique. Pour en savoir plus, consultez la rubrique [Tableau Resource Monitoring Tool - Incidents](https://help.tableau.com/v2019.3/server/fr-fr/rmt-incidents-index-incidents.htm).

En plus des évènements liés au matériel et à l'environnement décrits dans la rubrique [Surveillance du matériel](https://help.tableau.com/current/blueprint/fr-fr/bp_hardware_monitoring.htm), les incidents sont consignés pour les raisons suivantes :

- [Échec des extraits](https://help.tableau.com/current/server/fr-fr/rmt-incidents-extract-failure.htm) : consigné comme Avertissement lorsqu'un extrait échoue dans Tableau.
- [Requête lente](https://help.tableau.com/current/server/fr-fr/rmt-incidents-slow-query.htm) : consigné si une requête dépasse le seuil défini. Par défaut, un incident de requête lente déclenche un avertissement si l’exécution d’une requête de données demande au moins 30 secondes.
- [Vue lente](https://help.tableau.com/current/server/fr-fr/rmt-incidents-slow-view.htm) : consigné si la requête d'une vue dépasse le seuil défini. Par défaut, un incident de vue lente déclenche un avertissement si la requête d'une vue prend au moins une minute à se charger.
- [Agents sans licence](https://help.tableau.com/current/server/fr-fr/rmt-incidents-agents-unlicensed.htm) : consigné comme Critique si Tableau Server ne dispose pas d'une licence correcte pour utiliser Tableau Resource Monitoring Tool.