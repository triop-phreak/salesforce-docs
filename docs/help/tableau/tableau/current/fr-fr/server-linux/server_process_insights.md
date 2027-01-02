---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 274800b7fb568d65a7664abcc62690c70ee83b8070ac2adf490d31f21fc0e767
title: Service d’insights
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/server_process_insights.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/server_process_insights.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 79849c41d388bbcc5e4a194dd4bc82907a9df72d578b9d437f8239b0dad6a1f5
description: Understand the Tableau Server Index and Search Server process based on OpenSearch.
---
[Passer au contenu principal](#main-content)

# Service d’insights

**Version :** ajouté dans la version 2026.3.0.

Le service d’insights prend en charge les insights Tableau sur Tableau Server.Il génère des insights en interrogeant les données via le service de données VizQL (Headless BI).Sur Tableau Server, il est utilisé par la fonctionnalité Insights de Tableau Agent dans les tableaux de bord.Il fonctionne conjointement avec Time Series Service, qui doit s’exécuter sur le même nœud.

Le service d’insights est disponible si vous possédez une licence Server+.Le service de données VizQL doit également être déployé.

## Configuration du serveur

Le service d’insights est automatiquement installé sur le nœud initial.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processus</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Insights Service (<code>insightsservice</code>)</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>État</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">L’état du processus  Insights Service est visible sur la page d’état et peut être consulté à l’aide de l’interface en ligne de commande TSM.Pour plus d’informations, consultez <a href="https://help.tableau.com/current/server-linux/fr-fr/service_viewstatus.htm" class="xref">Afficher le statut des processus du serveur</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Enregistrement</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Les journaux générés par le processus Insights Service se trouvent dans <code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code><code>insightsservice</code>.Pour plus d’informations, consultez <a href="https://help.tableau.com/current/server-linux/fr-fr/logs_loc.htm" class="xref">Journaux et emplacement des fichiers journaux Tableau Server</a>.Le fichier journal s’appelle insightsservice_&lt;nodeid&gt;.log et effectue une rotation à 100 Mo, en conservant 5&nbsp;sauvegardes</td></tr></tbody></table>

## Incidence d’une défaillance du service d’insights

Si le service s’arrête de manière inattendue, Tableau Server le redémarre automatiquement.S’il échoue plus de 3 fois en 60 secondes, il est désactivé et n’est plus redémarré automatiquement.Un processus encore en cours d’exécution mais qui a cessé de répondre n’est pas redémarré automatiquement.Tant que le service est arrêté, seuls les insights sont indisponibles. Les autres processus Tableau Server continuent de fonctionner, bien que `tsm status` indique que le service d’insights n’est pas en cours d’exécution.Les demandes qui étaient en cours au moment de l’échec renvoient une erreur et ne sont pas réexécutées.

## Topologie et configuration

Le service d’insights présente les exigences de topologie suivantes :

- Requis sur le même nœud : chaque nœud exécutant le service d’insights doit également exécuter Time Series Service (`timeseriesservice`) et le service de données VizQL (`vizqldataservice`).Le service de données VizQL nécessite à son tour le service VizData (`vizdataservice`) sur ce nœud.TSM applique cette règle lorsque vous modifiez la topologie et ajoute automatiquement un service requis manquant.

- Colocalisation recommandée : aucun service supplémentaire au-delà de ceux requis ci-dessus.
- Ne doit pas partager un nœud avec : aucune restriction.
- Nombre d’instances : par défaut, 1 instance s’exécute sur le nœud initial (lors de la mise à niveau, elle est ajoutée au premier nœud qui exécute le service de données VizQL).Le service est facultatif et prend en charge plusieurs instances. La limite standard de 8 instances d’un processus par nœud s’applique.

## Haute disponibilité

Le service d’insights par défaut est une instance unique, qui s’exécute sur le nœud initial.Pour assurer la haute disponibilité du service d’insights, configurez 1 instance sur au moins deux nœuds.Chacun de ces nœuds doit également exécuter Time Series Service, le service de données VizQL et le service VizData.

Nous vous recommandons d’ajouter des instances sur des nœuds supplémentaires plutôt que d’exécuter plusieurs instances sur un seul nœud.

Si plusieurs processus du service d’insights sont en cours d’exécution, la défaillance d’un seul processus n’affecte pas les autres instances, et les nouvelles demandes peuvent être acheminées vers les instances saines restantes.Les demandes qui étaient en cours sur l’instance défaillante renvoient une erreur et ne sont pas réexécutées.

## Recommandations relatives aux performances et à l’évolutivité

Le service d’insights est léger et ne comporte aucun paramètre de réglage administrateur. Le facteur limitant est le processeur VizQL Server, et non le service d’insights.Si les insights sont lents, surveillez et mettez à l’échelle la capacité de VizQL Server et du service de données VizQL avant d’ajouter des instances de service d’insights.