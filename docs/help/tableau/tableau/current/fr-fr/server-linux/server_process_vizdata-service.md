---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c1da11b1f8265430db50327eb798483a74dfa804b939978190a0feb48e41085b
title: Service Tableau Server VizData
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/server_process_vizdata-service.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/server_process_vizdata-service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b287afcb20e9d7874ba74bfe5b0dffafae8eb222ecb86c7ffdbed615218e32b5
description: Understand the Tableau Server VizData Service for published data sources.
---
[Passer au contenu principal](#main-content)

# Service Tableau Server VizData

Le service VizData (vizdataservice) est le nouveau service qui gère les connexions aux sources de données publiées sur Tableau Server. Les requêtes de classeurs adressées aux sources de données publiées sur Tableau Server sont traitées par le service VizData. Les requêtes de flux Prep et de données Catalog sont gérées par Data Server.

Pour garantir une haute disponibilité du service VizData, configurez un ou plusieurs processus de ce service sur plusieurs nœuds du cluster Tableau Server.

**Remarque :** à partir de la version 2024.2.3, au moins une instance du service VizData est requise pour une installation de Tableau Server.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processus</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> VizData Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>État</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">L’état du processus  VizData Service est visible dans la page État. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/server-linux/fr-fr/service_viewstatus.htm" class="xref">Afficher le statut des processus du serveur</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Enregistrement</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Les journaux générés par le processus  VizData Service se trouvent dans <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>vizdataservice</code>. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/server-linux/fr-fr/logs_loc.htm" class="xref">Journaux et emplacement des fichiers journaux Tableau Server</a>.</td></tr></tbody></table>

Que se passe-t-il en cas d’échec d’un service VizData ? Les requêtes adressées aux sources de données publiées traitées par cette instance échoueront (impossibilité de restituer la vue du classeur), mais les requêtes suivantes seront acheminées vers d’autres instances du service VizData en cours d’exécution. En supposant que le nœud contenant le service VizData continue de s’exécuter, le processus défaillant devrait être redémarré automatiquement par Tableau Server.

Le journal `control_vizdataservice_node*.log` contient des informations sur les services qui démarrent et qui sont activés.

Le journal `vizdataservice_node*.log` contient les erreurs ou les problèmes rencontrés.

Le service VizData remplace une partie du trafic client de Data Server vers le service VizData lorsque les clients interrogent les sources de données publiées sur Tableau Server et s’y connectent. En cas d’échec du processus de service VizData, les requêtes exécutées via ce service échoueront. Les classeurs perdront la capacité d’interroger les sources de données publiées ou de s’y connecter.

### Recommandations

Nous vous recommandons de configurer une instance du service VizData sur le même nœud que celui où vous déployez Data Server et d’activer les deux services sur un nœud afin de fournir et gérer les connexions et publier des sources de données sur Tableau Server pour différents clients.

Nous vous recommandons de configurer une instance du service VizData sur chacun des nœuds où vous déployez Data Server. Ensemble, les services fourniront et géreront les connexions vers les sources de données publiées sur Tableau Server. L’ajout d’instances supplémentaires du service VizData à d’autres nœuds fournit une duplication supplémentaire des processus et réduit ainsi la possibilité d’interruptions des classeurs en cas de problème avec l’un des services VizData.

À terme, le service VizData remplacera Data Server pour ce qui est de la connexion aux sources de données publiées sur Tableau Server. En attendant, il continuera de coexister avec le service Data Server pour des raisons de compatibilité descendante.