---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fea0be67649cd17c01e6a21db30bbd8820f0d0c8cd8ef67dad4d8204b4643ff6
title: Référentiel Tableau Server
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/server_process_repository.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/server_process_repository.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3d7fc8180f8962e84a5ed05ac570605fb8edea69e9924a9f6940ac31ec17319c
description: Understand the Tableau Server Repository PostgreSQL database.
---
[Passer au contenu principal](#main-content)

# Référentiel Tableau Server

Le référentiel Tableau Server est une base de données qui stocke les données de serveur. Ces données comprennent des informations sur les utilisateurs, les groupes, les affectations de groupes, les autorisations, les projets, les sources de données, les classeurs, les métadonnées d’extraits et les informations d’actualisation Tableau Server.

Le référentiel est également appelé référentiel ou base de données _PostgreSQL._

**Important :** ne modifiez pas directement le référentiel, au risque d’endommager Tableau Server. Si un client modifie le référentiel par un client, votre installation ne sera plus prise en charge par Tableau.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processus</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Référentiel</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>État</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">L’état du référentiel est visible sur la page État. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/server-linux/fr-fr/service_viewstatus.htm" class="xref">Afficher le statut des processus du serveur</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Enregistrement</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Les journaux générés par le référentiel sont situés dans <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>pgsql</code>. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/server-linux/fr-fr/logs_loc.htm" class="xref">Journaux et emplacement des fichiers journaux Tableau Server</a>.</td></tr></tbody></table>

## Référentiel actif préféré

Lorsque vous configurez Tableau Server, vous avez la possibilité de spécifier un nœud comme référentiel actif préféré. Lorsque Tableau Server est configuré pour le basculement de référentiel, le nœud de référentiel actif préféré est celui utilisé pour le référentiel actif. Il s’agit d’une étape facultative et, si vous ne spécifiez pas un nœud de référentiel actif préféré, Tableau Server sélectionnera le nœud de référentiel actif au démarrage.

Pour configurer le référentiel actif préféré, utilisez la commande `tsm configuration set` pour configurer l’option `pgsql.preferred_host` :

`tsm configuration set -k pgsql.preferred_host -v "<host_name>"`

**Remarque :** `host_name` est sensible à la casse et doit correspondre au nom du nœud tel qu’il apparaît dans `tsm status -v`.

Configurez un nœud de référentiel actif préféré si vous voulez que Tableau Server sélectionne un nœud spécifique au démarrage. Vous pouvez le faire si vous voulez utiliser un serveur particulier comme référentiel actif (un ordinateur doté d’un espace disque ou d’une mémoire supérieure, par exemple) ou si vous utilisez des vues administratives personnalisées. Les vues administratives personnalisées intègrent des informations de connexion qui font référence au référentiel pour lequel vous avez créé les vues. Pour plus d’informations sur la connexion au référentiel Tableau Server, consultez [Collecter des données avec le référentiel Tableau Server](https://help.tableau.com/current/server-linux/fr-fr/perf_collect_server_repo.htm)

## Commande failoverrepository

Si un basculement se produit et que votre référentiel passif devient le référentiel actif, il conserve cet état jusqu’au redémarrage de Tableau Server ou jusqu’à ce que vous utilisiez la commande `tsm topology failover-repository` pour revenir à l’état antérieur. Spécifiez le référentiel à définir comme actif ou indiquez que le référentiel actif préféré (s’il est configuré) doit repasser à l’état actif. Pour plus d’informations, consultez [tsm topology failover-repository](https://help.tableau.com/current/server-linux/fr-fr/cli_topology_tsm.htm#TSMFailoverRepository).

## Autres articles de cette section