---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6b73c8ce86c4a2749db9345dfc595162f4b22cf068d02d8275f311669b63a845
title: Services de maintenance TSM Tableau Server
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server/server_process_tsm-maintenance.md
canonical_url: https://help.tableau.com/current/server/fr-fr/server_process_tsm-maintenance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 68da2c754b402bd2da68d07adbc002947fc5e6901c9c39151ddb1acfdb824a23
description: Understand the Tableau Server TSM Maintenance Services.
---
[Passer au contenu principal](#main-content)

# Services de maintenance TSM Tableau Server

Trois services de maintenance TSM sont installés sur chaque nœud du cluster : maintenance de la base de données, sauvegarde/restauration et importation/exportation de site.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processus</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Database Maintenance, Backup/Restore et Site Import/Export.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>État</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">L’état des services de maintenance TSM n’est pas visible dans la page État. Utilisez l’interface en ligne de commande TSM pour afficher l’état. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/server/fr-fr/service_viewstatus.htm" class="xref">Afficher le statut des processus du serveur</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Enregistrement</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Les journaux générés par ces processus se trouvent dans <code><code>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\</code></code>, dans les répertoires <code>databasemaintenance</code>, <code>backuprestore</code> et <code>siteimportexport </code>. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/server/fr-fr/logs_loc.htm" class="xref">Journaux et emplacement des fichiers journaux Tableau Server</a>.</td></tr></tbody></table>

Ces services restent arrêtés à moins que l’administrateur ne lance une tâche de maintenance spécifique ayant besoin d’eux. Une configuration supplémentaire de haute disponibilité n’est pas requise pour ces services. Ces services sont utilisés uniquement pour les tâches de maintenance telles que la sauvegarde et restauration et ne devraient pas avoir d’incidence sur le fonctionnement de Tableau Server pour les utilisateurs finaux.