---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 86c44a82c50c0c1441ad371492ac9121f53a626ad38fe4c7c1f668740e5cf624
title: Gestion des travaux d’arrière-plan dans Tableau Server
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/server_backgrounder_job_management.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/server_backgrounder_job_management.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2b857acfef5eaddb8550ea6d85baa431b6be6ea792f3e258c3bfa1ceb8ff7fcf
description: Manage background jobs, tasks, and statuses in Tableau Cloud.
products:
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Gestion des travaux d’arrière-plan dans Tableau Server

Dans Tableau Server, les utilisateurs peuvent programmer l’exécution périodique d’actualisations d’extraits, d’abonnements ou de flux. Ces éléments programmés sont appelés **Tâches**. Le processus Backgrounder lance des instances uniques de ces tâches pour les exécuter à l’heure prévue. Les instances uniques des tâches qui sont initiées en conséquence sont appelées **Travaux**. Des travaux sont également créés en vue d’exécutions lancées manuellement, en sélectionnant **Exécuter maintenant** dans l’interface Web, par programmation via l’API REST ou via des commandes tabcmd.

Par exemple, une tâche d’actualisation d’extrait est créée pour être exécutée quotidiennement à 9 heures. Il s’agit d’une tâche d’actualisation d’extrait, et chaque jour à 9 h, un travail sera créé pour que le Backgrounder s’exécute. En plus des travaux générés par l’utilisateur, le Backgrounder exécute également un certain nombre de tâches système pour le compte de l’utilisateur afin de prendre en charge les flux de travail généraux de Tableau, par exemple la génération d’images miniatures.

L’exécution de tous ces travaux peut signifier que le Backgrounder utilise beaucoup de ressources à divers moments de la journée. Grâce à la fonction de gestion des travaux, les administrateurs de serveurs et de sites peuvent obtenir plus de détails sur ces travaux qui se déroulent sur leur serveur ou site, et prendre des mesures pour mieux gérer l’utilisation des ressources du serveur. Les travaux système ne sont visibles que par les administrateurs du serveur et sont filtrés par défaut.

