---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 868362d8b29fddf60d22abe059514d15e2d631ca28451c1c3118d1520ceebbd7
title: Services de maintenance TSM Tableau Server
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/server-linux/server_process_tsm-maintenance.md
canonical_url: https://help.tableau.com/v0.0/server-linux/fr-ca/server_process_tsm-maintenance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8aba208730a2b7a51476084c013f10ee248d9f67d44b5ee5bf9880fe948ca522
description: Understand the Tableau Server TSM Maintenance Services.
---
[Passer au contenu principal](#main-content)

# Services de maintenance TSM Tableau Server

Trois services de maintenance TSM sont installés sur chaque nœud du groupement : maintenance de la base de données, sauvegarde/restauration et importation/exportation de site.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processus</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Database Maintenance, Backup/Restore et Site Import/Export.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>État</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">L’état des services de maintenance TSM n’est pas visible dans la page État. Utilisez l’interface en ligne de commande TSM pour afficher l’état. Pour plus d’informations, consultez <a href="https://help.tableau.com/v0.0/server-linux/fr-ca/service_viewstatus.htm" class="xref">Afficher le statut des processus du serveur</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Enregistrement</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Les fichiers journaux générés par le processus  Service Manager se trouvent dans <code> <code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code></code>, dans les répertoires <code>databasemaintenance</code>, <code>backuprestore</code> et <code>siteimportexport </code>. Pour plus d’informations, consultez <a href="https://help.tableau.com/v0.0/server-linux/fr-ca/logs_loc.htm" class="xref">Fichiers journaux et emplacement des fichiers journaux Tableau Server</a>.</td></tr></tbody></table>

Ces services restent arrêtés à moins que l’administrateur ne lance une tâche de maintenance spécifique ayant besoin d’eux. Une configuration supplémentaire de haute disponibilité n’est pas requise pour ces services. Ces services sont utilisés uniquement pour les tâches de maintenance telles que la sauvegarde et restauration et ne devraient pas avoir d’incidence sur le fonctionnement de Tableau Server pour les utilisateurs finaux.