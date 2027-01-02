---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9addf3fe4d37e37ba6eed6bc0cfadc2c9e0bfe7dbad743f936ecee57f2e07a0f
title: Service Hyper HBI
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/server_process_hyper-hbi.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/server_process_hyper-hbi.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a4d93add058eb9c327404c8092f2be28006a917a298dda5f0bd286e1d82ca29f
description: Understand the retired Tableau Statistical Service for Explain Data.
---
[Passer au contenu principal](#main-content)

# Service Hyper HBI

Le service Hyper HBI prend en charge les requêtes WAII en langage naturel. Il s’appuie sur un processus Hyper dédié, chargé d’exécuter le code SQL que Waii génère par IA, et fait appel à HBI (service de données VizQL) via des fonctions UDF Arrow Flight. Il est indépendant du processus Hyper standard qui traite les requêtes d’extrait.

Le service Hyper HBI est disponible si vous disposez d’une licence Server+ et que la fonctionnalité WAII est activée. Il n’est pas disponible lorsque le mode FIPS est activé, car le service Waii n’est pas compatible avec FIPS.

**Important :** Ce service nécessite une configuration spécifique de PostgreSQL (le référentiel) et ne peut pas être installé ni activé si celle-ci est manquante.Pour plus d’informations, consultez [À propos de Tableau Server et de l’extension pgvector dans PostgreSQL](https://help.tableau.com/current/server-linux/fr-ca/server_repository_pgvector.htm).

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processus</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> HyperHBI Service (<code>hyperhbi</code>)</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>État</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">L’état du processus  Hyper HBI Service s’affiche dans la page d’état et depuis la ligne de commande TSM à l’aide de la commande <code>tsm status -v</code>. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/server-linux/fr-ca/service_viewstatus.htm" class="xref">Afficher le statut des processus du serveur</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Enregistrement</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Les fichiers journaux générés par le processus  Tableau Statistical Service se trouvent dans <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>hyperhbi</code>. Les fichiers journaux portent le préfixe hyperhbi_0. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/server-linux/fr-ca/logs_loc.htm" class="xref">Fichiers journaux et emplacement des fichiers journaux Tableau Server</a>.</td></tr></tbody></table>

## Incidence d’une défaillance du service Hyper HBI

En cas de panne du service Hyper HBI, le gestionnaire de services TSM le redémarre automatiquement au bout de 300 secondes. Tant que Hyper HBI est hors service, les requêtes WAII ne pourront pas être exécutées. Les requêtes Hyper et d’extrait standard ne sont pas affectées, car elles utilisent un processus distinct.

## Topologie et configuration

- Hyper HBI s’installe par défaut sur le nœud initial.
- Une installation de Tableau Server ne peut comporter qu’une seule instance de Hyper HBI, et la haute disponibilité n’est pas prise en charge pour le moment.
- Pour respecter la topologie à nœud unique par défaut, nous vous conseillons d’exécuter le service WAII et le service de données VizQL sur le même nœud que Hyper HBI.
- Aucune contrainte de topologie n’empêche l’installation d’un service sur le même nœud que Hyper HBI.
- Hyper HBI est associé individuellement au service WAII, et TSM n’autorise qu’une seule instance. Lorsque la fonctionnalité WAII est activée (par défaut) et que le serveur dispose d’une licence Server+, TSM requiert une instance. La licence l’ajoute automatiquement à la topologie. Lorsqu’une instance de Hyper HBI est ajoutée, vous devez appliquer la modification de configuration, ce qui redémarre le serveur et démarre le service Hyper HBI. Lorsque vous disposez d’une licence, vous pouvez déplacer Hyper HBI vers un autre nœud, mais vous ne pouvez pas le supprimer complètement de votre installation de serveur.

## Haute disponibilité

Hyper HBI est une instance unique par défaut qui s’exécute sur le nœud initial. Hyper HBI ne peut compter qu’une seule instance et ne peut donc pas être configuré en haute disponibilité pour le moment.

Dans les groupements multinœuds, nous vous recommandons de déplacer Hyper HBI, le service WAII et HBI du nœud initial vers un nœud dédié pour isoler la charge de l’IA.

Un seul processus Hyper HBI s’exécute. Sa défaillance interrompt alors l’exécution des requêtes WAII jusqu’au redémarrage. Les requêtes ne sont pas redirigées vers une autre instance. Les autres fonctions de Server continuent de fonctionner normalement.

## Recommandations relatives aux performances et à l’évolutivité

Hyper HBI peut solliciter fortement l’UCT et la mémoire vive. Nous vous recommandons de surveiller Tableau Server et d’ajuster votre déploiement au besoin en isolant Hyper HBI sur un nœud distinct ou en ajoutant des ressources serveur.

Hyper HBI ne pouvant compter qu’une seule instance, vous ne pouvez pas ajouter d’autres instances pour répartir la charge sur plusieurs nœuds.