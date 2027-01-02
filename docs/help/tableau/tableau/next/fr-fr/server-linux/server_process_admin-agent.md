---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1af4faad31f3745cb1b14b13396ac5d8a5324c1cc1800df643204ec5c5878bf7
title: Agent d’administration de Tableau Server
collection: tableau
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/next/fr-fr/server-linux/server_process_admin-agent.md
canonical_url: https://help.tableau.com/v0.0/server-linux/fr-fr/server_process_admin-agent.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c1580bf6e01134d3be03882b3a22200adff5289fbb08d9945736789483e449df
description: Understand the Tableau Server Administration Agent process.
---
[Passer au contenu principal](#main-content)

# Agent d’administration de Tableau Server

L’agent d’administration surveille le service de coordination pour suivre les modifications de configuration ou de topologie et fournit de nouvelles configurations à chaque service (configuration) ou déploie de nouveaux services et supprime les anciens (topologie). Il vérifie également l’état de chacun des services et remonte l’information au service de coordination. Ce processus sera automatiquement configuré sur chaque nœud du cluster durant l’installation. Aucune configuration explicite n’est requise ou possible.

L’agent d’administration peut également être appelé _Agent d’administration TSM._

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processus</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Administration Agent</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>État</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">L’état du processus  Administration Agent n’est pas visible dans la page État. Utilisez l’interface en ligne de commande TSM pour afficher l’état. Pour plus d’informations, consultez <a href="https://help.tableau.com/v0.0/server-linux/fr-fr/service_viewstatus.htm" class="xref">Afficher le statut des processus du serveur</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Enregistrement</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Les journaux générés par le processus  Administration Agent se trouvent dans <code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code><code>tabadminagent</code>. Pour plus d’informations, consultez <a href="https://help.tableau.com/v0.0/server-linux/fr-fr/logs_loc.htm" class="xref">Journaux et emplacement des fichiers journaux Tableau Server</a>.</td></tr></tbody></table>

Que se passe-t-il en cas d’échec d’un processus Agent d’administration ? Tous les autres processus Tableau Server s’exécutant sur le même nœud s’afficheront comme « non disponibles » dans la page d’état de TSM. Tableau Server continuera de fonctionner comme prévu, mais vous ne pourrez pas apporter des modifications de configuration/topologie au cluster. Les processus de l’agent d’administration qui ont échoué redémarrent automatiquement tant que l’intégrité de l’ordinateur lui-même n’est pas compromise. Si l’agent d’administration ne démarre pas sur le nœud, vous pouvez essayer de démarrer le service manuellement en exécutant la commande suivante :

`sudo su -l tableau`

`systemctl --user start tabadminagent_0`