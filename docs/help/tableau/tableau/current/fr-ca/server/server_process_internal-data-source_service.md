---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1d7c01a15bceb12223f7ec016697b47775aa3a28fed3c866cd8deb22b747ad0d
title: Service interne de propriétés de sources de données Tableau Server
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server/server_process_internal-data-source_service.md
canonical_url: https://help.tableau.com/current/server/fr-ca/server_process_internal-data-source_service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f060b594181b2eefdb8c6424939413ac2fc7882936ea8105414cff2a38f87ba3
description: Understand the Tableau Server Internal Data Source Properties service.
---
[Passer au contenu principal](#main-content)

# Service interne de propriétés de sources de données Tableau Server

Le service interne de propriétés de sources de données Tableau Server a été introduit dans la version 2020.1.0 et communique avec le service de propriétés de sources de données. Il est géré en interne par Tableau Server et ne peut pas être configuré par un administrateur.

Une instance du service interne de propriétés de sources de données est automatiquement configurée sur tout nœud équipé d’une instance du service de propriétés de sources de données.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processus</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Service interne de propriétés de sources de données</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>État</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">L’état du service interne de propriétés de sources de données s’affiche dans la page d’état et depuis la ligne de commande à l’aide de la commande<code> tsm status -v</code>. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/server/fr-ca/service_viewstatus.htm" class="xref">Afficher le statut des processus du serveur</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Enregistrement</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Les fichiers journaux générés par le service interne de propriétés de sources de données se trouvent dans <code><code>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\</code>tdsnativeservice</code>. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/server/fr-ca/logs_loc.htm" class="xref">Fichiers journaux et emplacement des fichiers journaux Tableau Server</a>.</td></tr></tbody></table>

## Fichiers journaux du service interne de propriétés de sources de données

Le service interne de propriétés de sources de données crée deux ensembles de fichiers journaux :

- `control-tdsnativeservice_*.log`. Ces fichiers journaux contiennent des données sur le démarrage et l’activation du service.
- `nativeapi_tdsnativeservice_*.log`. Les erreurs ou problèmes sont enregistrés ici.

Pour plus d’informations, consultez [Instantanés de fichiers journaux (archives de fichiers journaux)](https://help.tableau.com/current/server/fr-ca/logs_archive.htm).

## Service interne de propriétés de sources de données dans un groupement multinœuds

Une instance du service interne de propriétés de sources de données est ajouté à tout nœud équipé d’une instance du service de propriétés de sources de données. Étant donné que le service interne de propriétés de sources de données est géré en interne par Tableau, seul un administrateur peut effectuer la configuration associée au service.