---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: be74945830ff1d5188d7afddab78f69f14455f66003df29cc52db20e72c48be4
title: Tableau Server Service Manager
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server/server_process_service-manager.md
canonical_url: https://help.tableau.com/current/server/fr-fr/server_process_service-manager.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 025ea4064528b3bf77bb03db32c3cfc58859cbbda45804d70692cd37bf4b959e
description: Understand the Tableau Server Service Manager process.
---
[Passer au contenu principal](#main-content)

# Tableau Server Service Manager

Services Manager gère le cycle de vie des processus métier de Tableau Server :

- Passerelle
- Contrôleur de référentiel et de cluster
- Répertoire de fichiers
- Service d’applications
- Service SAML
- Backgrounder
- Serveur de données
- Serveur VizQL
- Moteur de données
- Serveur de cache
- Rechercher & parcourir

Ce processus sera automatiquement configuré sur chaque nœud du cluster durant l’installation.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processus</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Service Manager</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>État</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">L’état du processus  Service Manager n’est pas visible dans la page État. Utilisez l’interface en ligne de commande TSM pour afficher l’état. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/server/fr-fr/service_viewstatus.htm" class="xref">Afficher le statut des processus du serveur</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Enregistrement</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Les journaux générés par le processus  Service Manager se trouvent dans <code><code>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\</code>tabsvc</code>. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/server/fr-fr/logs_loc.htm" class="xref">Journaux et emplacement des fichiers journaux Tableau Server</a>.</td></tr></tbody></table>

Que se passe-t-il en cas d’échec d’un processus Gestionnaire de services ? Tous les services métier sur ce nœud échoueront également. Selon les services en cours d’exécution sur le nœud, il se peut que Tableau Server s’exécute dans un état dégradé.

Le Gestionnaire de services redémarrera automatiquement si l’intégrité de l’ordinateur lui-même n’est pas compromise. Si le Gestionnaire de services ne démarre pas sur le nœud, vous pouvez essayer de démarrer les services manuellement en exécutant la commande suivante :

`sc start tabsvc_0`