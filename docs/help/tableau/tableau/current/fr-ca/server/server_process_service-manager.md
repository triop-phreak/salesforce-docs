---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e2c23a741015a8a2ca62363f61451354eac7e99e506f753dc4a4c0be9a8db92e
title: Tableau Server Service Manager
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server/server_process_service-manager.md
canonical_url: https://help.tableau.com/current/server/fr-ca/server_process_service-manager.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 000b992d43d05052a255982e250a0b50b3a9e8b99cb95d90cad40f560c2b8267
description: Understand the Tableau Server Service Manager process.
---
[Passer au contenu principal](#main-content)

# Tableau Server Service Manager

Services Manager gère le cycle de vie des processus métier de Tableau Server :

- Passerelle
- Contrôleur de référentiel et de grappe
- stockage de fichiers
- Service d’applications
- Service SAML
- Gestionnaire de processus en arrière-plan
- Serveur de données
- Serveur VizQL
- Moteur de données
- Serveur de cache
- Rechercher & parcourir

Ce processus sera automatiquement configuré sur chaque nœud du groupement durant l’installation.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processus</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Service Manager</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>État</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">L’état du processus  Service Manager n’est pas visible dans la page État. Utilisez l’interface en ligne de commande TSM pour afficher l’état. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/server/fr-ca/service_viewstatus.htm" class="xref">Afficher le statut des processus du serveur</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Enregistrement</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Les fichiers journaux générés par le processus  Service Manager se trouvent dans <code><code>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\</code>tabsvc</code>. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/server/fr-ca/logs_loc.htm" class="xref">Fichiers journaux et emplacement des fichiers journaux Tableau Server</a>.</td></tr></tbody></table>

Que se passe-t-il en cas d’échec d’un processus Gestionnaire de services? Tous les services métier sur ce nœud échoueront également. Selon les services en cours d’exécution sur le nœud, il se peut que Tableau Server s’exécute dans un état dégradé.

Le Gestionnaire de services redémarrera automatiquement si l’intégrité de l’ordinateur lui-même n’est pas compromise. Si le Gestionnaire de services ne démarre pas sur le nœud, vous pouvez essayer de démarrer les services manuellement en exécutant la commande suivante :

`sc start tabsvc_0`