Les paramètres **Exécuter maintenant** de la page de paramètres **Général** vous permettent également de gérer vos ressources en autorisant ou en bloquant l’exécution manuelle des travaux par les utilisateurs. Par défaut, cette option est sélectionnée pour permettre aux utilisateurs d’exécuter des travaux manuellement. Désactivez la case à cocher pour empêcher les utilisateurs d’exécuter des travaux manuellement. Pour en savoir plus sur la gestion des ressources du Backgrounder, consultez [Processus backgrounder Tableau Server](https://help.tableau.com/current/server-linux/fr-fr/server_process_backgrounder.htm).

La page Travaux qui contient les informations sur les travaux est accessible en naviguant dans le menu **Tâches existantes** du menu de navigation de gauche.

**Remarque :** les informations sur les travaux ne peuvent être consultées que par les administrateurs de serveur et de site.

## Présentation

Cette rubrique décrit comment afficher et comprendre les informations affichées dans la page Travaux.

En haut de la page se trouvent des statistiques générales sur le nombre de travaux **échoués**, **terminés** et **annulés** au cours des 24 dernières heures. Pour les administrateurs de serveur, cela inclut également les tâches système. L’application de filtres ne modifie pas ces valeurs.

![Case à cocher Afficher les travaux système dans les options de filtre Travail.](/tableau/current/fr-fr/server-linux/fr-fr/Img/backgrounder_job_management.png)

Pour chaque travail généré, plusieurs informations sont disponibles : ID de travail, statut de ce travail, priorité, type de tâche à partir de laquelle le travail a été généré, contenu associé au travail, ainsi que la durée d’exécution actuelle – si le travail est en cours, le temps d’attente actuel, et s’il est dans une file d’attente, la durée moyenne d’exécution et le temps d’attente moyen.

Sélectionnez un nom dans la colonne **Contenu** pour accéder à la page de ce contenu. Si le contenu a été supprimé, la colonne **Contenu** n’affiche ni nom ni lien. Les travaux qui ne sont pas associés à un contenu, tels que les travaux système, affichent un tiret (-).

Tableau enregistre les durées d’exécution et les temps d’attente historiques pour calculer la durée moyenne d’exécution et le temps d’attente moyen. La durée moyenne d’exécution et le temps d’attente moyen sont calculés sous forme de moyennes pondérées à l’aide de la formule suivante : ((durée d’exécution actuelle ou temps d’attente moyen x 4) + durée d’exécution ou temps d’attente le plus récent)/ 5.

Pour plus d’informations sur un travail et sa tâche, sélectionnez l’ID de travail pour ouvrir la page Détails de la tâche. Vous pouvez également utiliser l’ID de travail pour rechercher le travail dans les vues administratives ou pour interroger la [base de données Workgroups](https://tableau.github.io/tableau-data-dictionary/2019.4/data_dictionary.htm).

> [!IMPORTANT]
> 
> **Important :** les travaux qui existaient 24 heures ou plus avant une mise à niveau vers Tableau Server 2019.4 n’auront pas de données pour les options **Durée moyenne de la file d’attente**, **Durée moyenne d’exécution**, **Durée de la dernière exécution** et **Créateur du travail** dans la page **Travaux**.

### Détails de la tâche

Depuis la version 2026.3.0, la page **Détails de la tâche** affiche des informations sur la tâche d’un travail et son historique d’exécution au cours des 30 derniers jours. Utilisez-les pour vérifier qu’une tâche s’exécute comme prévu. En cas de problème, vous pouvez déterminer pourquoi une tâche a échoué et qui possède le contenu, ou repérer des tendances telles que des échecs répétés ou des temps d’attente plus longs dans la file d’attente.

Vous pouvez ouvrir la page **Détails de la tâche** depuis la page Travaux de deux manières :

- Sélectionnez un ID de travail.
- Sélectionnez les points de suspension à côté de l’ID du travail, puis sélectionnez **Afficher les détails**.

**Remarque :** si le contenu associé à un travail a été supprimé, sélectionner l’ID de travail ouvre une boîte de dialogue au lieu de la page Détails de la tâche.

![Une page Détails de la tâche affichant les paramètres de la tâche et une table de l’historique d’exécution des travaux.](/tableau/current/fr-fr/server-linux/fr-fr/Img/task_details.png)

En haut de la page, vous pouvez voir des informations sur la tâche :

- **Contenu** : le contenu associé à la tâche. Sélectionnez le nom pour accéder à la page du contenu.
- **Propriétaire du contenu** : l’utilisateur qui possède le contenu.
- **Projet** : le projet qui contient le contenu.
- **Site** : le site qui contient le contenu.
- **Dernière exécution réussie** : la date et l’heure de la dernière exécution réussie de la tâche.
- **Date et heure de la prochaine exécution** : la date et l’heure de la prochaine exécution programmée de la tâche.
- **Durée moyenne d’exécution** : la durée moyenne nécessaire à l’exécution des travaux de la tâche, calculée sous forme de moyenne pondérée des travaux récents de la tâche.
- **Temps moyen en file d’attente** : la durée moyenne pendant laquelle les travaux restent dans la file d’attente avant de démarrer, calculée de la même manière que la durée moyenne d’exécution.
- **Type de tâche** : le type de tâche, tel qu’une actualisation d’extrait, un abonnement ou un flux.
- **Programmation** : la fréquence d’exécution de la tâche, y compris l’heure et le fuseau horaire.
- **Priorité** : la priorité de la tâche. Plus le nombre est faible, plus la priorité est élevée.
- **Créateur de la tâche** : l’utilisateur qui a créé la tâche.

La section **Historique d’exécution des travaux** répertorie chaque travail généré par la tâche au cours des 30 derniers jours, le travail le plus récent s’affichant en premier. Faites défiler vers le bas pour charger les travaux plus anciens. Pour chaque travail, vous pouvez voir :

- **ID du travail** : le numéro d’identification du travail. Utilisez-le pour trouver le travail dans les vues administratives.
- **LUID du travail** : l’identificateur unique du travail. Utilisez-le pour faire référence au travail dans l’API REST.
- **État** : le statut du travail, par exemple Terminé, Échec ou Annulé.
- **Détails** : les messages relatifs au travail. Par exemple, un travail d’abonnement indique le nombre de vues envoyées avec succès. D’autres messages incluent une raison d’échec, un message de retard ou la raison pour laquelle le travail a été annulé.
- **Programmé à** : la date et l’heure auxquelles l’exécution de la tâche était programmée.
- **Démarré à** : la date et l’heure auxquelles le travail a commencé à s’exécuter.
- **Terminé à** : la date et l’heure de la fin du travail.
- **Durée de file d’attente** : la durée pendant laquelle le travail est resté dans la file d’attente avant de démarrer.
- **Durée d’exécution** : le temps nécessaire à l’exécution du travail.

### Types de tâches

On distingue plusieurs types de tâches :

- Extraits : inclut la création d’extraits, les actualisations d’extraits incrémentielles et les actualisations d’extraits complètes. Les extraits peuvent s’exécuter selon une programmation ou manuellement à l’aide de l’option **Exécuter maintenant**. Pour plus d’informations sur les actualisations d’extraits, consultez [Démarrage rapide : Actualiser des extraits sur une programmation](https://help.tableau.com/current/server-linux/fr-fr/qs_refresh_extracts.htm).
- Abonnements : comprend les abonnements aux classeurs et aux vues. Les abonnements peuvent s’exécuter selon une programmation ou lorsque les données sont actualisées. Pour plus d’informations, consultez [Configurer un site pour les abonnements](https://help.tableau.com/current/server-linux/fr-fr/subscribe.htm).
- Flux : inclut les exécutions de flux programmées et manuelles. Consultez [Capacité d’exécution des travaux](https://help.tableau.com/current/online/fr-fr/to_site_capacity.htm) pour plus d’informations sur la durée d’exécution maximale des flux et [Capacité de travaux simultanés](https://help.tableau.com/current/online/fr-fr/to_site_capacity.htm) pour connaître les limites de capacité lors de l’exécution de travaux de flux simultanés. La planification d’un nombre de flux supérieur au nombre de blocs de ressources dont vous disposez peut entraîner une erreur. Consultez l’article de la Base de connaissances [Travail de flux en attente](https://kb.tableau.com/articles/Issue/flow-job-ending-with-cannot-run-because-your-site-has-reached-its-concurrency-limit-for-extract-refreshes?lang=fr-fr) pour plus d’informations.
- Cryptage : comprend les éléments suivants :
    
    - Chiffrement et déchiffrement des extraits
    - Cryptage et décryptage des flux
    - Création d’une nouvelle clé pour les extraits et les flux
- Système : comprend tous les travaux système que le Backgrounder gère en arrière-plan pour prendre en charge Tableau Server.

### Filtres

Vous pouvez filtrer de manière à ne voir que certains travaux. Les filtres disponibles sont par type d’état de la tâche, type de tâche et plage temporelle. Pour le filtre Plage temporelle, vous pouvez choisir entre moins une heure et 24 heures, par incréments de quatre heures. L’option de filtrage dans les travaux système est disponible si vous êtes administrateur de serveur.

## Annulation de travaux

Les travaux d’actualisations d’extraits, d’abonnements et d’exécution de flux peuvent être annulés. Vous ne pouvez annuler qu’un seul travail à la fois et la sélection de plusieurs travaux à la fois pour annulation n’est pas prise en charge.

Lorsque vous annulez un travail, un e-mail indiquant l’heure à laquelle le travail a été annulé, le contenu affecté et l’heure à laquelle le travail a été exécuté avant d’être annulé est envoyé aux destinataires que vous sélectionnez dans la boîte de dialogue **Annuler la tâche**. De plus, vous pouvez ajouter vos notes personnalisées à inclure dans l’e-mail.

Si vous ne sélectionnez aucun destinataire, le travail sera annulé, mais aucun e-mail ne sera envoyé.

Pour annuler un travail, sélectionnez les points de suspension à côté de l’ID du travail, puis utilisez la boîte de dialogue pour annuler le travail :

![Bouton Annuler.](/tableau/current/fr-fr/server-linux/fr-fr/Img/backgrounder_job_cancel.png)

![Boîte de dialogue Annuler le travail avec mise en surbrillance de la case à cocher permettant d’envoyer un e-mail aux administrateurs du site au sujet des travaux annulés.](/tableau/current/fr-fr/server-linux/fr-fr/Img/backgrounder_job_cancel_dialog.png)

## État

Il y a sept types de statut de travail possibles. Vous pouvez survoler chaque statut pour afficher des informations plus pertinentes.

- **Terminé :** ce travail s’affiche comme **Terminé avec succès** et vous pouvez voir l’heure à laquelle le travail est terminé dans l’infobulle qui s’affiche lorsque vous survolez l’état.
    
    ![Une coche verte apparaît à côté du mot « Terminé ».](/tableau/current/fr-fr/server-linux/fr-fr/Img/backgrounder_job_completed.png)
    
    ![Un message indique qu’un travail a été terminé avec succès le 13 juin 2019 à 10h23.](/tableau/current/fr-fr/server-linux/fr-fr/Img/backgrounder_job_completed_tootip.png)
- **En cours :** ce travail s’affiche comme **En cours**. La durée d’exécution du travail est affichée dans l’infobulle lorsque vous survolez l’état.
    
    ![Icône en cours.](/tableau/current/fr-fr/server-linux/fr-fr/Img/backgrounder_job_inprogress.png)
    
    ![Une infobulle indiquant la durée d’exécution du travail en cours.](/tableau/current/fr-fr/server-linux/fr-fr/Img/backgrounder_job_inprogress_tooltip.png)
- **En cours :** ce travail est **en cours**, mais il est en **retard**. Tableau garde la trace des durées d’exécution moyennes pour le même travail, et si le temps d’exécution actuel est plus long que la durée d’exécution moyenne, alors il est considéré comme étant en retard. Les durées d’exécution supérieures à la moyenne sont indiquées dans l’infobulle qui s’affiche lorsque vous survolez l’état du travail.
    
    ![Icône En cours indiquant une durée d’exécution de travail plus longue que les exécutions précédentes.](/tableau/current/fr-fr/server-linux/fr-fr/Img/backgrounder_job_late.png)
    
    ![Une infobulle signalant une durée d'exécution du travail en cours qui dépasse les durées d'exécution précédentes.](/tableau/current/fr-fr/server-linux/fr-fr/Img/backgrounder_job_late_tooltip.png)
- **En attente :** ce travail est actuellement **en attente**, attendant son exécution lorsque le Backgrounder aura de la capacité disponible. L’infobulle qui s’affiche lorsque vous survolez l’état indique la durée pendant laquelle le travail a été dans la file d’attente.
    
    ![Icône de travail en file d'attente.](/tableau/current/fr-fr/server-linux/fr-fr/Img/backgrounder_job_queued.png)
    
    ![Une infobulle indiquant la durée en file d'attente.](/tableau/current/fr-fr/server-linux/fr-fr/Img/backgrounder_job_queued_tooltip.png)
- **En attente :** le flux ne peut pas être exécuté car le nombre de blocs de ressources est inférieur au nombre de flux que vous avez planifié et le site a atteint sa limite de simultanéité.
    
    ![Icône de travail en file d'attente.](/tableau/current/fr-fr/server-linux/fr-fr/Img/backgrounder_job_queued.png)
    
    ![Une notification indiquant qu’un travail en file d’attente ne peut pas s’exécuter car le site a atteint sa limite de nombre d’actualisations d’extrait simultanées.](/tableau/current/fr-fr/server-linux/fr-fr/Img/backgrounder_job_pending_flow.png)
- **En attente :** ce travail est actuellement **en attente**, mais il est **en retard**. Tableau effectue le suivi des durées d’attente moyennes pour le même travail, et si le temps d’exécution actuel est plus long que la durée d’attente moyenne, alors il est considéré comme étant en retard. La durée pendant laquelle le travail a été mis en file d’attente est indiquée dans l’infobulle qui s’affiche lorsque vous survolez l’état.
    
    ![Icône de travail en file d’attente indiquant une durée d’attente plus longue que pour les exécutions précédentes.](/tableau/current/fr-fr/server-linux/fr-fr/Img/backgrounder_job_queued_late.png)
    
    ![Une infobulle signalant une durée d’attente en cours supérieure aux précédentes durées d’attente.](/tableau/current/fr-fr/server-linux/fr-fr/Img/backgrounder_job_queued_late_toolip.png)
- **Annulé :** ce travail a été **annulé** par un administrateur de serveur ou de site. L’heure d’annulation du travail et la durée de son exécution avant l’annulation sont indiquées dans l’infobulle qui s’affiche lorsque vous survolez l’état.
    
    ![Un point d'exclamation jaune et le mot « Annulé ».](/tableau/current/fr-fr/server-linux/fr-fr/Img/backgrounder_job_canceled.png)
    
    ![Un message indique qu'un travail a été annulé le 11 juin 2019 à 21h55 après s’être exécuté pendant 29,5 minutes.](/tableau/current/fr-fr/server-linux/fr-fr/Img/backgrounder_job_canceled_tooltip.png)
- **Échec :** ce travail s’affiche comme **ayant échoué**. L’heure à laquelle le travail a échoué, la durée d’exécution avant l’échec et la raison de l’échec du travail sont indiquées dans l’infobulle qui s’affiche lorsque vous survolez l’état.
    
    ![Un point d’exclamation rouge à côté du mot « Échec ».](/tableau/current/fr-fr/server-linux/fr-fr/Img/backgrounder_job_failed.png)
    
    ![Un message indique qu’un travail échoué le 11 juin 2019 à 4h23 après s’être exécuté pendant 51,6 minutes en raison d’informations d’identification non valides.](/tableau/current/fr-fr/server-linux/fr-fr/Img/backgrounder_job_failed_tooltip.png)
- **Suspendu :** ce travail s’affiche comme **Échec** avec une icône de pause. Si le travail échoue 5 fois de suite, le travail est suspendu. Les tâches suspendues sont toujours disponibles, mais le Backgrounder ne créera pas de travaux pour ces tâches jusqu’à ce que l’utilisateur les reprenne.
    
    ![Icône de travail suspendu.](/tableau/current/fr-fr/server-linux/fr-fr/Img/backgrounder_job_suspended.png)
    
    ![Une infobulle expliquant que les travaux ne peuvent pas être exécutés pour les tâches suspendues.](/tableau/current/fr-fr/server-linux/fr-fr/Img/backgrounder_job_suspended_details.png)