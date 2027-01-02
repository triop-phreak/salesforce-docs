---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e252f10ac4e1e4b2622ede8bc305038c4c93a216c8698c29e1b6943e8697271a
title: Service de données VizQL de Tableau Server
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/server_process_vizql-data-service.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/server_process_vizql-data-service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 40331e2a376563952aa2e9455e8c6ec69824ff40192aac58b2988e3eb17a94ef
description: Understand the Tableau Server VizQL Data Service (VDS) API.
---
[Passer au contenu principal](#main-content)

# Service de données VizQL de Tableau Server

Le service de données VizQL (VDS) est une API qui vous permet d’accéder aux sources de données publiées dans Tableau au moyen de requêtes programmatiques plutôt que de visualisations.

Pour assurer la haute disponibilité du service de données VizQL, configurez l’exécution d’un ou de plusieurs processus du service de données VizQL sur plusieurs nœuds du groupement.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processus</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">VizQL Data Service</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>État</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">L’état du processus VizQL Data Service est visible dans la page État, sauf si le service est désactivé. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/server-linux/fr-ca/service_viewstatus.htm" class="xref">Afficher le statut des processus du serveur</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Enregistrement</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Les fichiers journaux générés par le processus VizQL Data Service se trouvent dans <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>vizqldataservice</code>. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/server-linux/fr-ca/logs_loc.htm" class="xref">Fichiers journaux et emplacement des fichiers journaux Tableau Server</a>.</td></tr></tbody></table>

Que se passe-t-il en cas d’échec d’un processus du service de données VizQL? Les requêtes exécutées grâce au processus du service de données VizQL échoueront, avec pour conséquence de priver toutes les requêtes programmatiques d’un accès direct aux sources de données publiées dans les applications clients, d’automatiser les flux de travail, etc. L’interface utilisateur de Tableau Server et la création de visualisations ne dépendent pas du service de données VizQL pour fonctionner.

Un seul processus du service de données VizQL par défaut est exécuté sur un nœud. La haute disponibilité nécessite de configurer des instances redondantes du service de données VizQL et du service VizData. Si plusieurs processus du service de données VizQL sont en cours d’exécution, l’échec d’un seul processus entraînera l’échec de toutes les requêtes et la perte des résultats de la requête au moment de la défaillance. Toutes les demandes futures sont acheminées vers les autres processus actifs du service de données VizQL sur le groupement Tableau Server.