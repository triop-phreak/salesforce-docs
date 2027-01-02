---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e03921d1ed5583edb9c7baf3696e73d6af6be1387970c37952fb62fcc015a83b
title: Service Métriques de Tableau Server
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/server_process_metrics.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/server_process_metrics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2f150f7cc7ee2a5bc426ca70992be651647c4595c51fa26f69c0f2eb3388cb1b
description: Understand the retired Tableau Server Metrics Service.
---
[Passer au contenu principal](#main-content)

# Service Métriques de Tableau Server

**Suppression de l’ancienne fonctionnalité Métriques**

L’ancienne fonctionnalité Métriques de Tableau sera supprimée de Tableau Cloud en février 2024 et de Tableau Server version 2024.2. En octobre 2023, Tableau a supprimé la possibilité d’intégrer d’anciennes métriques dans Tableau Cloud et Tableau Server version 2023.3. Avec Tableau Pulse, nous avons développé une expérience améliorée pour suivre les métriques et poser des questions sur vos données. Pour plus d’informations, consultez [Créer des métriques avec Tableau Pulse](https://help.tableau.com/current/online/fr-fr/pulse_create_metrics.htm) pour en savoir plus sur la nouvelle expérience et [Créer et dépanner des métriques (supprimé)](https://help.tableau.com/current/online/fr-fr/metrics_create.htm) au sujet de la fonctionnalité supprimée.

Le service Métriques est responsable de la lecture et de l’écriture des données de métriques dans Tableau Server. Ce service est nécessaire pour que les métriques fonctionnent correctement. Pour assurer la haute disponibilité du service Métriques, configurez une ou plusieurs instances du serveur de cache sur plusieurs nœuds du cluster. Nous vous recommandons de configurer au moins une instance sur chaque nœud exécutant le serveur d’applications (VizPortal).

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processus</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Metrics Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>État</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">L’état du Metrics Service s’affiche dans la page d’état TSM et depuis la ligne de commande à l’aide de la commande <code>tsm status -v</code>. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/server-linux/fr-fr/service_viewstatus.htm" class="xref">Afficher le statut des processus du serveur</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Enregistrement</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Les journaux générés par le processus  Metrics Service se trouvent dans <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>metrics</code>. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/server-linux/fr-fr/logs_loc.htm" class="xref">Journaux et emplacement des fichiers journaux Tableau Server</a>.</td></tr></tbody></table>

## Incidence d’une défaillance du service Métriques

Le service Métriques est nécessaire pour que les métriques fonctionnent correctement sur Tableau Server. Afin de minimiser les problèmes, installez plusieurs instances du service dans votre installation de serveur. Si vous avez une instance à nœud unique de Tableau Server, configurez au moins deux instances du service sur votre nœud. Si le service Métriques cesse de fonctionner, toutes les demandes de métriques en cours échoueront. Les demandes suivantes sont acheminées vers une instance opérationnelle du service.

## Service Métriques dans un cluster multi-nœuds

Le service Métriques est nécessaire pour que les métriques fonctionnent correctement sur Tableau Server. Afin de minimiser les problèmes, installez plusieurs instances du service dans votre installation de serveur. Dans les installations distribuées, nous vous recommandons de configurer au moins une instance du service Métriques sur chaque nœud exécutant le serveur d’applications (VizPortal) afin d’assurer la redondance et des performances optimales.

## Fichiers journaux du service Métriques

Le service Métriques crée deux ensembles de fichiers journaux :

- `control-metrics*.log`. Ces journaux contiennent des informations sur le démarrage et l’activation du service.
- `metrics_*.log`. Les erreurs ou problèmes sont enregistrés ici.

Pour plus d’informations, consultez [Instantanés de fichiers journaux (archives de journaux)](https://help.tableau.com/current/server-linux/fr-fr/logs_archive.htm).