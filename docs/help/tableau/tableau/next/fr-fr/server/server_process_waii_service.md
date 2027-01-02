---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a555f128b6d62a64ca284aaeef54c48d53266c0e24375b6c8633421979ef48d3
title: Service WAII Tableau Server
collection: tableau
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/next/fr-fr/server/server_process_waii_service.md
canonical_url: https://help.tableau.com/v0.0/server/fr-fr/server_process_waii_service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b2f29d8cdb14e1b62a156a48a98e95e644865b200450b54505179004f72249b1
description: Understand the retired Tableau Statistical Service for Explain Data.
---
[Passer au contenu principal](#main-content)

# Service WAII Tableau Server

Le service WAII est installé depuis Tableau Server 2026.3.0 et prend en charge la fonctionnalité Analytique conversationnelle pour les utilisateurs métier.

Le service WAII est disponible si vous possédez une licence Server+.

**Important :** ce service nécessite une configuration spécifique de PostgreSQL (le référentiel) et ne peut pas être installé ou activé si celle-ci est manquante.Pour plus d’informations, consultez [À propos de Tableau Server et de l’extension pgvector dans PostgreSQL](https://help.tableau.com/v0.0/server/fr-fr/server_repository_pgvector.htm).

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processus</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Tableau Server WAII Service (<code>waiiservice</code>)</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>État</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">L’état du processus  Tableau Server WAII Service s’affiche dans la page d’état et depuis la ligne de commande TSM à l’aide de la commande <code>tsm status -v</code>. Pour plus d’informations, consultez <a href="https://help.tableau.com/v0.0/server/fr-fr/service_viewstatus.htm" class="xref">Afficher le statut des processus du serveur</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Enregistrement</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Les journaux générés par le processus  Tableau Statistical Service se trouvent dans <code><code>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\</code>waiiservice</code>. Pour plus d’informations, consultez <a href="https://help.tableau.com/v0.0/server/fr-fr/logs_loc.htm" class="xref">Journaux et emplacement des fichiers journaux Tableau Server</a>.</td></tr></tbody></table>

## Incidence d’une défaillance du service WAII

Si le service WAII cesse de fonctionner, Tableau Agent dans les tableaux de bord affichera des erreurs et ne sera pas disponible.

## Topologie et configuration

Par défaut, le service WAII est installé sur le nœud initial, aux côtés du [Service Hyper HBI](https://help.tableau.com/v0.0/server/fr-fr/server_process_hyper-hbi.htm). Nous vous recommandons de déplacer ces services vers un autre nœud (qui n’héberge pas le service d’administration Tableau) et de les colocaliser tous deux sur le même nœud.

Vous êtes limité à une seule instance du service WAII. Pour plus d’informations sur la configuration de la topologie d’un nœud Tableau Server, voir [Configurer les nœuds](https://help.tableau.com/v0.0/server/fr-fr/config_nodes.htm).

## Recommandations relatives aux performances et à l’évolutivité

Le service WAII peut solliciter fortement le processeur et la mémoire. Nous vous recommandons de surveiller Tableau Server et éventuellement d’ajuster votre déploiement en isolant les services WAII et HyperHBI sur un nœud distinct ou en ajoutant des ressources serveur. Un nœud avec 64 Go de RAM est recommandé pour un cluster de grande taille.