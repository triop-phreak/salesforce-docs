---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 815f17ebf10100abdab49ad325d89fa28f15c51b6c9fb34ffcb12adef72d8ee4
title: Service natif Tableau Server VizData
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/server_process_vizdata-native-service.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/server_process_vizdata-native-service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a99ff2ca2b6bc58e42c03636bbb3ad4820ec4c0a8bae9e9bbebea6fda64c9c3a
description: Understand the Tableau Server VizData Native Service.
---
[Passer au contenu principal](#main-content)

# Service natif Tableau Server VizData

Le service natif VizData est le service principal qui communique avec le service VizData et gère la connexion aux sources de données publiées et la session sur Tableau Server. Il est géré en interne par Tableau Server et ne peut pas être configuré par un administrateur. Les instances du service natif VizData sont automatiquement configurées sur tout nœud doté d’instances du service VizData, avec un mappage un-à-un.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processus</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> VizData Native Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>État</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">L’état du processus  VizData Native Service est visible dans la page État. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/server-linux/fr-fr/service_viewstatus.htm" class="xref">Afficher le statut des processus du serveur</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Enregistrement</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Les journaux générés par le processus  VizData Native Service se trouvent dans <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>vizdatanativeservice</code>. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/server-linux/fr-fr/logs_loc.htm" class="xref">Journaux et emplacement des fichiers journaux Tableau Server</a>.</td></tr></tbody></table>

Si le service natif VizData échoue, le processus est automatiquement redémarré par Tableau Server en quelques secondes. Les erreurs ou problèmes sont enregistrés dans `nativeapi_vizdatanativeservice_*.txt`.

Le journal `control_vizdatanativeservice_node*.log` contient des informations sur les services qui démarrent et qui sont activés.

Les instances du service natif VizData sont automatiquement augmentées ou réduites sur chaque nœud pour correspondre au nombre d’instances du service VizData et gérées en interne par Tableau. Un administrateur ne peut configurer aucun élément se rapportant au service.

Pour garantir l'intégrité de la connexion aux sources de données publiées, le service VizData et le service natif VizData doivent s’exécuter dans un état sain pour répondre aux demandes. Par défaut, les deux services sont ajoutés aux nœuds sur lesquels Data Server est installé après une mise à jour ou une nouvelle installation.