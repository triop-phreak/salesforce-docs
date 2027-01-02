---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c4bec94b6c15dfb590f4d688074c052cbb927537c06a3ecf3eae43e49fef8d76
title: Time Series Service
collection: tableau
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/next/fr-fr/server-linux/server_process_timeseries.md
canonical_url: https://help.tableau.com/v0.0/server-linux/fr-fr/server_process_timeseries.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cdd5b1043706a12d24ea0bc6975cfd51c9d291a3df974fb10f581e413f416a9b
description: Understand the Tableau Server Index and Search Server process based on OpenSearch.
---
[Passer au contenu principal](#main-content)

# Time Series Service

**Version :** ajouté dans la version 2026.3.0.

Time Series Service prend en charge les insights Tableau sur Tableau Server.Il génère des insights en interrogeant les données via le service de données VizQL (Headless BI).Sur Tableau Server, il est utilisé par la fonctionnalité Insights de Tableau Agent dans les tableaux de bord.Il fonctionne conjointement avec le service d’insights, qui doit s’exécuter sur le même nœud.

Time Series Service est disponible si vous possédez une licence Server+.Le service de données VizQL doit également être déployé.

## Configuration du serveur

Time Series Service est automatiquement installé sur le nœud initial.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processus</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Time Series Service (<code>timeseriesservice</code>)</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>État</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">L’état du processus Time Series Service est visible sur la page d’état et peut être consulté à l’aide de l’interface en ligne de commande TSM.Pour plus d’informations, consultez <a href="https://help.tableau.com/v0.0/server-linux/fr-fr/service_viewstatus.htm" class="xref">Afficher le statut des processus du serveur</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Enregistrement</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Les journaux générés par le processus Time Series Service se trouvent dans <code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code><code>timeseriesservice</code>.Pour plus d’informations, consultez <a href="https://help.tableau.com/v0.0/server-linux/fr-fr/logs_loc.htm" class="xref">Journaux et emplacement des fichiers journaux Tableau Server</a>.Le fichier journal s’appelle timeriesservice_&lt;nodeid&gt;.log et effectue une rotation à 100&nbsp;Mo, en conservant 5&nbsp;sauvegardes</td></tr></tbody></table>

## Que se passe-t-il en cas d’échec de Time Series Service ?

Si le service s’arrête de manière inattendue, Tableau Server le redémarre automatiquement.S’il échoue plus de 3 fois en 60 secondes, il est désactivé et n’est plus redémarré automatiquement.Un processus encore en cours d’exécution mais qui a cessé de répondre n’est pas redémarré automatiquement.Tant que le service est arrêté, seuls les insights sont indisponibles ; les autres processus Tableau Server continuent de fonctionner, bien que `tsm status` indique que Time Series Service n’est pas en cours d’exécution.Les demandes qui étaient en cours au moment de l’échec renvoient une erreur et ne sont pas réexécutées.

## Topologie et configuration

Time Series Service présente les exigences de topologie suivantes :

- Requis sur le même nœud : chaque nœud qui exécute Time Series Service doit également exécuter le service d’insights (insightsservice) et le service de données VizQL (vizqldataservice).Le service de données VizQL nécessite à son tour le service VizData (vizdataservice) sur ce nœud.TSM applique cette règle lorsque vous modifiez la topologie et ajoute automatiquement un service requis manquant.

- Colocalisation recommandée : aucun service supplémentaire au-delà de ceux requis ci-dessus.
- Ne doit pas partager un nœud avec : aucune restriction.
- Nombre d’instances : par défaut, 1 instance s’exécute sur le nœud initial (lors de la mise à niveau, elle est ajoutée au premier nœud qui exécute le service de données VizQL).Le service est facultatif et prend en charge plusieurs instances. La limite standard de 8 instances d’un processus par nœud s’applique.

## Haute disponibilité

Time Series Service par défaut est une instance unique qui s’exécute sur le nœud initial.Pour assurer la haute disponibilité de Time Series Service, configurez 1 instance sur au moins deux nœuds.Chacun de ces nœuds doit également exécuter le service d’insights, le service de données VizQL et le service VizData.

Nous vous recommandons d’ajouter des instances sur des nœuds supplémentaires plutôt que d’exécuter plusieurs instances sur un seul nœud.

Si plusieurs processus de Time Series Service sont en cours d’exécution, la défaillance d’un seul processus n’affecte pas les autres instances et les nouvelles demandes peuvent être acheminées vers les instances saines restantes.Les demandes qui étaient en cours sur l’instance défaillante renvoient une erreur et ne sont pas réexécutées.

## Recommandations relatives aux performances et à l’évolutivité

Time Series Service est léger et ne dispose d’aucun paramètre d’ajustement pour l’administrateur. Le facteur limitant est le processeur VizQL Server, et non Time Series Service.Si les insights sont lents, surveillez et mettez à l’échelle la capacité de VizQL Server et du service de données VizQL avant d’ajouter des instances de Time Series Service.