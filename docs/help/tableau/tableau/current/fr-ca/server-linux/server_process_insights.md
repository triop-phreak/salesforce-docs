---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 106dcc7e3d6f45316aae9d3d111f585a34f78a1b59c194c7c8857cbe6fdfc996
title: Service des connaissances
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/server_process_insights.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/server_process_insights.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0bd8d883c05a8ef4ded3a691b3418a980e75e92e1337ec0d8b52b23b6adc2e5a
description: Understand the Tableau Server Index and Search Server process based on OpenSearch.
---
[Passer au contenu principal](#main-content)

# Service des connaissances

**Version :** ajouté dans la version 2026.3.0.

Le service des connaissances prend en charge les connaissances Tableau sur Tableau Server. Il génère des connaissances en interrogeant les données via le service de données VizQL (BI à distance). Sur Tableau Server, il est utilisé par la fonctionnalité Connaissances de Tableau Agent dans les tableaux de bord. Il fonctionne conjointement avec le service de série chronologique, qui doit s’exécuter sur le même nœud.

Vous pouvez utiliser le service des connaissances avec une licence Server+. Le service des données VizQL doit également être déployé.

## Configuration du serveur

Le service des connaissances est automatiquement installé sur le nœud initial.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processus</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Insights Service (<code>insightsservice</code>)</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>État</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">L’état du processus  Insights Service est visible sur la page d’état et peut être consulté à l’aide de l’interface en ligne de commande TSM. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/server-linux/fr-ca/service_viewstatus.htm" class="xref">Afficher le statut des processus du serveur</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Enregistrement</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Les fichiers journaux générés par le processus Insights Service se trouvent dans <code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code><code>insightsservice</code>. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/server-linux/fr-ca/logs_loc.htm" class="xref">Fichiers journaux et emplacement des fichiers journaux Tableau Server</a>. Le fichier journal, nommé insightsservice_&lt;nodeid&gt;.log, fait l’objet d’une rotation lorsqu’il atteint une taille de 100&nbsp;Mo et conserve cinq sauvegardes</td></tr></tbody></table>

## Incidence d’une défaillance du service des connaissances

En cas d’arrêt imprévu du service, Tableau Server le redémarre automatiquement. S’il plante plus de trois fois en l’espace d’une minute, il est désactivé et n’est plus redémarré automatiquement. Un processus qui continue de s’exécuter, mais cesse de répondre, n’est pas redémarré automatiquement. Pendant une panne du service, seules les connaissances deviennent inaccessibles; les autres fonctionnalités de Tableau Server continuent de fonctionner, même si `tsm status` indique que le service des connaissances a cessé de fonctionner. Les requêtes en cours lors d’une panne renvoient une erreur et ne sont pas relancées.

## Topologie et configuration

Voici les exigences de topologie du service des connaissances :

- Requis sur le même nœud : chaque nœud où s’exécute le service des connaissances doit également exécuter le service de série chronologique (`timeseriesservice`) et le service de données VizQL (`vizqldataservice`). Le service de données VizQL dépend lui-même du service VizData (`vizdataservice`) situé sur ce même nœud. TSM applique cette règle lorsque vous modifiez la topologie et ajoute automatiquement le service requis s’il est absent.

- Co-implantation recommandée : n’ajoutez pas d’autres services que ceux requis ci-dessus.
- Services incompatibles sur un même nœud : aucun.
- Nombre d’instances : une seule qui s’exécute par défaut sur le nœud initial (en cas de mise à niveau, elle est ajoutée au premier nœud où s’exécute le service de données VizQL). Le service est facultatif et prend en charge plusieurs instances; la limite standard de 8 instances d’un processus par nœud s’applique.

## Haute disponibilité

Le service des connaissances est une instance unique par défaut qui s’exécute sur le nœud initial. Pour assurer la haute disponibilité du service des connaissances, configurez une instance sur chacun d’au moins deux nœuds. Chacun de ces nœuds doit également exécuter le service de série chronologique, le service de données VizQL et le service VizData.

Nous recommandons d’ajouter des instances sur d’autres nœuds plutôt que d’exécuter plusieurs instances sur un même nœud.

Lorsque plusieurs processus du service des connaissances sont exécutés, la défaillance de l’un n’affecte pas les autres instances, et les nouvelles requêtes peuvent être dirigées vers les instances qui fonctionnent encore. Les requêtes en cours sur l’instance ayant planté renvoient une erreur et ne sont pas relancées.

## Recommandations relatives aux performances et à l’évolutivité

Le service des connaissances est léger et ne comporte aucun paramètre de réglage pour les administrateurs. Le facteur contraignant est l’UCT de VizQL Server, et non le service des connaissances. Si les connaissances sont lentes, surveillez et ajustez la capacité de VizQL Server et du service de données VizQL avant d’ajouter des instances du service des connaissances.