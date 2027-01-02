---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: af29007c7a71ec9c2da9f29215793c989f3ff4ed77d9d59ab512aa19458c7707
title: Serveur de données Tableau Server
collection: tableau
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/next/fr-fr/server-linux/server_process_data-server.md
canonical_url: https://help.tableau.com/v0.0/server-linux/fr-fr/server_process_data-server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7a925c1eb2a6462ba48fe0cba1bd8147342960aa0fd27c3a7750b7603e2cdebc
description: Understand the Tableau Server Data Server process for published data sources.
---
[Passer au contenu principal](#main-content)

# Serveur de données Tableau Server

Le serveur de données gère les connexions aux sources de données publiées sur Tableau Server. Pour assurer la haute disponibilité du serveur de données, configurez un ou plusieurs processus de serveur de données sur plusieurs nœuds du cluster.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processus</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Data Server</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>État</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">L’état du processus  Data Server est visible dans la page État. Pour plus d’informations, consultez <a href="https://help.tableau.com/v0.0/server-linux/fr-fr/service_viewstatus.htm" class="xref">Afficher le statut des processus du serveur</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Enregistrement</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Les journaux générés par le processus  Data Server se trouvent dans <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>dataserver</code>. Pour plus d’informations, consultez <a href="https://help.tableau.com/v0.0/server-linux/fr-fr/logs_loc.htm" class="xref">Journaux et emplacement des fichiers journaux Tableau Server</a>.</td></tr></tbody></table>

Que se passe-t-il en cas d’échec d’un processus du serveur de données ? Les requêtes s’exécutant via le processus du serveur de données échoueront, ce qui entraîne l’échec du rendu de la vue, de l’actualisation d’extrait ou de l’alerte. Les demandes suivantes, y compris une nouvelle tentative de l’opération qui a échoué, devraient réussir tant qu’un serveur de données opérationnel est disponible pour accepter les demande reroutées.

Tableau Server ne dépend pas du serveur de données pour fonctionner. Par contre, sans un serveur de données opérationnel, les classeurs sur le serveur perdent la possibilité d’interroger des sources de données publiées ou de s’y connecter. Toute vue qui n’utilise pas le serveur de données pour l’une de ses sources de données continuera de fonctionner correctement.