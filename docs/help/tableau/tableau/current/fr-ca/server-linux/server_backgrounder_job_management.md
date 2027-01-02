---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9f6411875c24c79cccae1553d575c1609e2192c8aa99b54c95bd66558eb208df
title: Gérer les tâches du gestionnaire de processus en arrière-plan dans Tableau Server
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/server_backgrounder_job_management.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/server_backgrounder_job_management.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 052769627fe0b498cdd8cbf6b9dd1950a7f668f93058c49ff447a92f2e166c72
description: Manage background jobs, tasks, and statuses in Tableau Cloud.
products:
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Gérer les tâches du gestionnaire de processus en arrière-plan dans Tableau Server

Dans Tableau Server, les utilisateurs peuvent programmer l’exécution périodique d’actualisations d’extraits, d’abonnements ou de flux. Ces éléments programmés sont appelés **Tâches**. Le processus du gestionnaire de processus en arrière-plan lance des instances uniques de ces tâches pour les exécuter à l’heure prévue. Les instances uniques des tâches qui sont initiées en conséquence sont appelées **Travaux**. Une exécution déclenchée manuellement crée également une tâche, que ce soit avec **Exécuter maintenant** dans l’interface Web ou par programmation, avec l’API REST ou des commandes tabcmd.

Par exemple, une tâche d’actualisation d’extrait est créée pour être exécutée quotidiennement à 9 heures. Il s’agit d’une tâche d’actualisation d’extrait, et chaque jour à 9 h, un travail sera créé pour que le gestionnaire de processus en arrière-plan s’exécute. En plus des travaux générés par l’utilisateur, le gestionnaire de processus en arrière-plan exécute également un certain nombre de tâches système pour le compte de l’utilisateur afin de prendre en charge les flux de travail généraux de Tableau, par exemple la génération d’images miniatures.

L’exécution de tous ces travaux peut signifier que le gestionnaire de processus en arrière-plan utilise beaucoup de ressources à divers moments de la journée. Grâce à la fonction de gestion des travaux, les administrateurs de serveurs et de sites peuvent obtenir plus de détails sur ces travaux qui se déroulent sur leur serveur ou site, et prendre des mesures pour mieux gérer l’utilisation des ressources du serveur. Les travaux système ne sont visibles que par les administrateurs de Server et sont filtrés par défaut.

