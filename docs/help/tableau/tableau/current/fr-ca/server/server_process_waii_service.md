---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6acf5964b6d204c5614ed05a2c4e9a650530c8e80fd91d74e2cae15c1f67ae0e
title: Service WAII Tableau Server
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server/server_process_waii_service.md
canonical_url: https://help.tableau.com/current/server/fr-ca/server_process_waii_service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c75357134952f832b930e66bf18a0d5e703a0ca39302bf825f0292e64d333ea8
description: Understand the retired Tableau Statistical Service for Explain Data.
---
[Passer au contenu principal](#main-content)

# Service WAII Tableau Server

Depuis Tableau Server 2026.3.0, le service WAII est installé et prend en charge la fonctionnalité Analytique conversationnelle pour les utilisateurs métier.

Vous pouvez utiliser le service WAII avec une licence Server+.

**Important :** Ce service nécessite une configuration spécifique de PostgreSQL (le référentiel) et ne peut pas être installé ni activé si celle-ci est manquante.Pour plus d’informations, consultez [À propos de Tableau Server et de l’extension pgvector dans PostgreSQL](https://help.tableau.com/current/server/fr-ca/server_repository_pgvector.htm).

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processus</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Tableau Server WAII Service (<code>waiiservice</code>)</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>État</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">L’état du processus  Tableau Server WAII Service s’affiche dans la page d’état et depuis la ligne de commande TSM à l’aide de la commande <code>tsm status -v</code>. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/server/fr-ca/service_viewstatus.htm" class="xref">Afficher le statut des processus du serveur</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Enregistrement</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Les fichiers journaux générés par le processus  Tableau Statistical Service se trouvent dans <code><code>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\</code>waiiservice</code>. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/server/fr-ca/logs_loc.htm" class="xref">Fichiers journaux et emplacement des fichiers journaux Tableau Server</a>.</td></tr></tbody></table>

## Incidence d’une défaillance du service WAII

Si le service WAII cesse de fonctionner, la fonctionnalité Tableau Agent dans les tableaux de bord affichera des erreurs et sera non disponible.

## Topologie et configuration

Par défaut, le service WAII est installé sur le nœud initial, avec le service [Service Hyper HBI](https://help.tableau.com/current/server/fr-ca/server_process_hyper-hbi.htm). Nous recommandons de déplacer ces services vers un autre nœud (celui qui n’héberge pas le service d’administration de Tableau) et de les co-implanter sur le même nœud.

Vous êtes limité à une seule instance du service WAII. Pour plus d’informations sur la configuration de la topologie d’un nœud Tableau Server, consultez [Configurer les nœuds](https://help.tableau.com/current/server/fr-ca/config_nodes.htm).

## Recommandations relatives aux performances et à l’évolutivité

Le service WAII peut solliciter fortement l’UCT et la mémoire vive. Nous vous recommandons de surveiller Tableau Server et d’ajuster votre déploiement au besoin en isolant les services WAII et HyperHBI sur un nœud distinct ou en ajoutant des ressources serveur. Un nœud doté de 64 Go de mémoire vive est recommandé pour un grand groupement.