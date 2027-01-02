---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6e2af3a873a75a988f97ed8640b8d8342ab4beb53726c84e48130e1f9664c137
title: Serveur de cache Tableau
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/server_process_cache-server.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/server_process_cache-server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1d8f4291e5c36ad4933ece782100b69b89ceca7eb8939c6df3a5e366ddc8b3e4
description: Understand the Tableau Server Cache Server process for query caching.
---
[Passer au contenu principal](#main-content)

# Serveur de cache Tableau

Le serveur de cache fournit un cache de requête externe partagé. Il s’agit d’un cache de paires clé/valeur contenant des informations issues des précédentes requêtes afin d’accélérer les demandes futures. Pour assurer la haute disponibilité du serveur de cache, configurez un ou plusieurs processus de serveur de cache sur plusieurs nœuds du groupement.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processus</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Cache Server</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>État</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">L’état du processus  Cache Server  est visible dans la page État. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/server-linux/fr-ca/service_viewstatus.htm" class="xref">Afficher le statut des processus du serveur</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Enregistrement</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Les fichiers journaux générés par le processus  Cache Server  se trouvent dans <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>cacheserver</code>. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/server-linux/fr-ca/logs_loc.htm" class="xref">Fichiers journaux et emplacement des fichiers journaux Tableau Server</a>.</td></tr></tbody></table>

Que se passe-t-il en cas de défaillance du processus du serveur de cache? Les conséquences sont relativement mineures. Tableau Server continue de fonctionner, mais les actions risquent de demander plus de temps puisqu’elles n’ont pas de résultats en cache à disponibilité. Lorsque les requêtes sont réexécutées, le serveur de cache redémarré est rempli à nouveau, ce qui au bout du compte accélère le processus pour les utilisateurs finaux. En effet, le serveur de cache n’a pas d’impact sur la disponibilité. Par contre, il a une incidence sur les différents scénarios de performances au niveau des utilisateurs finaux.

Pour réduire l’impact sur les performances utilisateur, exécutez plusieurs processus de ce type à l’échelle du groupement. Nous vous recommandons d’installer un maximum de six instances de serveur de cache, en limitant chaque nœud à deux au maximum. Nos tests indiquent que l’installation de plus de six instances de serveur de cache au total dans une installation Tableau Server n’apporte aucune amélioration et pourrait avoir un impact négatif sur les performances.

Un processus de serveur de cache défaillant est automatiquement redémarré. Tant que l’intégrité de l’ordinateur lui-même n’est pas compromise, le processus du serveur de cache est relancé.