---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 60d0f31333548f4317f237f16fe03d6f5c79c9646d7fd60a406bdf9059562629
title: Gestion des travaux d’arrière-plan dans Tableau Cloud
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/server_backgrounder_job_management.md
canonical_url: https://help.tableau.com/current/online/fr-fr/server_backgrounder_job_management.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1a477e89b9f6040afc17270a1f73397dd2354d441cd781605f9c5563c4a3fc7e
description: Manage background jobs, tasks, and statuses in Tableau Cloud.
products:
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Gestion des travaux d’arrière-plan dans Tableau Cloud

Dans Tableau Cloud, les utilisateurs peuvent programmer l’exécution périodique d’actualisations d’extraits, d’abonnements ou de flux. Ces éléments programmés sont appelés **Tâches**. Le processus Backgrounder lance des instances uniques de ces tâches pour les exécuter à l’heure prévue. Les instances uniques des tâches qui sont initiées en conséquence sont appelées **Travaux**. Des travaux sont également créés en vue d’exécutions lancées manuellement, en sélectionnant **Exécuter maintenant** dans l’interface Web, par programmation via l’API REST ou via des commandes tabcmd.

Par exemple, une tâche d’actualisation d’extrait est créée pour être exécutée quotidiennement à 9 heures. Il s’agit d’une tâche d’actualisation d’extrait, et chaque jour à 9 h, un travail sera créé pour que le Backgrounder s’exécute.

L’exécution de tous ces travaux peut signifier que le Backgrounder utilise beaucoup de ressources à divers moments de la journée. Grâce à la fonction de gestion des travaux, les administrateurs de sites peuvent obtenir plus de détails sur ces travaux qui se déroulent sur leur site, et prendre des mesures pour mieux gérer l’utilisation des ressources.

Les paramètres **Exécuter maintenant** de la page de paramètres **Général** vous permettent également de gérer vos ressources en autorisant ou en bloquant l’exécution manuelle des travaux par les utilisateurs. Par défaut, cette option est sélectionnée pour permettre aux utilisateurs d’exécuter des travaux manuellement. Désactivez la case à cocher pour empêcher les utilisateurs d’exécuter des travaux manuellement.

La page Travaux qui contient les informations sur les travaux est accessible en naviguant dans le menu **Tâches existantes** du menu de navigation de gauche.

**Remarque :** les informations sur les travaux ne peuvent être consultées que par les administrateurs de et de site.

## Présentation

Cette rubrique décrit comment afficher et comprendre les informations affichées dans la page Travaux.

