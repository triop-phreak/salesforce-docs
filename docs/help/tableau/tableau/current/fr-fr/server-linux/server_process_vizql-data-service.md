---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 453f9db335149bb016e36779cd50f66687f2774025c2a37a8707f96b699cd1a9
title: Service de données VizQL de Tableau Server
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/server_process_vizql-data-service.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/server_process_vizql-data-service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5f14fb1676308d01518b64ff3831e4a03b3704e4da098300955fe5a1c6a4053f
description: Understand the Tableau Server VizQL Data Service (VDS) API.
---
[Passer au contenu principal](#main-content)

# Service de données VizQL de Tableau Server

Le service de données VizQL est une API (interface de programmation d’applications) qui vous permet d’accéder aux sources de données publiées dans Tableau via des requêtes programmatiques plutôt que des visualisations.

Pour assurer la haute disponibilité du serveur de données VizQL, configurez un ou plusieurs processus de service de données VizQL sur plusieurs nœuds du cluster.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processus</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">VizQL Data Service</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>État</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">L’état du processus VizQL Data Service est visible dans la page État à moins que le service n’ait été désactivé. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/server-linux/fr-fr/service_viewstatus.htm" class="xref">Afficher le statut des processus du serveur</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Enregistrement</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Les journaux générés par le processus VizQL Data Service se trouvent dans <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>vizqldataservice</code>. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/server-linux/fr-fr/logs_loc.htm" class="xref">Journaux et emplacement des fichiers journaux Tableau Server</a>.</td></tr></tbody></table>

Que se passe-t-il en cas d’échec d’un processus de service de données VizQL ? Les requêtes exécutées via le processus de service de données VizQL échoueront. Toutes les requêtes programmatiques perdront alors l’accès aux sources de données publiées dans les applications client, les workflows automatisés, etc. L’interface utilisateur de Tableau Server et la création de visualisations ne dépendent pas du service de données VizQL pour fonctionner.

Par défaut, un seul processus de service de données VizQL s’exécute sur un nœud. La haute disponibilité nécessite la configuration d’instances redondantes de service de données VizQL et de service VizData. Si plusieurs processus de service de données VizQL sont en cours d’exécution, l’échec d’un seul processus entraînera l’échec de toutes les requêtes et la perte des résultats de la requête au moment de la défaillance. Toutes les demandes futures sont routées vers les autres processus actifs de service de données VizQL sur le cluster Tableau Server.