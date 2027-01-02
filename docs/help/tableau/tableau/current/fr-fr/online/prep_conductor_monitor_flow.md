---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9a54a9c072112e1293aa20729b651ca817e25322d37a80dbe8339b3bd7b193be
title: Surveiller l’intégrité et les performances des flux
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/prep_conductor_monitor_flow.md
canonical_url: https://help.tableau.com/current/online/fr-fr/prep_conductor_monitor_flow.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7826181021a7eacc6e6821fd6f4cfe1e845d0e282f3ba97e1595204945324429
description: Monitor flow health and performance and resolve errors after publishing.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Passer au contenu principal](#main-content)

# Surveiller l’intégrité et les performances des flux

Après avoir publié des flux et avoir planifié leur exécution périodique, vous souhaitez savoir qu’ils fonctionnent comme prévu et résoudre les problèmes à mesure qu’ils surviennent. Vous souhaitez également surveiller et comprendre les performances de vos flux.

Besoin d’aide pour résoudre les problèmes liés à votre flux ? Consultez [Résoudre les problèmes de Tableau Prep Builder](https://help.tableau.com/current/prep/fr-fr/prep_troubleshoot.htm).

Cette rubrique décrit les différentes méthodes fournies par Tableau Cloud pour vous aider à surveiller et dépanner vos flux Tableau Prep.

## Détecter les problèmes à mesure qu’ils se produisent et les résoudre

Dans Tableau Cloud, les notifications par e-mail sont automatiquement envoyées en cas d’échec des flux. Vous pouvez également rechercher et consulter les erreurs sur votre serveur à l’aide du menu Alertes ou en consultant les pages de flux pour les flux qui vous intéressent. Ce type de surveillance vous permet de détecter les problèmes au fur et à mesure qu’ils surviennent.

### Recevoir des notifications en cas d’échec d’un flux :

Les notifications par e-mail sont activées par défaut pour votre site dans Tableau Cloud. Vous pouvez le vérifier en accédant à la page **Paramètres** > **Général**.

### Afficher et résoudre les erreurs

**Remarque** : depuis la version 2020.4.1, vous pouvez désormais créer et modifier directement des flux dans Tableau Server et Tableau Cloud. Le contenu de cette rubrique s’applique à toutes les plates-formes, sauf mention spécifique. Pour plus d’informations sur la création de flux sur le Web, consultez [Tableau Prep sur le Web](https://help.tableau.com/current/online/fr-fr/prep_web_auth.htm).

Les erreurs suivantes peuvent se produire lors de l’exécution d’un flux :

- **Erreurs de connexion :** les erreurs de connexion se produisent généralement lorsque Tableau Cloud ne parvient pas à se connecter à une ou plusieurs entrées de données ou échoue à établir une connexion dans une ou plusieurs étapes de sortie.
    
    - Pour les erreurs de connexion en entrée, utilisez l’option Modifier les connexions dans l’onglet Connexions pour apporter des modifications aux détails de connexion, puis réexécutez le flux.
    - Pour les erreurs de connexion de sortie, vérifiez l’emplacement de sortie des étapes de sortie du flux. Si la sortie du flux est envoyée sur un partage réseau, assurez-vous que les étapes de sortie pointent vers un emplacement figurant sur la liste d’autorisations. Après avoir apporté des modifications, republiez le flux et essayez de l’exécuter à nouveau.
        
        **Remarque** : pour corriger les erreurs de connexion de sortie pour les flux envoyés vers un fichier ou un partage réseau, téléchargez le flux vers Tableau Prep Builder, puis republiez le flux vers votre serveur. Vous pouvez modifier directement sur le Web les flux envoyés vers une source de données ou une base de données publiée.
- **Erreurs dans le flux :** si des erreurs se produisent dans une ou plusieurs étapes du flux, un message d’erreur s’affiche. Vous pouvez modifier le flux directement sur le Web et le republier. Vous pouvez également télécharger le flux sur Tableau Prep Builder, résoudre les erreurs, republier le flux sur le serveur puis réexécuter le flux.
- **Tâches de flux suspendues :** si l’exécution d’une tâche de flux programmée échoue après un nombre de tentatives configuré, la tâche de flux est suspendue. Par défaut, une tâche de flux est suspendue après 5 échecs consécutifs de tâches de flux.
    
    Plusieurs tâches planifiées peuvent être affectées à un flux, mais seules les tâches ayant échoué sont suspendues. Toutes les autres tâches de flux continueront de s’exécuter à moins qu’elles ne comportent des erreurs. Pour redémarrer une tâche suspendue, analysez et corrigez les erreurs, puis exécutez le flux à la demande ou laissez le flux s’exécuter automatiquement en fonction de la programmation affectée.

Vous pouvez afficher les erreurs dans les pages suivantes :

#### Page Présentation du flux

Dans cette page, vous pouvez voir l’état de l’exécution de flux la plus récente et les éventuelles erreurs. Survolez le texte d’erreur pour consulter les détails de l’erreur. Si une tâche planifiée est suspendue, une icône d’avertissement apparaît en regard de la programmation. Survolez l’icône pour afficher l’état.

Après avoir résolu l’erreur à l’origine de l’échec du flux ou de la suspension de la tâche, vous pouvez exécuter le flux manuellement ou laisser le flux s’exécuter conformément à la programmation spécifiée. Pour les tâches de flux suspendues, cliquez sur le lien Accéder aux tâches planifiées dans l’infobulle de la tâche suspendue afin de naviguer jusqu’à la page Tâches planifiées puis cliquez sur le bouton Reprendre les tâches planifiées pour redémarrer les tâches suspendues.

![Un flux de processus pour un ensemble de données intitulé « Tableau Prep Crane » affiche un message d’erreur : « Échec de l’actualisation incrémentielle à l’étape “Sortie” ».](/tableau/current/fr-fr/online/fr-fr/Img/prep_server_overview_error.png)

#### Page Connexions

La page **Connexions** affiche l’état le plus récent et les éventuelles erreurs de connectivité. Pour corriger les erreurs d’entrée, cliquez sur le menu Autres actions ![L’option de menu Options supplémentaires représentée par 3 points.](/tableau/current/fr-fr/online/fr-fr/Img/prep_server_rmoremenu.png) d’une connexion d’entrée afin de modifier la connexion et modifiez le nom du serveur, le port, le nom d’utilisateur et le mot de passe.

Pour corriger les erreurs de connexion de sortie, modifiez le flux directement ou téléchargez le flux dans Tableau Prep Builder, corrigez le chemin d’accès du fichier, puis republiez le flux pour continuer à l’exécuter.

![Détails de connexion avec un message d’erreur indiquant « Nom d’utilisateur ou mot de passe incorrect ».](/tableau/current/fr-fr/online/fr-fr/Img/prep_server_connections_error.png)

#### Page Tâches planifiées

**Remarque** : vous avez besoin de Data Management pour voir cet onglet.

Affichez les tâches planifiées affectées à un flux. Si une tâche planifiée est suspendue, vous pouvez voir le statut de ces tâches ici et reprendre manuellement les tâches de flux à partir de cette page. Avant de reprendre une tâche suspendue, résolvez les erreurs dans le flux.

Les détails des erreurs ne sont pas affichés sur cette page, mais vous pouvez les consulter dans les pages Présentation ou Historique d’exécution. Vous pouvez également cliquer sur les liens dans la colonne Type de planification pour afficher les détails de ce qui a été planifié et pour modifier les tâches.

Une tâche planifiée suspendue redémarre automatiquement lorsque le flux est republié, si vous modifiez une connexion pour le flux ou exécutez manuellement les tâches de flux. Pour reprendre manuellement les tâches suspendues, dans la page Tâches planifiées, cliquez sur Reprendre les tâches planifiées. Toutes les tâches suspendues pour le flux redémarrent.

Pour reprendre des tâches individuelles, cliquez sur le menu Autres actions ![L’option de menu Options supplémentaires représentée par 3 points.](/tableau/current/fr-fr/online/fr-fr/Img/prep_server_rmoremenu.png) pour une tâche planifiée et sélectionnez Reprendre. Vous pouvez également cliquer sur Exécuter maintenant pour exécuter toutes les tâches du flux immédiatement.

![Une liste de tâches planifiées pour un flux de données avec leur statut.](/tableau/current/fr-fr/online/fr-fr/Img/prep_linked_tasks_schedule_error.png)

#### Page Historique d’exécution

**Remarque** : vous avez besoin de Data Management pour voir cet onglet.

La page Historique d’exécution affiche les détails de toutes les exécutions de flux terminées ou en cours pour chaque sortie. Vous pouvez afficher les détails de l’erreur en survolant les erreurs dans la colonne **Erreurs**. La colonne de durée vous indique le temps d’exécution du flux.

**Remarque** : depuis la version 2020.2.1, le champ Type d’exécution affiche le type d’actualisation pour la sortie. Dans les versions précédentes, ce champ montrait si la sortie était exécutée de manière programmée ou à la demande. Pour plus d’informations sur la configuration des types d’actualisation de sortie, consultez [Actualiser les données de flux en utilisant une actualisation incrémentielle](https://help.tableau.com/current/prep/fr-fr/prep_incremental_refresh.htm).

![Historique d’exécution de Tableau Prep.](/tableau/current/fr-fr/online/fr-fr/Img/prep_server_runhistory.png)

#### Alertes

En cas d’échec d’un flux, les détails de l’erreur sont renseignés dans le menu de l’alerte avec l’option de réexécution du flux ou de téléchargement du flux à dépanner.

**Remarque** : les Les propriétaires de flux et les administrateurs de site peuvent voir ce menu.

![La boîte de dialogue Alertes affichant les détails de l’erreur et les options du menu des alertes pour réexécuter le flux ou le télécharger afin de résoudre le problème.](/tableau/current/fr-fr/online/fr-fr/Img/prep_conductor_server_alerts.png)

### Qui peut le faire ?

- **Administrateurs de site Tableau** :
    - Configurer des notifications par e-mail au niveau du site
    - Afficher les erreurs
    - Reprendre les tâches suspendues
    - Afficher les alertes
- **Propriétaires de flux, responsables de projets et utilisateurs autorisés à afficher le flux** :
    - Afficher les erreurs
    - Reprendre les tâches suspendues
    - Afficher les alertes (propriétaires de flux)

## Autres articles de cette section