Votre site Tableau Cloud vous permet de répondre à tous les besoins analytiques de vos utilisateurs. La capacité d’un site inclut la capacité de stockage et les tâches qui doivent être effectuées sur le site pour les extraits, les métriques, les abonnements et les flux. (L’ancienne fonctionnalité Métriques a été supprimée de Tableau Cloud en février 2024 et de Tableau Server version 2024.2. Pour plus d’informations, consultez [Créer et dépanner des métriques (supprimé)](https://help.tableau.com/current/online/fr-fr/metrics_create.htm).) La page Travaux vous permet de surveiller les tâches exécutées pour votre site Tableau Cloud. Pour plus d’informations sur la capacité du site, consultez [Capacité Tableau Cloud](https://help.tableau.com/current/online/fr-fr/to_site_capacity.htm).

En haut de la page se trouvent des statistiques générales sur le nombre de travaux **échoués**, **terminés** et **annulés** au cours des 24 dernières heures. L’application de filtres ne modifie pas ces valeurs.

![Table de la page Travaux affichant les ID de travail, les statuts, les types de tâches et les durées d’exécution.](/tableau/current/fr-fr/online/fr-fr/Img/jobs_page.png)

Pour chaque travail généré, plusieurs informations sont disponibles : ID de travail, statut de ce travail, priorité, type de tâche à partir de laquelle le travail a été généré, contenu associé au travail, ainsi que la durée d’exécution actuelle – si le travail est en cours, le temps d’attente actuel, et s’il est dans une file d’attente, la durée moyenne d’exécution et le temps d’attente moyen.

Sélectionnez un nom dans la colonne **Contenu** pour accéder à la page de ce contenu. Si le contenu a été supprimé, la colonne **Contenu** n’affiche ni nom ni lien.

**Remarque :** la priorité des tâches et des planifications ne peut pas être ajustée dans Tableau Cloud.

Tableau enregistre les durées d’exécution et les temps d’attente historiques pour calculer la durée moyenne d’exécution et le temps d’attente moyen. La durée moyenne d’exécution et le temps d’attente moyen sont calculés sous forme de moyennes pondérées à l’aide de la formule suivante : ((durée d’exécution actuelle ou temps d’attente moyen x 4) + durée d’exécution ou temps d’attente le plus récent)/ 5.

Pour plus d’informations sur un travail et sa tâche, sélectionnez l’ID de travail pour ouvrir la page Détails de la tâche. Vous pouvez également utiliser l’ID de travail pour rechercher le travail dans les vues administratives.

### Détails de la tâche

Depuis octobre 2026, la page **Détails de la tâche** affiche des informations sur la tâche d’un travail et son historique d’exécution au cours des 30 derniers jours. Utilisez-les pour vérifier qu’une tâche s’exécute comme prévu. En cas de problème, vous pouvez déterminer pourquoi une tâche a échoué et qui possède le contenu, ou repérer des tendances telles que des échecs répétés ou des temps d’attente plus longs dans la file d’attente.

Vous pouvez ouvrir la page **Détails de la tâche** depuis la page Travaux de deux manières :

- Sélectionnez un ID de travail.
- Sélectionnez les points de suspension à côté de l’ID du travail, puis sélectionnez **Afficher les détails**.

**Remarque :** si le contenu associé à un travail a été supprimé, sélectionner l’ID de travail ouvre une boîte de dialogue au lieu de la page Détails de la tâche.

![Une page Détails de la tâche affichant les paramètres de la tâche et une table de l’historique d’exécution des travaux.](/tableau/current/fr-fr/online/fr-fr/Img/task_details.png)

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
- **Bridge** : pour les travaux d’actualisation Bridge, le pool Bridge et le client sur lesquels le travail s’est exécuté.
- **Programmé à** : la date et l’heure auxquelles l’exécution de la tâche était programmée.
- **Démarré à** : la date et l’heure auxquelles le travail a commencé à s’exécuter.
- **Terminé à** : la date et l’heure de la fin du travail.
- **Durée de file d’attente** : la durée pendant laquelle le travail est resté dans la file d’attente avant de démarrer.
- **Durée d’exécution** : le temps nécessaire à l’exécution du travail.

### Types de tâches

On distingue plusieurs types de tâches :

- Extraits : inclut la création d’extraits, les actualisations d’extraits incrémentielles et les actualisations d’extraits complètes. Les extraits peuvent s’exécuter selon une programmation ou manuellement à l’aide de l’option **Exécuter maintenant**.
    
    - Actualisation Bridge : inclut les actualisations d’extraits complètes et incrémentielles qui utilisent les programmations Cloud. Pour plus d’informations, consultez [À propos des travaux d’actualisation Bridge](#bridge).
- Abonnements : comprend les abonnements aux classeurs et aux vues. Les abonnements peuvent s’exécuter selon une programmation ou lorsque les données sont actualisées. Pour plus d’informations, consultez [Créer un abonnement à une vue ou à un classeur](https://help.tableau.com/current/online/fr-fr/subscribe_user.htm).
- Flux : inclut les exécutions de flux programmées et manuelles. Consultez [Capacité d’exécution des travaux](https://help.tableau.com/current/online/fr-fr/to_site_capacity.htm) pour plus d’informations sur la durée d’exécution maximale des flux et [Capacité de travaux simultanés](https://help.tableau.com/current/online/fr-fr/to_site_capacity.htm) pour connaître les limites de capacité lors de l’exécution de travaux de flux simultanés. La planification d’un nombre de flux supérieur au nombre de blocs de ressources dont vous disposez peut entraîner une erreur. Consultez l’article de la Base de connaissances [Travail de flux en attente](https://kb.tableau.com/articles/Issue/flow-job-ending-with-cannot-run-because-your-site-has-reached-its-concurrency-limit-for-extract-refreshes?lang=fr-fr) pour plus d’informations.
- Cryptage : comprend les éléments suivants :
    
    - Chiffrement et déchiffrement des extraits
    - Cryptage et décryptage des flux
    - Création d’une nouvelle clé pour les extraits et les flux

### Filtres

Vous pouvez filtrer de manière à ne voir que certains travaux. Les filtres disponibles sont par type d’état de la tâche, type de tâche et plage temporelle. Pour le filtre Plage temporelle, vous pouvez choisir entre moins une heure et 24 heures, par incréments de quatre heures.

## Annulation de travaux

Les travaux d’actualisations d’extraits, d’abonnements et d’exécution de flux peuvent être annulés. Vous ne pouvez annuler qu’un seul travail à la fois et la sélection de plusieurs travaux à la fois pour annulation n’est pas prise en charge.

Lorsque vous annulez un travail, un e-mail indiquant l’heure à laquelle le travail a été annulé, le contenu affecté et l’heure à laquelle le travail a été exécuté avant d’être annulé est envoyé aux destinataires que vous sélectionnez dans la boîte de dialogue **Annuler la tâche**. De plus, vous pouvez ajouter vos notes personnalisées à inclure dans l’e-mail.

Si vous ne sélectionnez aucun destinataire, le travail sera annulé, mais aucun e-mail ne sera envoyé.

Pour annuler un travail, sélectionnez les points de suspension à côté de l’ID du travail, puis utilisez la boîte de dialogue pour annuler le travail :

![Bouton Annuler.](/tableau/current/fr-fr/online/fr-fr/Img/backgrounder_job_cancel.png)

## État

Il y a sept types de statut de travail possibles. Vous pouvez survoler chaque statut pour afficher des informations plus pertinentes.

- **Terminé :** ce travail s’affiche comme **Terminé avec succès** et vous pouvez voir l’heure à laquelle le travail est terminé dans l’infobulle qui s’affiche lorsque vous survolez l’état.
    
    ![Une coche verte apparaît à côté du mot « Terminé ».](/tableau/current/fr-fr/online/fr-fr/Img/backgrounder_job_completed.png)
    
    ![Un message indique qu’un travail a été terminé avec succès le 13 juin 2019 à 10h23.](/tableau/current/fr-fr/online/fr-fr/Img/backgrounder_job_completed_tootip.png)
- **En cours :** ce travail s’affiche comme **En cours**. La durée d’exécution du travail est affichée dans l’infobulle lorsque vous survolez l’état.
    
    ![Icône en cours.](/tableau/current/fr-fr/online/fr-fr/Img/backgrounder_job_inprogress.png)
    
    ![Une infobulle indiquant la durée d’exécution du travail en cours.](/tableau/current/fr-fr/online/fr-fr/Img/backgrounder_job_inprogress_tooltip.png)
- **En cours :** ce travail est **en cours**, mais il est en **retard**. Tableau garde la trace des durées d’exécution moyennes pour le même travail, et si le temps d’exécution actuel est plus long que la durée d’exécution moyenne, alors il est considéré comme étant en retard. Les durées d’exécution supérieures à la moyenne sont indiquées dans l’infobulle qui s’affiche lorsque vous survolez l’état du travail.
    
    ![Icône En cours indiquant une durée d’exécution de travail plus longue que les exécutions précédentes.](/tableau/current/fr-fr/online/fr-fr/Img/backgrounder_job_late.png)
    
    ![Une infobulle signalant une durée d'exécution du travail en cours qui dépasse les durées d'exécution précédentes.](/tableau/current/fr-fr/online/fr-fr/Img/backgrounder_job_late_tooltip.png)
- **En attente :** ce travail est actuellement **en attente**, attendant son exécution lorsque le Backgrounder aura de la capacité disponible. L’infobulle qui s’affiche lorsque vous survolez l’état indique la durée pendant laquelle le travail a été dans la file d’attente.
    
    ![Icône de travail en file d'attente.](/tableau/current/fr-fr/online/fr-fr/Img/backgrounder_job_queued.png)
    
    ![Une infobulle indiquant la durée en file d'attente.](/tableau/current/fr-fr/online/fr-fr/Img/backgrounder_job_queued_tooltip.png)
- **En attente :** le flux ne peut pas être exécuté car le nombre de blocs de ressources est inférieur au nombre de flux que vous avez planifié et le site a atteint sa limite de simultanéité.
    
    ![Icône de travail en file d'attente.](/tableau/current/fr-fr/online/fr-fr/Img/backgrounder_job_queued.png)
    
    ![Une notification indiquant qu’un travail en file d’attente ne peut pas s’exécuter car le site a atteint sa limite de nombre d’actualisations d’extrait simultanées.](/tableau/current/fr-fr/online/fr-fr/Img/backgrounder_job_pending_flow.png)
- **En attente :** ce travail est actuellement **en attente**, mais il est **en retard**. Tableau effectue le suivi des durées d’attente moyennes pour le même travail, et si le temps d’exécution actuel est plus long que la durée d’attente moyenne, alors il est considéré comme étant en retard. La durée pendant laquelle le travail a été mis en file d’attente est indiquée dans l’infobulle qui s’affiche lorsque vous survolez l’état.
    
    ![Icône de travail en file d’attente indiquant une durée d’attente plus longue que pour les exécutions précédentes.](/tableau/current/fr-fr/online/fr-fr/Img/backgrounder_job_queued_late.png)
    
    ![Une infobulle signalant une durée d’attente en cours supérieure aux précédentes durées d’attente.](/tableau/current/fr-fr/online/fr-fr/Img/backgrounder_job_queued_late_toolip.png)
- **Annulé :** ce travail a été **annulé** par un administrateur de site. L’heure d’annulation du travail et la durée de son exécution avant l’annulation sont indiquées dans l’infobulle qui s’affiche lorsque vous survolez l’état.
    
    ![Un point d'exclamation jaune et le mot « Annulé ».](/tableau/current/fr-fr/online/fr-fr/Img/backgrounder_job_canceled.png)
    
    ![Un message indique qu'un travail a été annulé le 11 juin 2019 à 21h55 après s’être exécuté pendant 29,5 minutes.](/tableau/current/fr-fr/online/fr-fr/Img/backgrounder_job_canceled_tooltip.png)
- **Échec :** ce travail s’affiche comme **ayant échoué**. L’heure à laquelle le travail a échoué, la durée d’exécution avant l’échec et la raison de l’échec du travail sont indiquées dans l’infobulle qui s’affiche lorsque vous survolez l’état.
    
    ![Un point d’exclamation rouge à côté du mot « Échec ».](/tableau/current/fr-fr/online/fr-fr/Img/backgrounder_job_failed.png)
    
    ![Un message indique qu’un travail échoué le 11 juin 2019 à 4h23 après s’être exécuté pendant 51,6 minutes en raison d’informations d’identification non valides.](/tableau/current/fr-fr/online/fr-fr/Img/backgrounder_job_failed_tooltip.png)
- **Suspendu :** ce travail s’affiche comme **Échec** avec une icône de pause. Si le travail échoue 5 fois de suite, le travail est suspendu. Les tâches suspendues sont toujours disponibles, mais le Backgrounder ne créera pas de travaux pour ces tâches jusqu’à ce que l’utilisateur les reprenne.
    
    ![Icône de travail suspendu.](/tableau/current/fr-fr/online/fr-fr/Img/backgrounder_job_suspended.png)
    
    ![Une infobulle expliquant que les travaux ne peuvent pas être exécutés pour les tâches suspendues.](/tableau/current/fr-fr/online/fr-fr/Img/backgrounder_job_suspended_details.png)

### À propos des travaux d’actualisation Bridge

Bien qu’ils puissent générer les mêmes états que les autres types de travaux, les travaux d’actualisation Bridge présentent les différences suivante :

- **Annulation des travaux :** les travaux d’actualisation Bridge ne peuvent pas être annulés depuis la page Travaux. Assurez-vous plutôt que les clients Bridge sont configurés avec la limite de délai d’expiration appropriée afin d’éviter toute utilisation abusive des actualisations. Pour plus d’informations, consultez [Modifier les paramètres du client Bridge](https://help.tableau.com/current/online/fr-fr/to_sync_change_computer_site.htm#timeout).
- **Statut du travail « Envoyé à Bridge »** : le travail d’actualisation a été envoyé avec succès à un client Bridge du pool.
- **Statut du travail « Terminé »** : l’actualisation s’est terminée avec succès.
- **Statut du travail « Échec »** : si une actualisation échoue pour une raison quelconque, le statut affiche « Échec ». Le publicateur (propriétaire de la source de données) est averti à la fois par une alerte de compte et une alerte d’échec par e-mail. Ces alertes fournissent aux publicateurs les étapes de dépannage permettant de résoudre le problème.
- **Travaux d’abonnement et d’actualisation Bridge** : les travaux d’abonnement ne peuvent pas être lancés par des travaux d’actualisation Bridge terminés. En effet, un travail d’actualisation Bridge terminé indique uniquement si le travail d’actualisation a été envoyé avec succès à un client Bridge dans le pool, et non si le travail d’actualisation s’est terminé avec succès.

**Remarques :**

- Les travaux d’actualisation provenant des (anciennes) programmations Bridge ne sont pas capturés dans la page Travaux. Pour surveiller les travaux d’actualisation des (anciennes) programmations Bridge, vous pouvez vous référer à la vue administrative Extraits Bridge. Pour plus d’informations, consultez [Extraits Bridge](https://help.tableau.com/current/online/fr-fr/adminview_bridge_extract.htm).
- Pour corriger les erreurs Bridge que vous voyez dans la page Travaux, consultez [Résolution des problèmes de mise en pool](https://help.tableau.com/current/online/fr-fr/to_enable_bridge_live_connections.htm#errors).

### Solutions de surveillance pour Data Connect et Tableau Bridge

Plusieurs solutions de surveillance sont disponibles dans Tableau Cloud pour vous aider à gérer différents scénarios de surveillance pour Data Connect et Tableau Bridge. Toutes ces solutions sont disponibles par défaut pour les administrateurs. La Console Administrateur peut être mise à disposition d’autres personnes si vous le souhaitez.

- Page Travaux : surveillez l’état des travaux de création d’extraits en temps réel pour les tâches effectuées au cours des dernières 24 heures, comme décrit précédemment dans cette rubrique.
- Vues administratives : surveillez l’état et les performances des travaux de création d’extraits en temps réel. Inclut l’historique récent des travaux pour une analyse à plus long terme. Consultez [Rechercher des vues administratives](https://help.tableau.com/current/online/fr-fr/adminview.htm).
- Console Administrateur : surveillez l’état et les performances des travaux à l’aide des sources de données Tableau Cloud publiées dans votre environnement. Ces données sont mises à jour quotidiennement et présentent des données historiques pour une analyse à plus long terme. Elles peuvent être partagées avec des utilisateurs non administrateurs si vous le souhaitez. Voir [Utiliser la Console Administrateur pour créer des vues personnalisées](https://help.tableau.com/current/online/fr-fr/adminview_insights.htm).

Pour plus d’informations sur l’utilisation de ces outils et d’autres meilleures pratiques pour le déploiement de Data Connect et Bridge, téléchargez le livre blanc, [Accéder aux données de votre réseau privé avec Tableau Cloud - Meilleures pratiques pour Data Connect et Tableau Bridge](https://www.tableau.com/fr-fr/learn/whitepapers/tableau-bridge-data-connect-best-practices-guide).