---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7b6e4c681368fbc488a4f9f843114bfdaf62f720100a0529ecdd10f225bbd9cb
title: Gestionnaire des limites de ressources de Tableau Server
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/server/server_process-resource-limits-manager.md
canonical_url: https://help.tableau.com/v0.0/server/fr-ca/server_process-resource-limits-manager.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9f7a49365c5c1b946cdbfcb5419ce1a6fc5714673c466048997696c73bb30374
description: Understand the Tableau Server Resource Limits Manager process.
---
[Passer au contenu principal](#main-content)

# Gestionnaire des limites de ressources de Tableau Server

Ce processus a été introduit dans Tableau Server 2022.1.

Le gestionnaire des limites de ressources de Tableau Server suit l’utilisation des ressources par le gestionnaire de processus en arrière-plan par rapport aux limites de ressources définies de manière à s’assurer que les limites de ressources sont appliquées correctement.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processus</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Resource Limits Manager</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>État</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">L’état du  Resource Limits Manager n’est visible que dans TSM CLI.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Enregistrement</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>Les fichiers journaux générés par le processus Resource Limits Manager  se trouvent dans <code>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\allegro</code>.</p><ul><li>Les journaux de configuration sont inclus dans les journaux du gestionnaire de processus en arrière-plan.</li><li>Les journaux de consommation de ressources sont inclus dans les journaux de vizportal.</li></ul><p>Pour plus d’informations, consultez <a href="https://help.tableau.com/v0.0/server/fr-ca/logs_loc.htm" class="xref">Fichiers journaux et emplacement des fichiers journaux Tableau Server</a>.</p></td></tr></tbody></table>

Le gestionnaire de limites de ressources est automatiquement et par défaut installé sur le nœud initial de Tableau Server. Nous vous déconseillons d’ajouter d’autres processus ou de les configurer sur des nœuds supplémentaires de Tableau Server.

L’utilisation maximale de la mémoire est définie sur 512 Mo.

**Que se passe-t-il lorsque le gestionnaire de limites de ressources échoue?**

Les limites de ressources ne seront plus appliquées, mais les travaux continueront à s’exécuter en utilisant les ressources de gestionnaire de processus en arrière-plan disponibles. Le comportement sera similaire au scénario dans lequel aucune limite de ressources n’est définie.

Vous pouvez voir l’état à l’aide de la commande tsm - tsm status -v