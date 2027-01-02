---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 035f9409899f0fbe275de9eb864afe8f7e313a762dc231bb4182458ac269e2f8
title: Serveur d’indexation et de recherche
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/server_process_index-and-search.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/server_process_index-and-search.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 433808b4a41c5a1a763663aa98ea09fd05cb9e93fbf70dd7855000ceb48eb8bd
description: Understand the Tableau Server Index and Search Server process based on OpenSearch.
---
[Passer au contenu principal](#main-content)

# Serveur d’indexation et de recherche

Le processus Serveur d’indexation et de recherche Tableau Server, basé sur OpenSearch, gère la recherche, le filtrage, la récupération et l’affichage rapides des métadonnées de contenu sur votre site Tableau Server. Depuis Tableau Server version 2023.3, le Serveur d’indexation et de recherche remplace complètement le processus Recherche et parcourir.

## Configuration du serveur

Le Serveur d’indexation et de recherche est automatiquement installé sur le nœud initial.

### Configuration multinœud

Pour configurer le Serveur d’indexation et de recherche pour la haute disponibilité, configurez le processus sur plusieurs nœuds. Nous vous recommandons de configurer un nombre impair d’instances de serveurs d’indexation et de recherche. Sur les clusters Tableau Server qui ont 3 nœuds au minimum, nous vous recommandons de configurer le Serveur d’indexation et de recherche sur trois nœuds différents au minimum.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processus</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Index and Search Server</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>État</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">L’état du processus  Index and Search Server est visible sur la page d’état et peut être consulté à l’aide de l’interface en ligne de commande TSM. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/server-linux/fr-fr/service_viewstatus.htm" class="xref">Afficher le statut des processus du serveur</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Enregistrement</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Les journaux générés par le processus Index and Search Server se trouvent dans <code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code><code>indexandsearchserver</code>. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/server-linux/fr-fr/logs_loc.htm" class="xref">Journaux et emplacement des fichiers journaux Tableau Server</a>.</td></tr></tbody></table>

**Que se passe-t-il en cas de panne du Serveur d’indexation et de recherche ?**

En cas de défaillance du serveur d’indexation et de recherche, les utilisateurs peuvent toujours se connecter à Tableau Server. Par contre, les différents types de contenu (classeurs, projets, sources de données et vues par exemple) n’apparaîtront pas dans la page d’accueil, la barre de recherche ou la page Explorer. Les classeurs et vues existants sont normalement toujours accessibles et entièrement fonctionnels si vous y accédez depuis une URL marquée d’un signet. Le contenu n’est en fait pas réellement manquant. En réalité, le contenu n’est simplement pas renvoyé dans les résultats de la recherche. Il s’affichera à nouveau après le redémarrage du Serveur d’indexation et de recherche. Un Serveur d’indexation et de recherche défaillant est automatiquement redémarré. Tant que l’intégrité de l’ordinateur lui-même n’est pas compromise, le service est relancé.

Si plus d’un Serveur d’indexation et de recherche est configuré et s’exécute sur plusieurs nœuds au moment où la défaillance survient, les demandes envoyées à un Serveur d’indexation et de recherche défaillant échoueront également, mais les demandes suivantes seront routées vers des instances opérationnelles de Serveur d’indexation et de recherche. Chaque instance de Serveur d’indexation et de recherche procède à l’indexation sur tous les nœuds du cluster. Par conséquent, tant qu’une instance de Serveur d’indexation et de recherche est en cours d’exécution, les résultats seront toujours renvoyés sur tous les nœuds.

## Réglage des performances

Vous pouvez configurer la taille du segment de mémoire du Serveur d’indexation et de recherche à l’aide de la commande `tsm set configuration` avec l’option `indexandsearchserver.vmopts`. Pour plus d’informations, voir [indexandsearchserver.vmopts](https://help.tableau.com/current/server-linux/fr-fr/cli_configuration-set_tsm.htm#indexandsearchserver)

## Réindexation

Au cours de la restauration, le processus de restauration lance une réindexation complète du contenu et des ressources externes gérés par Tableau Server. Ce processus de réindexation consomme des ressources du processeur, ce qui peut être perceptible pendant la sauvegarde et la restauration.