---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 28577ff2520b699ed88c026d930402a391b9c85606882b6855ced7c6316b2451
title: Service Collections de Tableau Server
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/server_process_collections-service.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/server_process_collections-service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c10a1b73b137417ef0759691d19039701bc9bbb97e4a04977ce4dc84bd93a894
description: Understand the Tableau Server Collections Service that powers collections and favorites.
---
[Passer au contenu principal](#main-content)

# Service Collections de Tableau Server

Le service Collections de Tableau Server a été ajouté dans Tableau Server version 2021.2. Il alimente la fonctionnalité Collections. Il fournit des informations sur les collections et se connecte au service d’exploration de contenu pour obtenir des métadonnées sur les collections et les éléments au sein des collections. Le service Collections prend également en charge la fonctionnalité Favoris.

## Configuration du serveur

Le Service Collections est automatiquement installé sur le premier nœud où le serveur d’applications (vizportal) est installé.

### Configuration multinœud

Pour assurer la haute disponibilité et de meilleures performances, il est recommandé d’installer au moins une instance du service Collections sur chaque nœud exécutant le serveur d’applications (vizportal).

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processus</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Collections Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>État</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">L’état  Collections Service s’affiche dans la page d’état et depuis la ligne de commande à l’aide de la commande <code> tsm status -v</code>. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/server-linux/fr-ca/service_viewstatus.htm" class="xref">Afficher le statut des processus du serveur</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Enregistrement</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Les fichiers journaux générés par le processus  Collections Service se trouvent dans <code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code><code>collections</code>. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/server-linux/fr-ca/logs_loc.htm" class="xref">Fichiers journaux et emplacement des fichiers journaux Tableau Server</a>.</td></tr></tbody></table>

## Impact si le service Collections ne fonctionne pas correctement

En cas d’arrêt du service Collections, il est automatiquement redémarré dès lors que l’intégrité de l’ordinateur lui-même n’est pas compromise.

### Instance unique du service Collections

Si vous avez configuré une seule instance du service Collections et que cette instance échoue, les collections et les favoris ne seront pas disponibles.

### Plusieurs instances du service Collections

Si vous disposez d’une installation distribué de Tableau Server et que vous avez configuré des instances du service Collections sur plusieurs nœuds, lorsqu’une instance échoue, les collections et les favoris peuvent ne pas être disponibles pour certains utilisateurs.

## Fichiers journaux

Le service Collections crée deux ensembles de fichiers journaux :

- `control_collections*.log`  : ces fichiers journaux contiennent des données sur le démarrage et l’activation du service.
- `collections_*.log`  : l’ensemble des erreurs et problèmes est enregistré ici.

Pour plus d’informations, consultez [Fichiers journaux et emplacement des fichiers journaux Tableau Server](https://help.tableau.com/current/server-linux/fr-ca/logs_loc.htm).