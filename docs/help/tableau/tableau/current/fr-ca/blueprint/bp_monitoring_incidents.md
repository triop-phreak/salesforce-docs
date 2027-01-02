---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ece386f985c3208e9bd58289df1985659e0b8c41bd0f22f2b05e124805c28ea0
title: Incidents de l’outil Resource Monitoring Tool
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/blueprint/bp_monitoring_incidents.md
canonical_url: https://help.tableau.com/current/blueprint/fr-ca/bp_monitoring_incidents.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ae2dcbb1c2334c78ad77eddba9b65061137e85e2e91a34f664b3fb07d54f1217
description: Blueprint overview of the Resource Monitoring Tool for tracking Tableau Server health and incidents.
---
[Passer au contenu principal](#main-content)

# Incidents de l’outil Resource Monitoring Tool

> [!TIP]
> 
> Ce contenu fait partie de Tableau Blueprint, un cadre de maturité vous permettant d’approfondir et d’améliorer la façon dont votre organisation utilise les données pour générer de l’impact. Pour commencer votre voyage, faites notre [évaluation](https://www.tableau.com/fr-ca/learn/webinars/tableaus-blueprint-self-assessment).

Remarque : Cet article s’applique uniquement à Tableau Server.

Depuis Tableau 2019.3, l’outil [Resource Monitoring Tool](https://help.tableau.com/current/server/fr-ca/rmt-intro.htm) est offert en tant que composant du module [Tableau Advanced Management](https://help.tableau.com/current/server/fr-ca/itm_intro.htm) et donne un aperçu complet de l’état de Tableau Server, grâce à une interface utilisateur Web pour toutes les fonctionnalités. L’[agent Resource Monitoring Tool](https://help.tableau.com/current/server/fr-ca/rmt-concepts.htm#agent-service) s’exécute sur chacun des nœuds de votre groupement Tableau pour surveiller les performances et les activités. Les données recueillies sont ensuite rassemblées par le [serveur principal de Resource Monitoring Tool](https://help.tableau.com/current/server/fr-ca/rmt-concepts.htm#master-service).

Les incidents devraient être configurés et utilisés pour vous aider à détecter les situations inhabituelles, qui comprennent une variété d’événements tant pour Tableau Server que pour le serveur sur lequel il est exécuté. Les incidents globaux peuvent être configurés, mais ils peuvent être remplacés selon l’environnement. Il y a trois niveaux d’incidents : Info, avertissement et critique. Pour en savoir plus, consultez l’article [Tableau Resource Monitoring Tool – Incidents](https://help.tableau.com/v2019.3/server/fr-ca/rmt-incidents-index-incidents.htm).

En plus des événements liés au matériel et à l’environnement décrits dans l’article [Surveillance du matériel](https://help.tableau.com/current/blueprint/fr-ca/bp_hardware_monitoring.htm), les incidents sont consignés pour les raisons suivantes :

- [Échec d’extrait](https://help.tableau.com/current/server/fr-ca/rmt-incidents-extract-failure.htm) : consigné comme un avertissement lorsqu’un extrait échoue dans Tableau.
- [Requête lente](https://help.tableau.com/current/server/fr-ca/rmt-incidents-slow-query.htm) : consignée si une requête dépasse le seuil défini. Par défaut, un incident de requête lente déclenche un avertissement si une requête de données prend au moins 30 secondes pour s’exécuter.
- [Vue lente](https://help.tableau.com/current/server/fr-ca/rmt-incidents-slow-view.htm) : consignée si une requête de vue dépasse le seuil défini. Par défaut, un incident de requête lente déclenche un avertissement si l’exécution d’une requête de données demande au moins 30 secondes.
- [Agent sans licence](https://help.tableau.com/current/server/fr-ca/rmt-incidents-agents-unlicensed.htm) : consigné comme incident critique si Tableau Server ne dispose pas d’une licence adéquate pour utiliser Tableau Resource Monitoring Tool.