---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a46521cae1ed5bb279e62f61e536ebbbfb77934942651596c8fcc5c3fc736de3
title: Service natif VizData de Tableau Server
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/server_process_vizdata-native-service.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/server_process_vizdata-native-service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8dadf89d31e3f0adfcd38876f96c017196baa6d7b8cde3d210d10dc05a0a8fc1
description: Understand the Tableau Server VizData Native Service.
---
[Passer au contenu principal](#main-content)

# Service natif VizData de Tableau Server

Le service natif VizData est le service de base qui communique avec le service VizData et qui gère la connexion aux sources de données publiées ainsi que la session sur Tableau Server. Le service est géré en interne par Tableau Server et ne peut pas être configuré par un administrateur. Les instances du service natif VizData sont configurées automatiquement sur tout nœud doté d’instances du service VizData, avec une correspondance univoque.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processus</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> VizData Native Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>État</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">L’état du processus  VizData Native Service est visible dans la page État. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/server-linux/fr-ca/service_viewstatus.htm" class="xref">Afficher le statut des processus du serveur</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Enregistrement</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Les fichiers journaux générés par le processus  VizData Native Service se trouvent dans <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>vizdatanativeservice</code>. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/server-linux/fr-ca/logs_loc.htm" class="xref">Fichiers journaux et emplacement des fichiers journaux Tableau Server</a>.</td></tr></tbody></table>

En cas d’échec du service natif VizData, Tableau Server redémarre automatiquement le processus en quelques secondes. Les erreurs ou problèmes sont enregistrés dans `nativeapi_vizdatanativeservice_*.txt`.

Le `control_vizdatanativeservice_node*.log` contient des données sur le démarrage et l’activation du service.

Les instances du service natif VizData sont agrandies ou réduites automatiquement sur chaque nœud afin qu’elles correspondent au nombre d’instances du service VizData et soient gérées en interne par Tableau. Un administrateur ne peut effectuer aucune configuration en lien avec ce service.

Pour garantir l’intégrité de la connexion aux sources de données publiées, le service VizData et le service natif VizData doivent être en bon état fonctionnel lors du traitement des requêtes. Par défaut, les deux services sont ajoutés aux nœuds sur lesquels le serveur de données est installé après une mise à jour ou une nouvelle installation.