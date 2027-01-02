---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d37d894aa9f4d908e2babfeb028ecfa8ccf0a51fba028024cf1b006d17a44ae9
title: Service Statistiques de Tableau
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/server_process_statistical_service.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/server_process_statistical_service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bd60b37d7e530532b968c9f533fe2a96fa3ef9d570df47677b1c84de3726ebdf
description: Understand the retired Tableau Statistical Service for Explain Data.
---
[Passer au contenu principal](#main-content)

# Service Statistiques de Tableau

Le service Statistiques de Tableau gère le moteur statistique derrière les fonctions d’explication des données et de modélisation prédictive sur Tableau Server. Ce service est disponible dans Tableau Server 2022.1 jusqu’à Tableau Server 2023.1.x.

**Remarque :** Le service Statistiques a été retiré dans la version 2023.3.0 et n’apparaît plus dans la page d’état ni dans la sortie de la commande d’état TSM.

## Configuration du serveur

Le service Statistiques de Tableau est automatiquement installé sur n’importe quel nœud où VizQL est installé.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processus</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Tableau Statistical Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>État</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">L’état du processus  Tableau Statistical Service est visible sur la page d’état et peut être consulté à l’aide de l’interface en ligne de commande TSM. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/server-linux/fr-ca/service_viewstatus.htm" class="xref">Afficher le statut des processus du serveur</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Enregistrement</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Les fichiers journaux générés par le processus  Tableau Statistical Service se trouvent dans <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>statsservice</code>. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/server-linux/fr-ca/logs_loc.htm" class="xref">Fichiers journaux et emplacement des fichiers journaux Tableau Server</a>.</td></tr></tbody></table>

## Impact en cas d’échec du service statistique Tableau

Si le service statistique de Tableau cesse de fonctionner, l’option Expliquer les données ne sera pas disponible et les vues contenant des calculs avec les fonctions prédictives MODEL\_PERCENTILE et MODEL\_QUANTILE ne seront pas rendues.

## Performances

En cas d’utilisation accrue des fonctions d’explication des données ou de modélisation prédictive sur Tableau Server, vous pouvez bénéficier de l’installation d’instances supplémentaires du service statistique Tableau sur les nœuds exécutant VizQL. Pour plus d’informations sur la configuration de la topologie d’un nœud Tableau Server, consultez [Configurer les nœuds](https://help.tableau.com/current/server-linux/fr-ca/config_nodes.htm).

## Fichiers journaux

Le service statistique crée deux ensembles de fichiers journaux :

- `control_statsservice*.log` : ces fichiers journaux contiennent des données sur le démarrage et l’activation du service.
- `stdout_statsservice_*.log` : ces fichiers journaux contiennent des informations sur l’état et les erreurs.

Pour plus d’informations, consultez [Fichiers journaux et emplacement des fichiers journaux Tableau Server](https://help.tableau.com/current/server-linux/fr-ca/logs_loc.htm).