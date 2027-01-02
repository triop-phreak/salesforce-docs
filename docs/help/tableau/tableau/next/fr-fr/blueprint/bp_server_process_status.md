---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 556d6a41b84663c16591297d72ca67f91bd58606eac756318cacadc253cf10a5
title: État des processus de Tableau Server
collection: tableau
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/next/fr-fr/blueprint/bp_server_process_status.md
canonical_url: https://help.tableau.com/v0.0/blueprint/fr-fr/bp_server_process_status.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b4d86ca28e98432d6de3e7f86244a15f081621871b448bcd6445609d5b524cf8
description: Blueprint reference for interpreting Tableau Server process statuses such as Active, Busy, and Passive.
---
[Passer au contenu principal](#main-content)

# État des processus de Tableau Server

> [!TIP]
> 
> Ce contenu fait partie de Tableau Blueprint, un cadre de maturité qui vous permet de réaliser une évaluation approfondie et d’améliorer la manière dont votre organisation utilise les données pour générer un impact. Pour commencer votre parcours, répondez aux questions de notre [évaluation](https://www.tableau.com/fr-fr/learn/webinars/tableaus-blueprint-self-assessment).

Remarque : cette rubrique s'applique uniquement à Tableau Server.

Lorsque Tableau Server fonctionne correctement, la plupart des processus sont affichés avec l'état Actif, Occupé ou Passif (référentiel). La liste ci-dessous présente les différents états possibles pour les processus :

- Actif : le processus fonctionne comme prévu. Consultez Répertoire de fichiers dans [Résoudre les problèmes liés aux processus de serveur](https://help.tableau.com/current/server/fr-fr/service_status_troubleshoot.htm) pour des détails sur les états actifs possibles.

- Occupé : le processus est en train d'exécuter une tâche. Consultez Répertoire de fichiers et Référentiel dans [Résoudre les problèmes liés aux processus de serveur](https://help.tableau.com/current/server/fr-fr/service_status_troubleshoot.htm) pour plus d’informations.

- Passif : le référentiel est en mode passif.

- Sans licence : le processus n'a pas de licence.

- Hors service : le processus est hors service. Les implications diffèrent selon le processus.

- État indisponible : Tableau Server est incapable de déterminer l'état du processus.

Pour déterminer l'état des processus, accédez à la [page d'état de Tableau Server](https://help.tableau.com/current/server/fr-fr/service_viewstatus.htm) ou la [page d'état de Tableau Services Manager](https://help.tableau.com/current/server/fr-fr/sign_in_tsm.htm). Ces pages présentent les processus Tableau Server, ainsi que des liens vers la documentation de dépannage, si l'un des processus ne fonctionne pas comme prévu. Si vous survolez l’indicateur d’état d’un processus avec votre curseur, une infobulle affiche le nom du nœud et le port sur lesquels le processus s’exécute.  
  
![/var/folders/9n/n72\_qt994kb\_ds5srmg219ld6pmw9\_/T/com.microsoft.Word/WebArchiveCopyPasteTempFiles/1\_updated.png](/tableau/next/fr-fr/blueprint/fr-fr/Img/bp_server_process_status_635x369.png)

À partir de Tableau 2019.3 et disponible dans le cadre de [Tableau Advanced Management](https://help.tableau.com/current/server/fr-fr/itm_intro.htm) , [Resource Monitoring Tool](https://help.tableau.com/current/server/fr-fr/rmt-intro.htm) donne un aperçu complet de l'état de Tableau Server, grâce à une interface utilisateur pour toutes les fonctionnalités, notamment l'état des processus. Resource Monitoring Tool interroge la page http://{URLdeTableauServer}/admin/systeminfo.xml de Tableau Server toutes les 15 secondes (par défaut) pour vérifier l'état. Si l'état est hors ligne ou s'il n'y a aucune réponse dans les 30 secondes pour trois requêtes d'interrogation consécutives, un incident Critique est créé. Pour en savoir plus, consultez la [rubrique Panne d'environnement](https://help.tableau.com/current/server/fr-fr/rmt-incidents-environment-down.htm).

Pour une intégration avec les outils de surveillance professionnels externes, utilisez l'API REST TSM pour obtenir l'[état](https://help.tableau.com/v0.0/api/tsm_api/en-us/docs/tsm-reference.htm#status) de chaque processus.

RECOMMANDATIONS ET MEILLEURES PRATIQUES :

En cas d'erreur, consultez la rubrique [Résoudre les problèmes liés aux processus de serveur](https://help.tableau.com/current/server/fr-fr/service_status_troubleshoot.htm) de l'aide en ligne et prenez un instantané du fichier journal si vous devez contacter l'assistance Tableau pour obtenir de l'aide.