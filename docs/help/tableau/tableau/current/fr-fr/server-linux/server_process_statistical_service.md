---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4aa9f81cf37cde909552f32069cf2312870aba478bdc1257298982f1e78fb8a6
title: Service de statistiques de Tableau
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/server_process_statistical_service.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/server_process_statistical_service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4347f65bf53adaa8b7d947479573b25e5936ea9def2d0738cf3edcc31c8ddea6
description: Understand the retired Tableau Statistical Service for Explain Data.
---
[Passer au contenu principal](#main-content)

# Service de statistiques de Tableau

Le service de statistiques de Tableau gère le moteur de statistiques derrière les fonctions d’explication des données et de modélisation prédictive sur Tableau Server. Ce service est disponible dans Tableau Server 2022.1 à 2023.1.x.

**Remarque :** le service de statistiques a été supprimé dans la version 2023.3.0 et n’apparaît plus dans la page d’état ou dans la sortie de la commande tsm status.

## Configuration du serveur

Le service de statistiques de Tableau est automatiquement installé sur n’importe quel nœud où VizQL est installé.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processus</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Tableau Statistical Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>État</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">L’état du processus  Tableau Statistical Service est visible sur la page d’état et peut être consulté à l’aide de l’interface en ligne de commande TSM. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/server-linux/fr-fr/service_viewstatus.htm" class="xref">Afficher le statut des processus du serveur</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Enregistrement</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Les journaux générés par le processus  Tableau Statistical Service se trouvent dans <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>statsservice</code>. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/server-linux/fr-fr/logs_loc.htm" class="xref">Journaux et emplacement des fichiers journaux Tableau Server</a>.</td></tr></tbody></table>

## Incidence d’une défaillance du service de statistiques de Tableau

Si le service de statistique de Tableau cesse de fonctionner, Explique-moi les données ne sera pas disponible et il n’y aura pas de rendu des vues contenant des calculs avec les fonctions prédictives MODEL\_PERCENTILE et MODEL\_QUANTILE.

## Performances

En cas d’utilisation accrue des fonctions d’Explique-moi les données ou de modélisation prédictive dans Tableau Server, vous pouvez bénéficier de l’installation d’instances supplémentaires du service de statistiques de Tableau sur les nœuds exécutant VizQL. Pour plus d’informations sur la configuration de la topologie d’un nœud Tableau Server, voir [Configurer les nœuds](https://help.tableau.com/current/server-linux/fr-fr/config_nodes.htm).

## Fichiers journaux

Le service de statistiques crée deux ensembles de fichiers journaux :

- `control_statsservice*.log` : ces journaux contiennent des informations sur le démarrage et l’activation du service.
- `stdout_statsservice_*.log` : ces journaux contiendront des informations sur l’état et les erreurs.

Pour plus d’informations, consultez [Journaux et emplacement des fichiers journaux Tableau Server](https://help.tableau.com/current/server-linux/fr-fr/logs_loc.htm).