---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d6d26b57e674b77e3d2b18eaa98678257e6c5d994d56dcfb57b80f873cec52df
title: Services de maintenance TSM Tableau Server
collection: tableau
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/next/fr-fr/server/server_process_tsm-maintenance.md
canonical_url: https://help.tableau.com/v0.0/server/fr-fr/server_process_tsm-maintenance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8e4ca783883ffb11e6c853f2d909f96d67bf0fcc7fb044cc21f9c97d5d613474
description: Understand the Tableau Server TSM Maintenance Services.
---
[Passer au contenu principal](#main-content)

# Services de maintenance TSM Tableau Server

Trois services de maintenance TSM sont installés sur chaque nœud du cluster : maintenance de la base de données, sauvegarde/restauration et importation/exportation de site.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processus</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Database Maintenance, Backup/Restore et Site Import/Export.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>État</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">L’état des services de maintenance TSM n’est pas visible dans la page État. Utilisez l’interface en ligne de commande TSM pour afficher l’état. Pour plus d’informations, consultez <a href="https://help.tableau.com/v0.0/server/fr-fr/service_viewstatus.htm" class="xref">Afficher le statut des processus du serveur</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Enregistrement</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Les journaux générés par ces processus se trouvent dans <code><code>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\</code></code>, dans les répertoires <code>databasemaintenance</code>, <code>backuprestore</code> et <code>siteimportexport </code>. Pour plus d’informations, consultez <a href="https://help.tableau.com/v0.0/server/fr-fr/logs_loc.htm" class="xref">Journaux et emplacement des fichiers journaux Tableau Server</a>.</td></tr></tbody></table>

Ces services restent arrêtés à moins que l’administrateur ne lance une tâche de maintenance spécifique ayant besoin d’eux. Une configuration supplémentaire de haute disponibilité n’est pas requise pour ces services. Ces services sont utilisés uniquement pour les tâches de maintenance telles que la sauvegarde et restauration et ne devraient pas avoir d’incidence sur le fonctionnement de Tableau Server pour les utilisateurs finaux.