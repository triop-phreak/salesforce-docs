---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: aada4a46b6030b853eb61d7d5badf34ab33da3b03b6087d3480d0b5eb8fd0b58
title: Service d’exploration de contenu Tableau Server
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/server_process_content-exploration.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/server_process_content-exploration.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 57223e5b11a78aa77318402ed01ee41ca50d6fbd890eb877992b293e78b1b5cf
description: Understand the Tableau Server Content Exploration Service for indexing content.
---
[Passer au contenu principal](#main-content)

# Service d’exploration de contenu Tableau Server

Le Service d’exploration de contenu Tableau Server étend les capacités du processus du processus Rechercher et parcourir et prend en charge l’indexation de tout le contenu de Tableau Server. Ce service est disponible dans Tableau Server 2021.1 et ultérieur et est requis pour rechercher et parcourir les ressources externes telles que des bases de données et des tables. Les bases de données et les tables ne sont disponibles que si [Tableau Catalog](https://help.tableau.com/current/server-linux/fr-ca/dm_catalog_enable.htm) est activé.

Le Service d’exploration de contenu s’applique à la fois à la recherche rapide et à la recherche filtrée. Ce service n’est pas basé sur SOLR mais dépend d’Elastic Search pour remplir ses fonctions.

## Configuration du serveur

Le service d’exploration de contenu est automatiquement installé sur le nœud initial.

### Configuration multinœud

Pour une haute disponibilité et de meilleures performances, nous vous recommandons d’installer au moins une instance du service d’exploration de contenu sur chaque nœud qui exécute le serveur d’applications.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processus</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Content Exploration Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>État</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">L’état du processus Content Exploration Service est visible sur la page d’état et peut être consulté à l’aide de l’interface en ligne de commande TSM. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/server-linux/fr-ca/service_viewstatus.htm" class="xref">Afficher le statut des processus du serveur</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Enregistrement</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Les fichiers journaux générés par le processus Content Exploration Service se trouvent dans <code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code><code>contentexploration</code>. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/server-linux/fr-ca/logs_loc.htm" class="xref">Fichiers journaux et emplacement des fichiers journaux Tableau Server</a>.</td></tr></tbody></table>

**Que se passe-t-il lorsque le Service d’exploration de contenu échoue?**

Si le Service d’exploration de contenu cesse de fonctionner, toute demande de recherche pour le type de contenu qu’il fournit ne s’affiche pas dans les résultats de recherche. Si plusieurs instances du service sont installées, les demandes suivantes sont acheminées vers une instance saine.

Un service d’exploration de contenu en échec est automatiquement redémarré; tant que l’ordinateur lui-même est sain, le service se relancera.

## Réglage des performances

Le Service d’exploration de contenu a la capacité d’évoluer verticalement selon les besoins, mais dans les limites de la mémoire disponible sur le nœud. Toutefois, une allocation de mémoire est configurée par défaut pour déterminer la quantité maximale de mémoire pouvant être utilisée par le service. Bien qu’il ne soit généralement pas recommandé de modifier ce paramètre si vous constatez des problèmes de performances dus à une allocation de mémoire insuffisante, vous pouvez exécuter les commandes suivantes pour modifier le paramètre d’allocation de mémoire maximum.

Tout d’abord, récupérez l’allocation de mémoire maximum actuelle en exécutant la commande suivante :

`tsm configuration get -k contentexploration.vmopts`

Exécutez la commande set suivante pour modifier l’allocation de mémoire maximale en mettant à jour la valeur -Xmx, et puis appliquez les modifications en attente. Ne modifiez pas d’autres options :

tsm configuration set -k contentexploration.vmopts -v "-Xmx**<new value>**m -XX:+ExitOnOutOfMemoryError -Dspring.profiles.active=monolith"

Par exemple :

tsm configuration set -k contentexploration.vmopts -v "-Xmx**1024**m -XX:+ExitOnOutOfMemoryError -Dspring.profiles.active=monolith"

`tsm pending-changes apply`

## Fichiers journaux

Le Service d’exploration de contenu crée deux ensembles de fichiers journaux :

- `control_contentexploration*.log`  : ces fichiers journaux contiennent des données sur le démarrage et l’activation du service.
- `contentexploration_*.log`  : l’ensemble des erreurs et problèmes est enregistré ici.

Pour plus d’informations, consultez [Fichiers journaux et emplacement des fichiers journaux Tableau Server](https://help.tableau.com/current/server-linux/fr-ca/logs_loc.htm).

## Précision de la recherche

Vous pouvez utiliser le Service d’exploration de contenu de plusieurs manières pour vous assurer que le contenu consultable est tenu à jour :

- Chaque fois que le contenu géré par Tableau Server ou Tableau Cloud est modifié, y compris les autorisations, le Service d’exploration de contenu réindexe les documents pertinents pour garder à jour ses index de recherche.
- Une tâche de gestionnaire de processus en arrière-plan générée par le système valide périodiquement que tout le contenu est correctement synchronisé et réindexe toute différence détectée.

## Réindexation

Au cours de la restauration, le processus de restauration lance une réindexation complète du contenu et des ressources externes gérés par Tableau Server. Ce processus de réindexation consomme des ressources de l’unité centrale de traitement, ce qui peut être perceptible pendant la sauvegarde et la restauration.