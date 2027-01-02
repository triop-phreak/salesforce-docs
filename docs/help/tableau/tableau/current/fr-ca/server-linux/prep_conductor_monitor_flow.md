---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 52956d816023193da65034c472f6144b90082884c354b5011442aee7d6bffe5c
title: Surveiller l’état et les performances des flux
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/prep_conductor_monitor_flow.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/prep_conductor_monitor_flow.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 08e96966ec6ed35158381d825eb08c311c1be509d840df7143008174cfd639cd
description: Monitor flow health and performance and resolve errors after publishing.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Passer au contenu principal](#main-content)

# Surveiller l’état et les performances des flux

Après avoir publié des flux Tableau Prep et programmé leur exécution périodique, vous voulez vérifier qu’ils s’exécutent comme prévu et résoudre les problèmes au fur et à mesure qu’ils surviennent. Vous voulez également surveiller, résoudre et comprendre les performances de vos flux.

Besoin d’aide pour résoudre les problèmes liés à votre flux? Consultez [Résoudre les problèmes de Tableau Prep Builder](https://help.tableau.com/current/prep/fr-ca/prep_troubleshoot.htm).

Cette rubrique décrit les différentes méthodes fournies par Tableau Server pour vous aider à surveiller et à résoudre vos flux Tableau Prep.

## Détecter les problèmes au fur et à mesure qu’ils surviennent et les résoudre

Vous pouvez configurer Tableau Server pour envoyer des notifications par courriel en cas d’échec des flux, ou rechercher et examiner les erreurs sur Tableau Server à l’aide du menu Alertes ou en examinant les pages de flux pour les flux qui vous intéressent. Ce type de surveillance vous permet de détecter les problèmes au fur et à mesure qu’ils se produisent.

### Recevoir des notifications lorsqu’un flux échoue :

Vous pouvez configurer Tableau Server pour envoyer des notifications d’échec de flux par courriel, sur le site Tableau ou Slack. Pour configurer les notifications pour Tableau Server et vos sites, suivez les instructions de l’[Étape 2 : Configurer les paramètres de flux pour Tableau Server](https://help.tableau.com/current/server-linux/fr-ca/prep_conductor_configure_server_site_settings.htm#Step_3:_Configure_Server_event_notification_for_flow_failures).

### Afficher et résoudre les erreurs

**Remarque :** à partir de la version 2020.4.1, vous pouvez désormais créer et modifier des flux directement dans Tableau Server et Tableau Cloud. Le contenu de cette section s’applique à toutes les plateformes, sauf indication contraire. Pour plus d’informations sur la création de flux sur le Web, consultez [Tableau Prep sur le Web](https://help.tableau.com/current/server-linux/fr-ca/prep_web_auth.htm).

Les erreurs suivantes peuvent se produire lors de l’exécution d’un flux :

- **Erreurs de connexion :** les erreurs de connexion se produisent généralement lorsque Tableau Server est incapable de se connecter à une ou plusieurs entrées de données ou est incapable d’établir une connexion dans une ou plusieurs étapes de sortie.
    
    - Pour les erreurs de connexion d’entrée, utilisez l’option Modifier les connexions de l’onglet Connexions pour apporter des modifications aux détails de connexion, puis exécutez à nouveau le flux.
    - Pour les erreurs de connexion de sortie, vérifiez l’emplacement de sortie pour les étapes de sortie du flux. Si la sortie du flux est dirigée vers un partage réseau, assurez-vous que les étapes de sortie pointent vers un emplacement répertorié sûr. Après avoir apporté des modifications, republiez le flux et essayez de l’exécuter à nouveau.
        
        **Remarque :** pour corriger les erreurs de connexion de sortie pour les flux qui sortent vers un fichier ou un partage réseau, téléchargez le flux vers Tableau Prep Builder, puis republiez le flux sur votre serveur. Les flux qui sortent vers une source de données ou une base de données publiée peuvent être modifiés directement sur le Web.
- **Erreurs dans le flux :** s’il y a des erreurs dans une ou plusieurs étapes du flux, un message d’erreur s’affiche. Vous pouvez modifier le flux directement sur le Web et le republier. Vous pouvez également télécharger le flux sur Tableau Prep Builder, résoudre les erreurs, republier le flux sur le serveur, puis réexécuter le flux.
- **Tâches de flux suspendues :** lorsqu’une tâche de flux planifiée ne s’exécute pas après un nombre configuré de tentatives, la tâche de flux est suspendue. Par défaut, une tâche de flux est suspendue après 5 échecs de tâche de flux consécutifs.
    
    Un flux peut avoir plusieurs tâches planifiées qui lui sont affectées, mais seules les tâches ayant échoué sont suspendues. Toutes les autres tâches de flux continueront à s’exécuter sauf si elles contiennent des erreurs. Pour résoudre une tâche suspendue, examinez et résolvez les erreurs, puis exécutez le flux sur demande ou laissez le flux s’exécuter automatiquement en fonction de la programmation attribuée.
    
    **Remarque :** les administrateurs de serveur peuvent configurer le nombre de tentatives infructueuses déclenchant la suspension de l’exécution du flux à l’aide de l’option tsm configuration set. Pour plus de détails, consultez [Étape 5 : Configurations facultatives du serveur](https://help.tableau.com/current/server-linux/fr-ca/prep_conductor_config_server_optional.htm#Step_7_AutoSuspension).

Vous pouvez afficher les erreurs sur les pages suivantes :

#### Page Présentation du flux

Sur cette page, vous pouvez voir l’état de l’exécution du flux la plus récente et toutes les erreurs. Survolez le texte de l’erreur pour en consulter les détails. Si une tâche planifiée est suspendue, une icône d’avertissement s’affiche à côté de la programmation. Survolez l’icône pour voir l’état.

Après avoir résolu l’erreur qui a provoqué l’échec du flux ou la suspension de la tâche, vous pouvez exécuter le flux manuellement ou laisser le flux s’exécuter en fonction de la programmation attribuée. Pour les tâches de flux suspendues, cliquez sur le lien Accéder à la tâche planifiée dans l’infobulle de la tâche suspendue pour accéder à la page Tâches planifiées et cliquez sur le bouton Reprendre les tâches planifiées pour reprendre les tâches suspendues.

![Un flux de processus pour un ensemble de données intitulé « Tableau Prep Crane » affiche un message d’erreur : « Échec de l’actualisation incrémentielle à l’étape de sortie ».](/tableau/current/fr-ca/server-linux/fr-ca/Img/prep_server_overview_error.png)

#### Page Connexions

La page **Connexions** affiche l’état le plus récent et toutes les erreurs de connectivité associées. Pour corriger les erreurs de saisie, cliquez sur le menu Plus d’actions![L’option de menu Plus d’options représentée par 3 points.](/tableau/current/fr-ca/server-linux/fr-ca/Img/prep_server_rmoremenu.png) d’une connexion d’entrée pour modifier la connexion et modifier le nom du serveur, le port, le nom d’utilisateur et le mot de passe.

Pour corriger les erreurs de connexion de sortie, modifiez le flux directement ou téléchargez le flux dans Tableau Prep Builder, corrigez le chemin d’accès du fichier, puis republiez le flux pour continuer à l’exécuter.

![Détails de connexion avec un message d’erreur indiquant « Nom d’utilisateur ou mot de passe incorrect ».](/tableau/current/fr-ca/server-linux/fr-ca/Img/prep_server_connections_error.png)

#### Page Tâches planifiées

**Remarque :** Gestion des données est nécessaire pour voir cet onglet.

Affichez les tâches planifiées affectées à un flux. Si une tâche planifiée est suspendue, vous pouvez voir l’état de cette tâche ici et vous pouvez reprendre manuellement les tâches de flux à partir de cette page. Avant de reprendre une tâche suspendue, corrigez les erreurs du flux.

Les détails des erreurs ne sont pas affichés sur cette page, mais vous pouvez les consulter sur les pages Vue d’ensemble ou Historique d’exécution. Vous pouvez également cliquer sur les liens dans la colonne Type de programmation pour afficher les détails de ce qui a été programmé et pour modifier les tâches.

Une tâche planifiée suspendue reprendra automatiquement lorsque le flux est republié, si vous modifiez une connexion pour le flux ou exécutez manuellement les tâches de flux. Pour reprendre manuellement une tâche suspendue, sur la page Tâches planifiée, cliquez sur Reprendre les tâches planifiées. Cela reprend toutes les tâches suspendues pour le flux.

Pour reprendre des tâches individuelles, cliquez sur le menu Plus d’actions![L’option de menu Plus d’options représentée par 3 points.](/tableau/current/fr-ca/server-linux/fr-ca/Img/prep_server_rmoremenu.png) pour une tâche planifiée et sélectionnez Reprendre. Vous pouvez également cliquer sur Exécuter maintenant pour exécuter immédiatement toutes les tâches du flux.

![Une liste de tâches planifiées pour un flux de données avec leur statut.](/tableau/current/fr-ca/server-linux/fr-ca/Img/prep_linked_tasks_schedule_error.png)

#### Page Historique d’exécution

**Remarque :** Gestion des données est nécessaire pour voir cet onglet.

La page Historique d’exécution affiche les détails de toutes les exécutions de flux terminées ou en cours pour chaque sortie. Affichez les détails des erreurs en survolant les erreurs dans la colonne **Erreurs**. La colonne de durée indique la durée d’exécution du flux.

**Remarque :** à partir de la version 2020.2.1, le champ Type d’exécution affiche le type d’actualisation de la sortie. Dans les versions précédentes, ce champ indiquait si la sortie était exécutée selon une programmation ou sur demande. Pour plus d’informations sur la configuration des types d’actualisation de sortie, consultez [Actualiser les données de flux à l’aide d’une actualisation incrémentielle](https://help.tableau.com/current/prep/fr-ca/prep_incremental_refresh.htm).

![Historique d’exécution de Tableau Prep.](/tableau/current/fr-ca/server-linux/fr-ca/Img/prep_server_runhistory.png)

#### Alertes

Lorsqu’un flux échoue, le menu des alertes est renseigné avec les détails de l’erreur par l’option de réexécution du flux ou de téléchargement du flux pour résoudre les problèmes.

**Remarque :** les propriétaires de flux, les administrateurs de serveur ou de site peuvent voir ce menu.

![La boîte de dialogue Alertes affichant les détails de l’erreur et les options du menu des alertes permettant de réexécuter le flux ou de le télécharger pour résoudre le problème.](/tableau/current/fr-ca/server-linux/fr-ca/Img/prep_conductor_server_alerts.png)

### État du processus Tableau Prep Conductor

- La page d’état de Tableau Services Manager (TSM) est accessible dans TSM et peut être consultée par les administrateurs TSM. Vous devez pouvoir vous connecter à TSM pour voir cette page.
- La page d’état de Tableau Server s’affiche dans l’interface utilisateur Web de Tableau Server et est accessible par les administrateurs Tableau Server. Si vous survolez l’indicateur d’état d’un processus avec votre curseur, une infobulle affiche le nom du nœud et le port sur lequel le processus s’exécute. La page d’état de Tableau Server n’affiche pas les processus TSM.
    
    ![La page d’état de Tableau Server affichant le nom du nœud et le port sur lequel le processus Tableau Prep Conductor s’exécute.](/tableau/current/fr-ca/server-linux/fr-ca/Img/prep_conductor_process_status.png)
    
    Lorsque Tableau Server fonctionne correctement, Tableau Prep Conductor s’affiche comme Actif ou Occupé :
    
    - **Actif :** le processus fonctionne comme prévu.
    - **Occupé :** le processus est en train d’exécuter une tâche.
    - **En panne :** le processus est en panne. Les implications diffèrent selon le processus.
    - **Statut non disponible :** Tableau Server ne peut pas déterminer l’état du processus.

### Qui peut le faire?

- **Administrateurs de Tableau Server :**
    - Configurer des notifications par courriel au niveau du serveur
    - Configurer des notifications par courriel pour un site
    - Afficher les erreurs
    - Reprendre les tâches suspendues
    - Afficher les alertes
    - afficher l’état du processus
- **Administrateurs de site Tableau :**
    - Configurer des notifications par courriel au niveau du site
    - Afficher les erreurs
    - Reprendre les tâches suspendues
    - Afficher les alertes
- **Propriétaires de flux, responsables de projet et tout utilisateur autorisé à visualiser le flux :**
    - Afficher les erreurs
    - Reprendre les tâches suspendues
    - Afficher les alertes (propriétaires de flux)

## Autres articles de cette section