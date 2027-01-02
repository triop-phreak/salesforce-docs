---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 02622c4dda6c04aa36f02794ffa47779591ce003a3fa55bb6ee2ac971cd354c7
title: Tableau Server Service Manager
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/server/server_process_service-manager.md
canonical_url: https://help.tableau.com/v0.0/server/fr-ca/server_process_service-manager.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f010b21872aec21f0ea761a859c6d20565b58e7d1dc0f3de75005140d8e726b8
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

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processus</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Service Manager</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>État</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">L’état du processus  Service Manager n’est pas visible dans la page État. Utilisez l’interface en ligne de commande TSM pour afficher l’état. Pour plus d’informations, consultez <a href="https://help.tableau.com/v0.0/server/fr-ca/service_viewstatus.htm" class="xref">Afficher le statut des processus du serveur</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Enregistrement</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Les fichiers journaux générés par le processus  Service Manager se trouvent dans <code><code>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\</code>tabsvc</code>. Pour plus d’informations, consultez <a href="https://help.tableau.com/v0.0/server/fr-ca/logs_loc.htm" class="xref">Fichiers journaux et emplacement des fichiers journaux Tableau Server</a>.</td></tr></tbody></table>

Que se passe-t-il en cas d’échec d’un processus Gestionnaire de services? Tous les services métier sur ce nœud échoueront également. Selon les services en cours d’exécution sur le nœud, il se peut que Tableau Server s’exécute dans un état dégradé.

Le Gestionnaire de services redémarrera automatiquement si l’intégrité de l’ordinateur lui-même n’est pas compromise. Si le Gestionnaire de services ne démarre pas sur le nœud, vous pouvez essayer de démarrer les services manuellement en exécutant la commande suivante :

`sc start tabsvc_0`