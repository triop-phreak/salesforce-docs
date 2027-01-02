---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 52a4379e7cb8ed4d9dbfd94900ad5c06c417e4ac3d50022d92ef3871af383c1c
title: Serveur d’indexation et de recherche
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server/server_process_index-and-search.md
canonical_url: https://help.tableau.com/current/server/fr-ca/server_process_index-and-search.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 395180253d52f6fda6b92816f7d822d4d14d03c572329c0f0a78b59e5f403e18
description: Understand the Tableau Server Index and Search Server process based on OpenSearch.
---
[Passer au contenu principal](#main-content)

# Serveur d’indexation et de recherche

Le processus d’indexation et de recherche de Tableau Server, basé sur OpenSearch, gère la recherche, le filtrage, la récupération et l’affichage rapides des métadonnées de contenu sur votre site Tableau Server. À partir de Tableau Server version 2023.3, la fonctionnalité d’indexation et de recherche remplace complètement le processus de recherche et de navigation.

## Configuration du serveur

Le serveur d’indexation et de recherche est automatiquement installé sur le nœud initial.

### Configuration multinœud

Pour configurer le serveur d’indexation et de recherche pour la haute disponibilité, configurez le processus sur plusieurs nœuds. Nous vous recommandons de configurer un nombre impair d’instances du serveur d’indexation et de recherche. Sur les regroupements Tableau Server qui ont 3 nœuds ou plus, vous devez configurer le serveur d’indexation et de recherche sur au moins trois nœuds différents.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processus</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Index and Search Server</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>État</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">L’état du processus  Index and Search Server est visible sur la page d’état et peut être consulté à l’aide de l’interface en ligne de commande TSM. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/server/fr-ca/service_viewstatus.htm" class="xref">Afficher le statut des processus du serveur</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Enregistrement</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Les fichiers journaux générés par le processus Index and Search Server  se trouvent dans <code><code>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\</code>indexandsearchserver</code>. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/server/fr-ca/logs_loc.htm" class="xref">Fichiers journaux et emplacement des fichiers journaux Tableau Server</a>.</td></tr></tbody></table>

**Que se passe-t-il en cas de panne du serveur d’indexation et de recherche?**

En cas de panne du serveur d’indexation et de recherche, les utilisateurs peuvent toujours se connecter à Tableau Server. Cependant, les différents types de contenu (classeurs, projets, sources de données et vues, par exemple) n’apparaîtront pas sur la page d’accueil, ni sur la barre de recherche ni dans la page Explorer. Les classeurs et les vues existants doivent toujours être accessibles et entièrement fonctionnels s’ils sont accessibles à partir d’une URL mise en signet. Le contenu n’est en fait pas réellement manquant. Le contenu n’est pas renvoyé dans les résultats de la recherche; il sera réaffiché après le redémarrage du serveur d’indexation et de recherche. Un serveur d’indexation et de recherche défaillant est automatiquement redémarré; tant que l’ordinateur est sain, le service est relancé.

Si plusieurs serveurs d’indexation et de recherche sont configurés et fonctionnent sur plusieurs nœuds au moment de la panne, les requêtes adressées à un serveur d’indexation et de recherche défaillant échoueront également, mais les requêtes suivantes seront acheminées vers des instances de serveurs d’indexation et de recherche en état de marche. Chaque instance du serveur d’indexation et de recherche indexe sur tous les nœuds du regroupement. Par conséquent, tant qu’une instance du serveur d’indexation et de recherche est en cours d’exécution, les résultats seront toujours renvoyés sur tous les nœuds.

## Réglage des performances

Vous pouvez configurer la taille du segment de mémoire du serveur d’indexation et de recherche à l’aide de la commande `tsm set configuration` avec l’option `indexandsearchserver.vmopts`. Pour plus d’informations, consultez [indexandsearchserver.vmopts](https://help.tableau.com/current/server/fr-ca/cli_configuration-set_tsm.htm#indexandsearchserver)

## Réindexation

Au cours de la restauration, le processus de restauration lance une réindexation complète du contenu et des ressources externes gérés par Tableau Server. Ce processus de réindexation consomme des ressources de l’unité centrale de traitement, ce qui peut être perceptible pendant la sauvegarde et la restauration.