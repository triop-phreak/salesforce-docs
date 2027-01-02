---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9f9667d84b88ac25e57dc1027eca1ab5ccce810c291d8f9348028170d8a61c8a
title: Agent d’administration de Tableau Server
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/server_process_admin-agent.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/server_process_admin-agent.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2f853fe52576dc60d6b269e0c53ecd725842959da5cb1e90ba36675f9b88c2b2
description: Understand the Tableau Server Administration Agent process.
---
[Passer au contenu principal](#main-content)

# Agent d’administration de Tableau Server

L’agent d’administration surveille le service de coordination pour suivre les modifications de configuration ou de topologie et fournit de nouvelles configurations à chaque service (configuration) ou déploie de nouveaux services et supprime les anciens (topologie). Il vérifie également l’état de chacun des services et remonte l’information au service de coordination. Ce processus sera automatiquement configuré sur chaque nœud du groupement durant l’installation. Aucune configuration explicite n’est requise ou possible.

L’agent d’administration peut également être appelé _Agent d’administration TSM._

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processus</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Administration Agent</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>État</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">L’état du processus  Administration Agent n’est pas visible dans la page État. Utilisez l’interface en ligne de commande TSM pour afficher l’état. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/server-linux/fr-ca/service_viewstatus.htm" class="xref">Afficher le statut des processus du serveur</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Enregistrement</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Les fichiers journaux générés par le processus  Administration Agent se trouvent dans <code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code><code>tabadminagent</code>. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/server-linux/fr-ca/logs_loc.htm" class="xref">Fichiers journaux et emplacement des fichiers journaux Tableau Server</a>.</td></tr></tbody></table>

Que se passe-t-il en cas d’échec d’un processus Agent d’administration? Tous les autres processus Tableau Server s’exécutant sur le même nœud s’afficheront comme « non disponibles » dans la page d’état de TSM. Tableau Server continuera de fonctionner comme prévu, mais vous ne pourrez pas apporter des modifications de configuration/topologie au groupement. Les processus de l’agent d’administration qui ont échoué redémarrent automatiquement tant que l’intégrité de l’ordinateur lui-même n’est pas compromise. Si l’agent d’administration ne démarre pas sur le nœud, vous pouvez essayer de démarrer le service manuellement en exécutant la commande suivante :

`sudo su -l tableau`

`systemctl --user start tabadminagent_0`