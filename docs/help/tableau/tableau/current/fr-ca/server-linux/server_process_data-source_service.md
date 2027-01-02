---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0758179b3815e5b2371395160dbfa3283b2f3803088c7c11bf691eb42197f5ce
title: Service de propriétés de sources de données Tableau Server
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/server_process_data-source_service.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/server_process_data-source_service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 17a05b82d4b75212277575ea159760d40b74bb4bae27e7f5d3352478f02eae5e
description: Understand the Tableau Server Data Source Properties service.
---
[Passer au contenu principal](#main-content)

# Service de propriétés de sources de données Tableau Server

Introduit dans la version 2020.1.0, le service de propriétés de sources de données Tableau Server fournit des métadonnées pour la source de données publiée depuis le serveur d’applications (VizPortal) aux services client tels que Parlez aux données.

> [!WARNING]
> 
> **Remarque** : La fonctionnalité Parlez aux données de Tableau a été retirée de Tableau Cloud février 2024 et de Tableau Server version 2024.2.

Une instance du service Propriété des sources de données est configurée sur le nœud initial de Tableau Server. Vous pouvez ajouter des instances supplémentaires sur le nœud initial ou sur d’autres nœuds dans une installation distribuée. Vous devez configurer au moins une instance du service De propriétés de sources de données sur n’importe quel nœud sur lequel une instance du serveur d’applications est installée.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processus</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Service de propriétés de sources de données</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>État</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">L’état du service de propriétés de sources de données s’affiche dans la page d’état et depuis la ligne de commande à l’aide de la commande<code> tsm status -v</code>. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/server-linux/fr-ca/service_viewstatus.htm" class="xref">Afficher le statut des processus du serveur</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Enregistrement</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Les fichiers journaux générés par le service de propriétés de sources de données se trouvent dans <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>tdsservice</code>. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/server-linux/fr-ca/logs_loc.htm" class="xref">Fichiers journaux et emplacement des fichiers journaux Tableau Server</a>.</td></tr></tbody></table>

## Fichiers journaux du service de propriétés de sources de données

Le service de propriétés de sources de données crée deux ensembles de fichiers journaux :

- `control-tdsservice*.log`. Ces fichiers journaux contiennent des données sur le démarrage et l’activation du service.
- `tdsservice_*.log`. Les erreurs ou problèmes sont enregistrés ici.

Pour plus d’informations, consultez [Instantanés de fichiers journaux (archives de fichiers journaux)](https://help.tableau.com/current/server-linux/fr-ca/logs_archive.htm).

## Service de propriétés de sources de données dans un groupement multinœuds

La façon dont vous configurez le service de propriétés de sources de données dans un groupement multinœuds dépend de la façon dont vous configurez vos nœuds. Dans toute installation de Tableau Server, vous devez avoir au moins une instance du service. En outre, vous devez configurer au moins une instance des propriétés de sources de données sur n’importe quel nœud configuré avec le serveur d’applications (VizPortal).