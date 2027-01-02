---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 465b7f6a83d33406da5c345b0278fb31f7f6ef782950b66357cb0220d8bd8171
title: État des processus de Tableau Server
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/blueprint/bp_server_process_status.md
canonical_url: https://help.tableau.com/current/blueprint/fr-ca/bp_server_process_status.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c63208e4d24f4b5893f20e25366d4d62d81ae16b0b49eb27a5071dafdf72bed9
description: Blueprint reference for interpreting Tableau Server process statuses such as Active, Busy, and Passive.
---
[Passer au contenu principal](#main-content)

# État des processus de Tableau Server

> [!TIP]
> 
> Ce contenu fait partie de Tableau Blueprint, un cadre de maturité vous permettant d’approfondir et d’améliorer la façon dont votre organisation utilise les données pour générer de l’impact. Pour commencer votre voyage, faites notre [évaluation](https://www.tableau.com/fr-ca/learn/webinars/tableaus-blueprint-self-assessment).

Remarque : Cet article s’applique uniquement à Tableau Server.

La plupart des processus s’affichent comme actifs, occupés ou passifs (référentiel) lorsque Tableau Server fonctionne correctement. Les états de processus possibles sont énumérés dans la liste ci-dessous :

- Actif : Le processus fonctionne comme prévu. Pour en savoir davantage sur les états actifs possibles, veuillez accéder au stockage de fichiers dans [Dépannage des processus Tableau Server](https://help.tableau.com/current/server/fr-ca/service_status_troubleshoot.htm).

- Occupé : Le processus termine présentement certaines tâches. Veuillez accéder au stockage de fichiers dans [Dépannage des processus Tableau Server](https://help.tableau.com/current/server/fr-ca/service_status_troubleshoot.htm) pour en savoir davantage.

- Passif : Le référentiel est en mode passif.

- Sans permis : Le processus est sans permis.

- Panne : Le processus est en panne. Les implications diffèrent selon le processus.

- État indisponible : L’état du processus n’est pas en mesure d’être déterminé par Tableau Server.

Rendez-vous à la [Page d’état de Tableau Server](https://help.tableau.com/current/server/fr-ca/service_viewstatus.htm) ou à la [Page d’état de Tableau Services Manager](https://help.tableau.com/current/server/fr-ca/sign_in_tsm.htm) pour trouver l’état des processus. Ces pages incluent les processus Tableau Server, ainsi que des liens vers la documentation de dépannage si un processus ne fonctionne pas comme prévu. Si vous survolez l’indicateur d’état d’un processus avec votre curseur, une infobulle affiche le nom du nœud et le port sur lequel le processus s’exécute.  
  
![/var/folders/9n/n72\_qt994kb\_ds5srmg219ld6pmw9\_/T/com.microsoft.Word/WebArchiveCopyPasteTempFiles/1\_updated.png](/tableau/current/fr-ca/blueprint/fr-ca/Img/bp_server_process_status_635x369.png)

Depuis Tableau 2019.3, l’outil [Resource Monitoring Tool](https://help.tableau.com/current/server/fr-ca/rmt-intro.htm) est offert en tant que composant du module [Tableau Advanced Management](https://help.tableau.com/current/server/fr-ca/itm_intro.htm) et donne un aperçu complet de l’état de Tableau Server, grâce à une interface utilisateur Web pour toutes les fonctionnalités, dont l’état des processus. L’outil Ressource Monitoring Tool interroge la page http://{TableauServerUrl}/admin/systeminfo.xml de Tableau Server toutes les 15 secondes (par défaut) pour vérifier l’état. Si l’état est hors ligne, ou s’il n’y a pas de réponse dans les 30 secondes qui suivent, pour trois requêtes d’interrogation consécutives, alors un incident critique est créé. Pour en savoir plus, consultez l’article sur les [pannes d’environnement](https://help.tableau.com/current/server/fr-ca/rmt-incidents-environment-down.htm).

Pour une intégration avec les outils de surveillance professionnels externes, utilisez l’API REST de TSM pour obtenir l’[état](https://help.tableau.com/v0.0/api/tsm_api/fr-ca/docs/tsm-reference.htm#status) de chaque processus.

RECOMMANDATIONS DE PRATIQUES EXEMPLAIRES :

En cas d’erreur, consultez l’article [Résoudre les problèmes liés aux processus de serveur](https://help.tableau.com/current/server/fr-ca/service_status_troubleshoot.htm) dans l’aide en ligne et prenez une capture du journal si vous devez communiquer avec le service d’assistance de Tableau pour obtenir de l’aide.