Les paramètres **Exécuter maintenant** de la page de paramètres **Général** vous permettent également de gérer vos ressources en autorisant ou en bloquant l’exécution manuelle des travaux par les utilisateurs. Par défaut, cette option est sélectionnée pour permettre aux utilisateurs d’exécuter des travaux manuellement. Désactivez la case à cocher pour empêcher les utilisateurs d’exécuter des travaux manuellement. Pour en savoir plus sur la gestion des ressources du gestionnaire de processus en arrière-plan, consultez [Processus du gestionnaire de processus en arrière-plan Tableau Server](https://help.tableau.com/current/server-linux/fr-ca/server_process_backgrounder.htm).

La page Travaux qui contient l’information sur les travaux est accessible en naviguant dans le menu **Tâches existantes** du menu de navigation de gauche.

**Remarque :** L’information sur les travaux ne peut être consultée que par les administrateurs de site Server et.

## Présentation

Cette rubrique décrit comment afficher et comprendre l’information affichée dans la page Travaux.

En haut de la page se trouvent des statistiques de haut niveau sur le nombre de travaux **échoués**, **terminés** et **annulés** au cours des 24 dernières heures. Pour les administrateurs de serveur, cela inclut également les tâches système. L’application de filtres ne modifie pas ces valeurs.

![Case à cocher Afficher les tâches système dans les options de filtre des tâches.](/tableau/current/fr-ca/server-linux/fr-ca/Img/backgrounder_job_management.png)

Chaque tâche générée s’accompagne d’une ID de tâche, de son statut, de sa priorité, du type de tâche dont elle provient, du contenu qui lui est associé, de sa durée d’exécution actuelle si elle est en cours, de son temps d’attente actuel si elle est en file, ainsi que des moyennes de durée d’exécution et de temps d’attente.

Sélectionnez un nom dans la colonne **Contenu** pour accéder à la page de ce contenu. Si le contenu a été supprimé, la colonne **Contenu** n’affiche ni nom ni lien. Les tâches qui ne sont associées à aucun contenu, comme les tâches Système, affichent un tiret (-).

Tableau enregistre les temps d’exécution et les temps d’attente historiques pour calculer la durée d’exécution moyenne et le temps d’attente moyen. Les temps d’exécution moyens et les temps d’attente moyens sont calculés sous forme de moyennes pondérées à l’aide de la formule suivante : ((temps d’exécution actuel ou temps d’attente moyen x 4) + temps d’exécution ou temps d’attente le plus récent)/ 5.

Pour plus d’informations sur un travail et sa tâche, sélectionnez l’ID du travail pour ouvrir la page Détails de la tâche. L’ID du travail permet également de repérer le travail dans les vues administratives ou d’interroger la [base de données des groupes de travail](https://tableau.github.io/tableau-data-dictionary/2019.4/data_dictionary.htm).

> [!IMPORTANT]
> 
> **Important :** Les travaux qui existaient 24 heures ou plus avant une mise à niveau vers Tableau Server 2019.4 n’auront pas de données pour le **temps d’attente moyen**, la **durée d’exécution moyenne**, la **durée de la dernière exécution** et **Créateur du travail** dans la page **Travaux**.

### Détails de la tâche

Depuis version 2026.3.0, la page **Détails de la tâche** affiche des informations sur la tâche d’un travail et son historique d’exécution au cours des 30 derniers jours. Utilisez-la pour vérifier qu’une tâche s’exécute normalement. En cas de problème, vous découvrez pourquoi une tâche a échoué, qui est propriétaire du contenu, ou vous repérez des tendances comme des échecs à répétition ou des temps d’attente plus longs.

Vous pouvez ouvrir la page **Détails de la tâche** à partir de la page Tâches de deux manières :

- Sélectionnez un ID de tâche.
- Sélectionnez les points de suspension à côté de l’ID de tâche, puis **Afficher les détails**.

**Remarque :** Si le contenu associé à une tâche a été supprimé, un clic sur l’ID de tâche ouvre une boîte de dialogue au lieu de la page Détails de la tâche.

![Page Détails de la tâche affichant les paramètres de la tâche et un tableau de l’historique d’exécution des tâches.](/tableau/current/fr-ca/server-linux/fr-ca/Img/task_details.png)

Des informations sur la tâche sont visibles en haut de la page :

- **Contenu** : le contenu associé à la tâche. Sélectionnez le nom pour accéder à la page du contenu.
- **Propriétaire du contenu** : l’utilisateur qui possède le contenu.
- **Projet** : le projet qui contient le contenu.
- **Site** : le site qui contient le contenu.
- **Dernière exécution réussie** : la date et l’heure auxquelles la tâche s’est exécutée avec succès pour la dernière fois.
- **Date et heure de la prochaine exécution** : la date et l’heure de la prochaine exécution programmée de la tâche.
- **Durée moyenne d’exécution** : la durée moyenne d’exécution des travaux de la tâche, obtenue par une moyenne pondérée des travaux récents de la tâche.
- **Temps moyen en file d’attente** : le temps moyen que les travaux de la tâche passent en file d’attente avant de démarrer, obtenu selon le même calcul que la durée d’exécution moyenne.
- **Type de tâche** : le genre de tâche, comme une actualisation d’extrait, un abonnement ou un flux.
- **Programmation** : la fréquence à laquelle la tâche s’exécute, avec l’heure et le fuseau horaire.
- **Priorité** : la priorité de la tâche. Un nombre plus bas correspond à une priorité plus élevée.
- **Créateur de la tâche** : l’utilisateur qui a créé la tâche.

La section **Historique d’exécution des tâches** répertorie chaque travail généré par la tâche au cours des 30 derniers jours, du plus récent au plus ancien. Faites défiler vers le bas pour charger les tâches plus anciennes. Chaque tâche s’accompagne de :

- **ID de la tâche** : le numéro d’identification de la tâche. Utilisez-le pour repérer la tâche dans les vues administratives.
- **LUID de la tâche** : l’identifiant unique de la tâche. Utilisez-le pour identifier la tâche dans l’API REST.
- **État** : l’état de la tâche, par exemple Terminé, Échoué ou Annulé.
- **Détails** : les messages concernant la tâche. Par exemple, une tâche d’abonnement indique le nombre de vues envoyées avec succès. Certains messages précisent pourquoi la tâche a échoué, signalent un retard ou expliquent son annulation.
- **Date de programmation** : la date et l’heure programmées pour l’exécution de la tâche.
- **Date de démarrage** : la date et l’heure de début d’exécution de la tâche.
- **Date de fin** : la date et l’heure de fin de la tâche.
- **Temps en file d’attente** : la durée en file d’attente de la tâche avant son démarrage.
- **Durée d’exécution** : la durée d’exécution de la tâche.

### Types de tâches

On distingue plusieurs types de tâches :

- Extraits : inclut la création d’extraits, les actualisations d’extraits incrémentielles et les actualisations d’extraits complètes. Les extraits peuvent s’exécuter selon une programmation ou manuellement avec **Exécuter maintenant**. Pour plus d’informations sur les actualisations d’extraits, consultez [Démarrage rapide : Actualiser des extraits sur une programmation](https://help.tableau.com/current/server-linux/fr-ca/qs_refresh_extracts.htm).
- Abonnements : Comprend les abonnements aux classeurs et aux vues. Les abonnements peuvent s’exécuter selon une programmation ou lorsque les données sont actualisées. Pour plus d’informations, consultez [Configurer un site pour les abonnements](https://help.tableau.com/current/server-linux/fr-ca/subscribe.htm).
- Flux : inclut les exécutions de flux planifiées et manuelles. Consultez [Capacité d’exécution des tâches](https://help.tableau.com/current/online/fr-ca/to_site_capacity.htm) pour plus d’informations sur la durée d’exécution maximale des flux et [Capacité de tâches simultanées](https://help.tableau.com/current/online/fr-ca/to_site_capacity.htm) pour connaître les limites de capacité lors de l’exécution de tâches de flux simultanées. La planification d’un nombre de flux supérieur au nombre de blocs de ressources dont vous disposez peut entraîner une erreur. Voir l’article de la base de connaissances [Tâche de flux en attente](https://kb.tableau.com/articles/Issue/flow-job-ending-with-cannot-run-because-your-site-has-reached-its-concurrency-limit-for-extract-refreshes?lang=fr-ca) pour en savoir plus.
- Chiffrement : comprend les éléments suivants :
    
    - Chiffrement et déchiffrement des extraits
    - Chiffrement et déchiffrement des flux
    - Création d’une nouvelle clé pour les extraits et les flux
- Système : comprend toutes les tâches système que le gestionnaire de processus en arrière-plan gère dans les coulisses pour prendre en charge Tableau Server.

### Filtres

Vous pouvez filtrer de manière à ne voir que certains travaux. Les filtres disponibles sont par type d’état de la tâche, type de tâche et plage temporelle. Pour le filtre Plage temporelle, vous pouvez choisir entre moins une heure et 24 heures, par incréments de quatre heures. L’option de filtrage dans les travaux système est disponible si vous êtes administrateur de serveur.

## Annulation de travaux

Les travaux d’actualisations d’extraits, d’abonnements et d’exécution de flux peuvent être annulés. Vous ne pouvez annuler qu’un seul travail à la fois et la sélection de plusieurs travaux à la fois pour annulation n’est pas prise en charge.

Lorsque vous annulez un travail, un courriel indiquant l’heure à laquelle le travail a été annulé, le contenu affecté et l’heure à laquelle le travail a été exécuté avant d’être annulé est envoyé aux destinataires que vous sélectionnez dans la boîte de dialogue **Annuler la tâche**. De plus, vous pouvez ajouter vos notes personnalisées à inclure dans le courriel.

Si vous ne sélectionnez aucun destinataire, le travail sera annulé, mais aucun courriel ne sera envoyé.

Pour annuler une tâche, sélectionnez les points de suspension à côté de l’ID de la tâche, puis utilisez la boîte de dialogue pour annuler la tâche :

![Bouton Annuler.](/tableau/current/fr-ca/server-linux/fr-ca/Img/backgrounder_job_cancel.png)

![Boîte de dialogue d’annulation des tâches avec une case à cocher permettant d’envoyer un courriel aux administrateurs de site au sujet des tâches annulées en surbrillance.](/tableau/current/fr-ca/server-linux/fr-ca/Img/backgrounder_job_cancel_dialog.png)

## État

Il y a sept types de statut de travail possibles. Vous pouvez survoler chaque statut pour afficher des détails plus pertinents.

- **Terminé :** Ce travail s’affiche comme **Terminé avec succès** et vous pouvez voir l’heure à laquelle le travail est terminé dans l’infobulle qui s’affiche lorsque vous survolez le statut.
    
    ![Une coche verte apparaît à côté du mot « Terminé ».](/tableau/current/fr-ca/server-linux/fr-ca/Img/backgrounder_job_completed.png)
    
    ![Un message indique qu’une tâche a été terminée avec succès le 13 juin 2019 à 10h23.](/tableau/current/fr-ca/server-linux/fr-ca/Img/backgrounder_job_completed_tootip.png)
- **En cours :** Ce travail s’affiche comme **En cours**. La durée d’exécution du travail est affichée dans l’infobulle lorsque vous survolez le statut.
    
    ![Icône En cours.](/tableau/current/fr-ca/server-linux/fr-ca/Img/backgrounder_job_inprogress.png)
    
    ![Une infobulle indiquant la durée d’exécution de la tâche en cours.](/tableau/current/fr-ca/server-linux/fr-ca/Img/backgrounder_job_inprogress_tooltip.png)
- **En cours :** Ce travail est **en cours**, mais il est en **retard**. Tableau garde la trace des durées d’exécution moyennes pour le même travail, et si le temps d’exécution actuel est plus long que la durée d’exécution moyenne, alors il est considéré comme étant en retard. Les durées d’exécution supérieures à la moyenne sont indiquées dans l’infobulle qui s’affiche lorsque vous survolez le statut du travail.
    
    ![Icône En cours indiquant une durée d’exécution de tâche plus longue que les exécutions précédentes.](/tableau/current/fr-ca/server-linux/fr-ca/Img/backgrounder_job_late.png)
    
    ![Une infobulle indiquant que la durée d’exécution de la tâche en cours est supérieure aux durées d’exécution précédentes.](/tableau/current/fr-ca/server-linux/fr-ca/Img/backgrounder_job_late_tooltip.png)
- **En attente :** Ce travail est actuellement **en attente**, attendant son exécution lorsque le gestionnaire de processus en arrière-plan aura de la capacité disponible. L’infobulle qui s’affiche lorsque vous survolez le statut indique la durée pendant laquelle le travail a été dans la file d’attente.
    
    ![Icône de mise en file d’attente de la tâche.](/tableau/current/fr-ca/server-linux/fr-ca/Img/backgrounder_job_queued.png)
    
    ![Une infobulle indiquant la durée de mise en file d’attente en cours.](/tableau/current/fr-ca/server-linux/fr-ca/Img/backgrounder_job_queued_tooltip.png)
- **En attente :** Le flux ne peut pas être exécuté, car le nombre de blocs de ressources est inférieur au nombre de flux que vous avez planifié et le site a atteint sa limite de simultanéité.
    
    ![Icône de mise en file d’attente de la tâche.](/tableau/current/fr-ca/server-linux/fr-ca/Img/backgrounder_job_queued.png)
    
    ![Une notification indiquant qu’une tâche en file d’attente ne peut pas s’exécuter, car le site a atteint le nombre maximal d’actualisations d’extraits simultanées.](/tableau/current/fr-ca/server-linux/fr-ca/Img/backgrounder_job_pending_flow.png)
- **En attente :** Ce travail est actuellement **en attente**, mais il est **en retard**. Tableau effectue le suivi des durées d’attente moyennes pour le même travail, et si le temps d’exécution actuel est plus long que la durée d’attente moyenne, alors il est considéré comme étant en retard. La durée pendant laquelle le travail a été mis en file d’attente est indiquée dans l’infobulle qui s’affiche lorsque vous survolez le statut.
    
    ![Icône de mise en file d’attente de la tâche indiquant une durée de mise en file d’attente plus longue que les exécutions précédentes.](/tableau/current/fr-ca/server-linux/fr-ca/Img/backgrounder_job_queued_late.png)
    
    ![Une infobulle indiquant que la durée de mise en file d’attente en cours est supérieure aux durées de mise en file d’attente précédentes.](/tableau/current/fr-ca/server-linux/fr-ca/Img/backgrounder_job_queued_late_toolip.png)
- **Annulé :** Ce travail a été **annulé** par un administrateur de serveur ou de site. L’heure d’annulation du travail et la durée de son exécution avant l’annulation sont indiquées dans l’infobulle qui s’affiche lorsque vous survolez le statut.
    
    ![Un point d'exclamation jaune et le mot « Annulé ».](/tableau/current/fr-ca/server-linux/fr-ca/Img/backgrounder_job_canceled.png)
    
    ![Un message indique qu’une tâche a été annulée le 11 juin 2019 à 21h55 après avoir été exécutée pendant 29,5 minutes.](/tableau/current/fr-ca/server-linux/fr-ca/Img/backgrounder_job_canceled_tooltip.png)
- **Échec :** Ce travail s’affiche comme **ayant échoué**. L’heure à laquelle le travail a échoué, la durée d’exécution avant l’échec et la raison de l’échec du travail sont indiquées dans l’infobulle qui s’affiche lorsque vous survolez le statut.
    
    ![Un point d’exclamation rouge à côté du mot « Échec ».](/tableau/current/fr-ca/server-linux/fr-ca/Img/backgrounder_job_failed.png)
    
    ![Un message indique qu’une tâche a échoué le 11 juin 2019 à 4h23 après avoir été exécutée pendant 51,6 minutes en raison d’identifiants non valides.](/tableau/current/fr-ca/server-linux/fr-ca/Img/backgrounder_job_failed_tooltip.png)
- **Suspendu :** Ce travail s’affiche comme **Échec** avec une icône de pause. Si le travail échoue 5 fois de suite, le travail est suspendu. Les tâches suspendues sont toujours disponibles, mais le gestionnaire de processus en arrière-plan ne créera pas de travaux pour ces tâches jusqu’à ce que l’utilisateur les reprenne.
    
    ![Icône de tâche suspendue.](/tableau/current/fr-ca/server-linux/fr-ca/Img/backgrounder_job_suspended.png)
    
    ![Une infobulle expliquant qu’il est impossible d’exécuter des tâches suspendues.](/tableau/current/fr-ca/server-linux/fr-ca/Img/backgrounder_job_suspended_details.png)