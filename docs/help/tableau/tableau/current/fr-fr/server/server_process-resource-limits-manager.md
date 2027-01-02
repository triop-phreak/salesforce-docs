---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e31c88bbaf486a311e5199ce3f78607c9bc4dc6a9b3a499cb7dcdd7d92757c37
title: Gestionnaire des limites de ressources de Tableau Server
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server/server_process-resource-limits-manager.md
canonical_url: https://help.tableau.com/current/server/fr-fr/server_process-resource-limits-manager.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2d6286428d130f559879c4409282553c681304ffd656eb74c0da3068220abbb2
description: Understand the Tableau Server Resource Limits Manager process.
---
[Passer au contenu principal](#main-content)

# Gestionnaire des limites de ressources de Tableau Server

Ce processus du serveur a été introduite dans Tableau Server 2022.1.

Le Gestionnaire des limites de ressources de Tableau Server suit l’utilisation des ressources du backgrounder par rapport aux limites de ressources définies pour s’assurer que ces limites sont correctement appliquées.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processus</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Resource Limits Manager</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>État</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">L’état du  Resource Limits Manager est visible uniquement dans l’interface en ligne de commande TSM.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Enregistrement</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>Les journaux générés par le processus Resource Limits Manager  se trouvent dans <code>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\allegro</code>.</p><ul><li>Les journaux de configuration sont inclus dans les journaux du backgrounder.</li><li>Les journaux de consommation de ressources sont inclus dans les journaux de Vizportal.</li></ul><p>Pour plus d’informations, consultez <a href="https://help.tableau.com/current/server/fr-fr/logs_loc.htm" class="xref">Journaux et emplacement des fichiers journaux Tableau Server</a>.</p></td></tr></tbody></table>

Le Gestionnaire de limites de ressources est automatiquement et par défaut installé sur le nœud initial de Tableau Server. Nous vous déconseillons d’ajouter d’autres processus ou de les configurer sur des nœuds supplémentaires de Tableau Server.

L’utilisation maximale de la mémoire est définie sur 512 Mo.

**Que se passe-t-il lorsque le Gestionnaire de limites de ressources échoue ?**

Les limites de ressources ne seront plus appliquées, mais les travaux continueront à s’exécuter en utilisant les ressources de backgrounder disponibles. Le comportement sera similaire au scénario dans lequel aucune limite de ressources n’est définie.

Vous pouvez voir l’état à l’aide de la commande tsm - tsm status -v