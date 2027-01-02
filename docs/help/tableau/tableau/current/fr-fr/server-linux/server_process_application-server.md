---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ceb578c41a3b0e7c3a69daf0ebbad6d038ebc2ac4308a64272367dc1a8e73077
title: Serveur d’applications Tableau Server
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/server_process_application-server.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/server_process_application-server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e3c6bca5b9298827b8549f29dc52a2b9304aa39f34d24988e99756e0e7df3c2e
description: Understand and troubleshoot the Tableau Server Application Server (VizPortal) process.
---
[Passer au contenu principal](#main-content)

# Serveur d’applications Tableau Server

Le serveur d’applications (VizPortal) gère l’application Web et les appels d’API REST. Le serveur d’applications prend également la navigation et la recherche. Pour garantir la haute disponibilité du serveur d’applications, configurez les instances sur chaque nœud du cluster Tableau Server.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processus</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Application Server</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>État</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">L’état du processus  Application Server est visible dans la page État. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/server-linux/fr-fr/service_viewstatus.htm" class="xref">Afficher le statut des processus du serveur</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Enregistrement</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Les journaux générés par le processus  Application Server se trouvent dans <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>vizportal</code>. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/server-linux/fr-fr/logs_loc.htm" class="xref">Journaux et emplacement des fichiers journaux Tableau Server</a>.</td></tr></tbody></table>

Que se passe-t-il en cas d’échec d’un processus de serveur d’applications ? Les demandes traitées par cette instance échoueront, mais les demandes suivantes seront routées vers d’autres processus du serveur d’applications en cours d’exécution. En supposant que le nœud contenant le serveur d’applications défaillant continue de s’exécuter, le processus défaillant devrait redémarrer automatiquement dans un délai de quelques secondes.

## Résolution des problèmes du serveur d’applications

Depuis la version 2024.2.0, les administrateurs peuvent activer les données de traçage d’activités et de ressources (ART) pour résoudre les problèmes liés au serveur d’applications. Les données ART capturées fournissent des informations détaillées sur l’utilisation de la mémoire et du processeur. Cette fonction peut s’avérer utile si des redémarrages du [Server Resource Manager (SRM)](https://help.tableau.com/current/server-linux/fr-fr/perf_guidelines.htm#SRM) se produisent sur votre serveur suite à la saturation de la mémoire native au niveau du serveur d’applications (VizPortal).

**Important :** lorsque vous activez ART, des entrées supplémentaires sont écrites dans les journaux vizportal Java et cpp. Vous ne devez pas laisser ART activé une fois votre enquête terminée. Assurez-vous de désactiver ART pour éviter une utilisation supplémentaire de l’espace disque.

### Activer les données ART sur Tableau Server

Pour activer les données ART :

1. Ouvrez une invite de commande en tant qu’administrateur sur le nœud initial (le nœud sur lequel TSM est installé).
2. Exécutez les commandes tsm suivantes :
    
    1. tsm configuration set -k [vizportal.enable\_art](https://help.tableau.com/current/server-linux/fr-fr/cli_configuration-set_tsm.htm#vizportal_enable_art) -v true
    2. tsm configuration set -k [vizportal.log\_art\_java](https://help.tableau.com/current/server-linux/fr-fr/cli_configuration-set_tsm.htm#vizportal_lot_art_java) -v true
    3. tsm configuration set -k [vizportal.art\_skip\_list](https://help.tableau.com/current/server-linux/fr-fr/cli_configuration-set_tsm.htm#vizportal_art_skip_list) -v "/v1/reportEventUnauthenticated,/v1/getSessionInfo,/v1/hasUnseenNotifications,/v1/refreshSession,/v1/getViews,/v1/getUsers,/v1/getWorkbooks,/v1/getView,/v1/getServerSettingsUnauthenticated,/v1/getProjectAncestors,/v1/getWorkbook"
    4. tsm restart

Les journaux du serveur d’applications se trouvent ici par défaut :

C:\\ProgramData\\Tableau\\Tableau Server\\data\\tabsvc\\logs\\vizportal

### Désactiver ART

Désactivez les données ART après avoir terminé votre enquête. Pour désactiver ART, exécutez les commandes suivantes à une invite de commande :

1. tsm configuration set -k vizportal.enable\_art -v false
2. tsm configuration set -k vizportal.log\_art\_java -v false
3. tsm configuration set -k vizportal.art\_skip\_list -v ""
4. tsm restart