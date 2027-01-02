---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6980852a0fe00a4d009d2ba6345b16050eb8fe6c40af1e837673d9efb67975c4
title: Gestionnaire des limites de ressources de Tableau Server
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/server_process-resource-limits-manager.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/server_process-resource-limits-manager.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1ef891472e63b0df30e59235cfd54acb57275b78e1b31b6bcbef8e917421af85
description: Understand the Tableau Server Resource Limits Manager process.
---
[Passer au contenu principal](#main-content)

# Gestionnaire des limites de ressources de Tableau Server

Ce processus du serveur a été introduite dans Tableau Server 2022.1.

Le Gestionnaire des limites de ressources de Tableau Server suit l’utilisation des ressources du backgrounder par rapport aux limites de ressources définies pour s’assurer que ces limites sont correctement appliquées.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processus</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Resource Limits Manager</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>État</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">L’état du  Resource Limits Manager est visible uniquement dans l’interface en ligne de commande TSM.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Enregistrement</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>Les journaux générés par le processus Content Exploration Service se trouvent dans <code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code><code>allegro</code>.</p><ul><li>Les journaux de configuration sont inclus dans les journaux du backgrounder</li><li>Les journaux de consommation de ressources sont inclus dans les journaux de Vizportal.</li></ul><p>Pour plus d’informations, consultez <a href="https://help.tableau.com/current/server-linux/fr-fr/logs_loc.htm" class="xref">Journaux et emplacement des fichiers journaux Tableau Server</a>.</p></td></tr></tbody></table>

Le Gestionnaire de limites de ressources est automatiquement et par défaut installé sur le nœud initial de Tableau Server. Nous vous déconseillons d’ajouter d’autres processus ou de les configurer sur des nœuds supplémentaires de Tableau Server.

L’utilisation maximale de la mémoire est définie sur 512 Mo.

**Que se passe-t-il lorsque le Gestionnaire de limites de ressources échoue ?**

Les limites de ressources ne seront plus appliquées, mais les travaux continueront à s’exécuter en utilisant les ressources de backgrounder disponibles. Le comportement sera similaire au scénario dans lequel aucune limite de ressources n’est définie.

Vous pouvez voir l’état à l’aide de la commande tsm - tsm status -v