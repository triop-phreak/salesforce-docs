---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 32b8efd603fb04e9a5e101748351830ed4fc612a236bf389cba66a256a464f78
title: Service VizData de Tableau Server
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/server_process_vizdata-service.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/server_process_vizdata-service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 572432e59b1e7fcf329f9c1ed24b2b0dfffe4aa8665efee78b4a815deb0d2a82
description: Understand the Tableau Server VizData Service for published data sources.
---
[Passer au contenu principal](#main-content)

# Service VizData de Tableau Server

Le service VizData (vizdataservice) est le nouveau service qui gère les connexions aux sources de données publiées sur Tableau Server. Les requêtesdes classeurs adressées aux sources de données publiées sur Tableau Server sont traitées par le service VizData. Les requêtes de flux Prep et du catalogue de données sont gérées par le serveur de données.

Pour garantir une haute disponibilité du service VizData, configurez un ou plusieurs processus du service VizData sur plusieurs nœuds du groupement Tableau Server.

**Remarque :** Depuis la version 2024.2.3, au moins une instance du service VizData est requise pour une installation de Tableau Server.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processus</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> VizData Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>État</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">L’état du processus  VizData Service est visible dans la page État. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/server-linux/fr-ca/service_viewstatus.htm" class="xref">Afficher le statut des processus du serveur</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Enregistrement</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Les fichiers journaux générés par le processus  VizData Service se trouvent dans <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>vizdataservice</code>. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/server-linux/fr-ca/logs_loc.htm" class="xref">Fichiers journaux et emplacement des fichiers journaux Tableau Server</a>.</td></tr></tbody></table>

Que se passe-t-il en cas d’échec d’un service VizData? Les requêtes adressées aux sources de données publiées et qui sont traitées par cette instance échoueront (échec du rendu de la vue du classeur), mais les requêtes ultérieures seront acheminées vers d’autres instances du service VizData qui s’exécutent. En supposant que le nœud contenant le service VizData défaillant continue de s’exécuter, les processus défaillants devraient être redémarrés automatiquement par Tableau Server.

Le `control_vizdataservice_node*.log` contient des données sur le démarrage et l’activation du service.

Le `vizdataservice_node*.log` contient les erreurs ou problèmes rencontrés.

Le service VizData remplace une partie du trafic client en provenance du serveur de données lorsque les clients interrogent les sources de données publiées sur Tableau Server et s’y connectent. En cas d’échec des processus du service VizData, les requêtes exécutées via le service VizData échoueront. Les classeurs ne pourront plus interroger ou se connecter aux sources de données publiées.

### Recommandations

Nous vous recommandons de configurer une instance du service VizData sur un nœud avec les mêmes instances que le serveur de données et d’activer les deux services sur un nœud, de manière à fournir et gérer les connexions aux sources de données publiées sur Tableau Server pour divers clients.

Nous vous recommandons de configurer une instance du service VizData sur chacun des nœuds où vous déployez le serveur de données. Ensemble, ces services vont fournir et gérer les connexions aux sources de données publiées sur Tableau Server. L’ajout d’instances supplémentaires du service VizData à d’autres nœuds entraîne une duplication des processus et réduit le risque d’indisponibilité des classeurs sur les nœuds du service VizData.

À terme, le service VizData remplacera le serveur de données en termes de connexion à la source de données publiée sur Tableau Server. Entre-temps, il continuera de coexister avec le service du serveur de données par souci de rétrocompatibilité.