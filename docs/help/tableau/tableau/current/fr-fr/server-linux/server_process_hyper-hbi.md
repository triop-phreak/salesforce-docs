---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1614713f7c5471f1d0fcf4f9e2261ccc246ce2e0d1e8b8d42db915ff7adb74d0
title: Service Hyper HBI
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/server_process_hyper-hbi.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/server_process_hyper-hbi.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0eba54c766abdac05af9d39bb6990948d7b37dd955401b1c3c5851f1a9d435ca
description: Understand the retired Tableau Statistical Service for Explain Data.
---
[Passer au contenu principal](#main-content)

# Service Hyper HBI

Le service Hyper HBI prend en charge les requêtes en langage naturel WAII. Il lance un processus Hyper dédié qui exécute le code SQL généré par l’IA produit par le service Waii et appelle HBI (service de données VizQL) via des UDF Arrow Flight. Il est distinct du processus Hyper standard qui traite les requêtes d’extraits.

Le service Hyper HBI est disponible si vous disposez d’une licence Server+ et que la fonctionnalité WAII est activée. Il n’est pas disponible lorsque le mode FIPS est activé, car le service Waii n’est pas compatible avec FIPS.

**Important :** ce service nécessite une configuration spécifique de PostgreSQL (le référentiel) et ne peut pas être installé ou activé si celle-ci est manquante.Pour plus d’informations, consultez [À propos de Tableau Server et de l’extension pgvector dans PostgreSQL](https://help.tableau.com/current/server-linux/fr-fr/server_repository_pgvector.htm).

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processus</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> HyperHBI Service (<code>hyperhbi</code>)</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>État</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">L’état du processus  Hyper HBI Service s’affiche dans la page d’état et depuis la ligne de commande TSM à l’aide de la commande <code>tsm status -v</code>. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/server-linux/fr-fr/service_viewstatus.htm" class="xref">Afficher le statut des processus du serveur</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Enregistrement</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Les journaux générés par le processus  Tableau Statistical Service se trouvent dans <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>hyperhbi</code>. Les fichiers journaux portent le préfixe hyperhbi_0. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/server-linux/fr-fr/logs_loc.htm" class="xref">Journaux et emplacement des fichiers journaux Tableau Server</a>.</td></tr></tbody></table>

## Incidence d’une défaillance du service Hyper HBI

Si le service Hyper HBI échoue, le gestionnaire de services TSM le redémarre automatiquement après 300 secondes. Tant que Hyper HBI est indisponible, les requêtes WAII ne peuvent pas être exécutées. Les requêtes Hyper et d’extrait standard ne sont pas affectées, car elles utilisent un processus distinct.

## Topologie et configuration

- Par défaut, Hyper HBI est installé sur le nœud initial.
- Hyper HBI est limité à une seule instance dans une installation Tableau Server et ne peut pas être configuré en haute disponibilité pour le moment.
- Nous vous recommandons d’exécuter le service WAII et le service de données VizQL sur le même nœud que Hyper HBI, conformément à la topologie à nœud unique par défaut.
- Aucune contrainte de topologie n’empêche un service de partager un nœud avec Hyper HBI.
- Hyper HBI est associé un-à-un au service WAII, et TSM autorise au maximum une instance. Lorsque la fonctionnalité WAII est activée (par défaut) et que le serveur possède une licence Server+, TSM requiert une instance. La licence l’ajoute automatiquement à la topologie. Lorsqu’une instance d’Hyper HBI est ajoutée, vous devez appliquer le changement de configuration, ce qui redémarre le serveur et démarre le service Hyper HBI. Si vous disposez d’une licence, vous pouvez déplacer Hyper HBI vers un autre nœud, mais vous ne pouvez pas le supprimer entièrement de l’installation de votre serveur.

## Haute disponibilité

Le service HBI Hyper par défaut est une instance unique qui s’exécute sur le nœud initial. Hyper HBI est limité à une seule instance et ne peut donc pas être configuré pour la haute disponibilité pour le moment.

Dans les clusters multi-nœuds, nous vous recommandons de déplacer Hyper HBI, le service WAII et HBI du nœud initial vers un nœud dédié afin d’isoler la charge de l’IA.

Un seul processus Hyper HBI s’exécute, donc sa défaillance interrompt l’exécution des requêtes WAII jusqu’à son redémarrage. Les demandes ne sont pas redirigées vers une autre instance. Les autres fonctions du serveur ne sont pas affectées.

## Recommandations relatives aux performances et à l’évolutivité

Hyper HBI peut solliciter fortement le processeur et la mémoire. Nous vous recommandons de surveiller Tableau Server et d’ajuster votre déploiement au besoin en isolant Hyper HBI sur un nœud distinct ou en ajoutant des ressources serveur.

Comme vous êtes limité à une seule instance d’Hyper HBI, vous ne pouvez pas ajouter d’instances supplémentaires pour effectuer une mise à l’échelle sur plusieurs nœuds.