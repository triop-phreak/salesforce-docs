---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e563b6aa65d3e20494aad99d46b2633bbfc5d15d2eae5313dcda24c2c4b4f78d
title: Gestionnaire des limites de ressources de Tableau Server
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/server_process-resource-limits-manager.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/server_process-resource-limits-manager.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 770d34625d9ec6cd4dfeb991e11dad9e6da8a7911a650a46b43dbebeed84c470
description: Understand the Tableau Server Resource Limits Manager process.
---
[Passer au contenu principal](#main-content)

# Gestionnaire des limites de ressources de Tableau Server

Ce processus a été introduit dans Tableau Server 2022.1.

Le gestionnaire des limites de ressources de Tableau Server suit l’utilisation des ressources par le gestionnaire de processus en arrière-plan par rapport aux limites de ressources définies de manière à s’assurer que les limites de ressources sont appliquées correctement.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processus</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Resource Limits Manager</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>État</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">L’état du  Resource Limits Manager n’est visible que dans TSM CLI.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Enregistrement</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>Les fichiers journaux générés par le processus Content Exploration Service se trouvent dans <code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code><code>allegro</code>.</p><ul><li>Les journaux de configuration sont inclus dans les journaux du gestionnaire de processus en arrière-plan</li><li>Les journaux de consommation de ressources sont inclus dans les journaux de vizportal.</li></ul><p>Pour plus d’informations, consultez <a href="https://help.tableau.com/current/server-linux/fr-ca/logs_loc.htm" class="xref">Fichiers journaux et emplacement des fichiers journaux Tableau Server</a>.</p></td></tr></tbody></table>

Le gestionnaire de limites de ressources est automatiquement et par défaut installé sur le nœud initial de Tableau Server. Nous vous déconseillons d’ajouter d’autres processus ou de les configurer sur des nœuds supplémentaires de Tableau Server.

L’utilisation maximale de la mémoire est définie sur 512 Mo.

**Que se passe-t-il lorsque le gestionnaire de limites de ressources échoue?**

Les limites de ressources ne seront plus appliquées, mais les travaux continueront à s’exécuter en utilisant les ressources de gestionnaire de processus en arrière-plan disponibles. Le comportement sera similaire au scénario dans lequel aucune limite de ressources n’est définie.

Vous pouvez voir l’état à l’aide de la commande tsm - tsm status -v