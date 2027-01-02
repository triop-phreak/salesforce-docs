---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0cd41b812fe0ef6e2f9781f16bfe802b8ac7760ea2116ce2d4c29ebd34b85c86
title: Gérer les tâches du gestionnaire de processus en arrière-plan dans Tableau Cloud
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/server_backgrounder_job_management.md
canonical_url: https://help.tableau.com/current/online/fr-ca/server_backgrounder_job_management.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6f39bde941f26a16203077428bf54ade742bb36af35b2405bdcc8228b296f55d
description: Manage background jobs, tasks, and statuses in Tableau Cloud.
products:
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Gérer les tâches du gestionnaire de processus en arrière-plan dans Tableau Cloud

Dans Tableau Cloud, les utilisateurs peuvent programmer l’exécution périodique d’actualisations d’extraits, d’abonnements ou de flux. Ces éléments programmés sont appelés **Tâches**. Le processus du gestionnaire de processus en arrière-plan lance des instances uniques de ces tâches pour les exécuter à l’heure prévue. Les instances uniques des tâches qui sont initiées en conséquence sont appelées **Travaux**. Une exécution déclenchée manuellement crée également une tâche, que ce soit avec **Exécuter maintenant** dans l’interface Web ou par programmation, avec l’API REST ou des commandes tabcmd.

Par exemple, une tâche d’actualisation d’extrait est créée pour être exécutée quotidiennement à 9 heures. Il s’agit d’une tâche d’actualisation d’extrait, et chaque jour à 9 h, un travail sera créé pour que le gestionnaire de processus en arrière-plan s’exécute.

L’exécution de tous ces travaux peut signifier que le gestionnaire de processus en arrière-plan utilise beaucoup de ressources à divers moments de la journée. Grâce à la fonction de gestion des travaux, les administrateurs de sites peuvent obtenir plus de détails sur ces travaux qui se déroulent sur leur site, et prendre des mesures pour mieux gérer l’utilisation des ressources.

Les paramètres **Exécuter maintenant** de la page de paramètres **Général** vous permettent également de gérer vos ressources en autorisant ou en bloquant l’exécution manuelle des travaux par les utilisateurs. Par défaut, cette option est sélectionnée pour permettre aux utilisateurs d’exécuter des travaux manuellement. Désactivez la case à cocher pour empêcher les utilisateurs d’exécuter des travaux manuellement.

La page Travaux qui contient l’information sur les travaux est accessible en naviguant dans le menu **Tâches existantes** du menu de navigation de gauche.

**Remarque :** L’information sur les travaux ne peut être consultée que par les administrateurs de site .

## Présentation

Cette rubrique décrit comment afficher et comprendre l’information affichée dans la page Travaux.

Votre site Tableau Cloud vous permet de répondre à tous les besoins analytiques de vos utilisateurs. La capacité d’un site inclut la capacité de stockage et les tâches qui doivent être effectuées sur le site pour les extraits, les métriques, les abonnements et les flux. (L’ancienne fonctionnalité Métriques a été retirée de Tableau Cloud en février 2024 et de Tableau Server version 2024.2. Pour plus d’informations, consultez [Créer et résoudre les problèmes liés aux métriques (retiré)](https://help.tableau.com/current/online/fr-ca/metrics_create.htm)().) La page Tâches vous permet de surveiller les tâches exécutées pour votre site Tableau Cloud. Pour plus d’information sur la capacité du site, consultez [Capacité de Tableau Cloud](https://help.tableau.com/current/online/fr-ca/to_site_capacity.htm).

En haut de la page se trouvent des statistiques de haut niveau sur le nombre de travaux **échoués**, **terminés** et **annulés** au cours des 24 dernières heures. L’application de filtres ne modifie pas ces valeurs.

![Tableau de la page Tâche affichant les ID de tâche, les états, les types de tâche et les durées d’exécution.](/tableau/current/fr-ca/online/fr-ca/Img/jobs_page.png)

Chaque tâche générée s’accompagne d’une ID de tâche, de son statut, de sa priorité, du type de tâche dont elle provient, du contenu qui lui est associé, de sa durée d’exécution actuelle si elle est en cours, de son temps d’attente actuel si elle est en file, ainsi que des moyennes de durée d’exécution et de temps d’attente.

Sélectionnez un nom dans la colonne **Contenu** pour accéder à la page de ce contenu. Si le contenu a été supprimé, la colonne **Contenu** n’affiche ni nom ni lien.

**Remarque :** Il est impossible d’ajuster la priorité des tâches et des programmations dans Tableau Cloud.

Tableau enregistre les temps d’exécution et les temps d’attente historiques pour calculer la durée d’exécution moyenne et le temps d’attente moyen. Les temps d’exécution moyens et les temps d’attente moyens sont calculés sous forme de moyennes pondérées à l’aide de la formule suivante : ((temps d’exécution actuel ou temps d’attente moyen x 4) + temps d’exécution ou temps d’attente le plus récent)/ 5.

Pour plus d’informations sur un travail et sa tâche, sélectionnez l’ID du travail pour ouvrir la page Détails de la tâche. L’ID du travail permet également de repérer le travail dans les vues administratives.

### Détails de la tâche

Depuis octobre 2026, la page **Détails de la tâche** affiche des informations sur la tâche d’un travail et son historique d’exécution au cours des 30 derniers jours. Utilisez-la pour vérifier qu’une tâche s’exécute normalement. En cas de problème, vous découvrez pourquoi une tâche a échoué, qui est propriétaire du contenu, ou vous repérez des tendances comme des échecs à répétition ou des temps d’attente plus longs.

Vous pouvez ouvrir la page **Détails de la tâche** à partir de la page Tâches de deux manières :

- Sélectionnez un ID de tâche.
- Sélectionnez les points de suspension à côté de l’ID de tâche, puis **Afficher les détails**.

**Remarque :** Si le contenu associé à une tâche a été supprimé, un clic sur l’ID de tâche ouvre une boîte de dialogue au lieu de la page Détails de la tâche.

![Page Détails de la tâche affichant les paramètres de la tâche et un tableau de l’historique d’exécution des tâches.](/tableau/current/fr-ca/online/fr-ca/Img/task_details.png)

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
- **Bridge** : pour les tâches d’actualisation Bridge, le pool et le client Bridge sur lesquels la tâche s’est exécutée.
- **Date de programmation** : la date et l’heure programmées pour l’exécution de la tâche.
- **Date de démarrage** : la date et l’heure de début d’exécution de la tâche.
- **Date de fin** : la date et l’heure de fin de la tâche.
- **Temps en file d’attente** : la durée en file d’attente de la tâche avant son démarrage.
- **Durée d’exécution** : la durée d’exécution de la tâche.

### Types de tâches

On distingue plusieurs types de tâches :

- Extraits : inclut la création d’extraits, les actualisations d’extraits incrémentielles et les actualisations d’extraits complètes. Les extraits peuvent s’exécuter selon une programmation ou manuellement avec **Exécuter maintenant**.
    
    - Actualisation Bridge : comprend des actualisations d’extraits complètes et incrémentielles qui utilisent des programmations Cloud. Pour plus d’information, consultez [À propos des travaux d’actualisation Bridge](#bridge).
- Abonnements : Comprend les abonnements aux classeurs et aux vues. Les abonnements peuvent s’exécuter selon une programmation ou lorsque les données sont actualisées. Pour plus d’information, consultez [Créer un abonnement à une vue ou à un classeur](https://help.tableau.com/current/online/fr-ca/subscribe_user.htm).
- Flux : inclut les exécutions de flux planifiées et manuelles. Consultez [Capacité d’exécution des tâches](https://help.tableau.com/current/online/fr-ca/to_site_capacity.htm) pour plus d’informations sur la durée d’exécution maximale des flux et [Capacité de tâches simultanées](https://help.tableau.com/current/online/fr-ca/to_site_capacity.htm) pour connaître les limites de capacité lors de l’exécution de tâches de flux simultanées. La planification d’un nombre de flux supérieur au nombre de blocs de ressources dont vous disposez peut entraîner une erreur. Voir l’article de la base de connaissances [Tâche de flux en attente](https://kb.tableau.com/articles/Issue/flow-job-ending-with-cannot-run-because-your-site-has-reached-its-concurrency-limit-for-extract-refreshes?lang=fr-ca) pour en savoir plus.
- Chiffrement : comprend les éléments suivants :
    
    - Chiffrement et déchiffrement des extraits
    - Chiffrement et déchiffrement des flux
    - Création d’une nouvelle clé pour les extraits et les flux

### Filtres

Vous pouvez filtrer de manière à ne voir que certains travaux. Les filtres disponibles sont par type d’état de la tâche, type de tâche et plage temporelle. Pour le filtre Plage temporelle, vous pouvez choisir entre moins une heure et 24 heures, par incréments de quatre heures.

## Annulation de travaux

Les travaux d’actualisations d’extraits, d’abonnements et d’exécution de flux peuvent être annulés. Vous ne pouvez annuler qu’un seul travail à la fois et la sélection de plusieurs travaux à la fois pour annulation n’est pas prise en charge.

Lorsque vous annulez un travail, un courriel indiquant l’heure à laquelle le travail a été annulé, le contenu affecté et l’heure à laquelle le travail a été exécuté avant d’être annulé est envoyé aux destinataires que vous sélectionnez dans la boîte de dialogue **Annuler la tâche**. De plus, vous pouvez ajouter vos notes personnalisées à inclure dans le courriel.

Si vous ne sélectionnez aucun destinataire, le travail sera annulé, mais aucun courriel ne sera envoyé.

Pour annuler une tâche, sélectionnez les points de suspension à côté de l’ID de la tâche, puis utilisez la boîte de dialogue pour annuler la tâche :

![Bouton Annuler.](/tableau/current/fr-ca/online/fr-ca/Img/backgrounder_job_cancel.png)

## État

Il y a sept types de statut de travail possibles. Vous pouvez survoler chaque statut pour afficher des détails plus pertinents.

- **Terminé :** Ce travail s’affiche comme **Terminé avec succès** et vous pouvez voir l’heure à laquelle le travail est terminé dans l’infobulle qui s’affiche lorsque vous survolez le statut.
    
    ![Une coche verte apparaît à côté du mot « Terminé ».](/tableau/current/fr-ca/online/fr-ca/Img/backgrounder_job_completed.png)
    
    ![Un message indique qu’une tâche a été terminée avec succès le 13 juin 2019 à 10h23.](/tableau/current/fr-ca/online/fr-ca/Img/backgrounder_job_completed_tootip.png)
- **En cours :** Ce travail s’affiche comme **En cours**. La durée d’exécution du travail est affichée dans l’infobulle lorsque vous survolez le statut.
    
    ![Icône En cours.](/tableau/current/fr-ca/online/fr-ca/Img/backgrounder_job_inprogress.png)
    
    ![Une infobulle indiquant la durée d’exécution de la tâche en cours.](/tableau/current/fr-ca/online/fr-ca/Img/backgrounder_job_inprogress_tooltip.png)
- **En cours :** Ce travail est **en cours**, mais il est en **retard**. Tableau garde la trace des durées d’exécution moyennes pour le même travail, et si le temps d’exécution actuel est plus long que la durée d’exécution moyenne, alors il est considéré comme étant en retard. Les durées d’exécution supérieures à la moyenne sont indiquées dans l’infobulle qui s’affiche lorsque vous survolez le statut du travail.
    
    ![Icône En cours indiquant une durée d’exécution de tâche plus longue que les exécutions précédentes.](/tableau/current/fr-ca/online/fr-ca/Img/backgrounder_job_late.png)
    
    ![Une infobulle indiquant que la durée d’exécution de la tâche en cours est supérieure aux durées d’exécution précédentes.](/tableau/current/fr-ca/online/fr-ca/Img/backgrounder_job_late_tooltip.png)
- **En attente :** Ce travail est actuellement **en attente**, attendant son exécution lorsque le gestionnaire de processus en arrière-plan aura de la capacité disponible. L’infobulle qui s’affiche lorsque vous survolez le statut indique la durée pendant laquelle le travail a été dans la file d’attente.
    
    ![Icône de mise en file d’attente de la tâche.](/tableau/current/fr-ca/online/fr-ca/Img/backgrounder_job_queued.png)
    
    ![Une infobulle indiquant la durée de mise en file d’attente en cours.](/tableau/current/fr-ca/online/fr-ca/Img/backgrounder_job_queued_tooltip.png)
- **En attente :** Le flux ne peut pas être exécuté, car le nombre de blocs de ressources est inférieur au nombre de flux que vous avez planifié et le site a atteint sa limite de simultanéité.
    
    ![Icône de mise en file d’attente de la tâche.](/tableau/current/fr-ca/online/fr-ca/Img/backgrounder_job_queued.png)
    
    ![Une notification indiquant qu’une tâche en file d’attente ne peut pas s’exécuter, car le site a atteint le nombre maximal d’actualisations d’extraits simultanées.](/tableau/current/fr-ca/online/fr-ca/Img/backgrounder_job_pending_flow.png)
- **En attente :** Ce travail est actuellement **en attente**, mais il est **en retard**. Tableau effectue le suivi des durées d’attente moyennes pour le même travail, et si le temps d’exécution actuel est plus long que la durée d’attente moyenne, alors il est considéré comme étant en retard. La durée pendant laquelle le travail a été mis en file d’attente est indiquée dans l’infobulle qui s’affiche lorsque vous survolez le statut.
    
    ![Icône de mise en file d’attente de la tâche indiquant une durée de mise en file d’attente plus longue que les exécutions précédentes.](/tableau/current/fr-ca/online/fr-ca/Img/backgrounder_job_queued_late.png)
    
    ![Une infobulle indiquant que la durée de mise en file d’attente en cours est supérieure aux durées de mise en file d’attente précédentes.](/tableau/current/fr-ca/online/fr-ca/Img/backgrounder_job_queued_late_toolip.png)
- **Annulé :** Ce travail a été **annulé** par un administrateur de de site. L’heure d’annulation du travail et la durée de son exécution avant l’annulation sont indiquées dans l’infobulle qui s’affiche lorsque vous survolez le statut.
    
    ![Un point d'exclamation jaune et le mot « Annulé ».](/tableau/current/fr-ca/online/fr-ca/Img/backgrounder_job_canceled.png)
    
    ![Un message indique qu’une tâche a été annulée le 11 juin 2019 à 21h55 après avoir été exécutée pendant 29,5 minutes.](/tableau/current/fr-ca/online/fr-ca/Img/backgrounder_job_canceled_tooltip.png)
- **Échec :** Ce travail s’affiche comme **ayant échoué**. L’heure à laquelle le travail a échoué, la durée d’exécution avant l’échec et la raison de l’échec du travail sont indiquées dans l’infobulle qui s’affiche lorsque vous survolez le statut.
    
    ![Un point d’exclamation rouge à côté du mot « Échec ».](/tableau/current/fr-ca/online/fr-ca/Img/backgrounder_job_failed.png)
    
    ![Un message indique qu’une tâche a échoué le 11 juin 2019 à 4h23 après avoir été exécutée pendant 51,6 minutes en raison d’identifiants non valides.](/tableau/current/fr-ca/online/fr-ca/Img/backgrounder_job_failed_tooltip.png)
- **Suspendu :** Ce travail s’affiche comme **Échec** avec une icône de pause. Si le travail échoue 5 fois de suite, le travail est suspendu. Les tâches suspendues sont toujours disponibles, mais le gestionnaire de processus en arrière-plan ne créera pas de travaux pour ces tâches jusqu’à ce que l’utilisateur les reprenne.
    
    ![Icône de tâche suspendue.](/tableau/current/fr-ca/online/fr-ca/Img/backgrounder_job_suspended.png)
    
    ![Une infobulle expliquant qu’il est impossible d’exécuter des tâches suspendues.](/tableau/current/fr-ca/online/fr-ca/Img/backgrounder_job_suspended_details.png)

### À propos des travaux d’actualisation Bridge

Bien qu’ils puissent générer les mêmes états que les autres types de travaux, les travaux d’actualisation Bridge présentent les différences suivante :

- **Annulation de travaux :** Les travaux d’actualisation Bridge ne peuvent pas être annulés depuis la page Travaux. Assurez-vous plutôt que les clients Bridge sont configurés avec la limite de délai d’expiration appropriée afin d’éviter toute utilisation abusive des actualisations. Pour plus d’information, consultez [Modifier les paramètres du client Bridge](https://help.tableau.com/current/online/fr-ca/to_sync_change_computer_site.htm#timeout).
- **Statut du travail « Envoyé à Bridge »** : Le travail d’actualisation a été envoyé avec succès à un client Bridge du pool.
- **Statut du travail « Terminé »** : L’actualisation s’est terminée avec succès.
- **Statut de la tâche « Échec »** : Si une actualisation échoue pour une raison quelconque, le statut passe à « Échec ». Le publicateur (propriétaire de la source de données) est averti à la fois par une alerte de compte et une alerte d’échec par courriel. Ces alertes fournissent aux éditeurs les étapes de dépannage permettant de résoudre le problème.
- **Travaux d’abonnement et d’actualisation Bridge :** Les travaux d’abonnement ne peuvent pas être lancés par des travaux d’actualisation Bridge terminés. En effet, un travail d’actualisation Bridge terminé indique uniquement si le travail d’actualisation a été envoyé avec succès à un client Bridge dans le pool, et non si le travail d’actualisation s’est terminé avec succès.

**Remarques :**

- Les travaux d’actualisation provenant des (anciennes) programmations Bridge ne sont pas capturés dans la page Travaux. Pour surveiller les travaux d’actualisation des (anciennes) programmations Bridge, vous pouvez vous référer à la vue administrative Extraits Bridge. Pour plus d’information, consultez [Extraits Bridge](https://help.tableau.com/current/online/fr-ca/adminview_bridge_extract.htm).
- Pour corriger les erreurs Bridge que vous voyez dans la page Travaux, consultez [Résolution des problèmes de mise en pool](https://help.tableau.com/current/online/fr-ca/to_enable_bridge_live_connections.htm#errors).

### Solutions de surveillance pour Data Connect et Tableau Bridge

Plusieurs solutions de surveillance sont disponibles dans Tableau Cloud pour vous aider à gérer différents scénarios de surveillance pour Data Connect et Tableau Bridge. Toutes ces solutions sont disponibles par défaut pour les administrateurs. Vous pouvez rendre Admin Insights accessible à d’autres personnes si vous le souhaitez.

- Page Tâches : surveillez l’état des tâches d’extrait en temps réel pour les tâches effectuées au cours des dernières 24 heures, comme décrit précédemment dans cette rubrique.
- Vues administratives : surveillez l’état et les performances des tâches d’extrait en temps réel. Inclut l’historique des tâches récentes à des fins d’analyse à plus long terme. Consultez [Rechercher des vues administratives](https://help.tableau.com/current/online/fr-ca/adminview.htm).
- Admin Insights : surveillez l’état et les performances des tâches à l’aide des sources de données Tableau Cloud publiées dans votre environnement. Ces données sont mises à jour quotidiennement et se présentent de manière historique à des fins d’analyse à plus long terme. Il est possible de les partager avec des utilisateurs non administrateurs si vous le souhaitez. Consultez [Utiliser Admin Insights pour créer des vues personnalisées](https://help.tableau.com/current/online/fr-ca/adminview_insights.htm).

Pour plus d’informations sur l’utilisation de ces outils et d’autres meilleures pratiques de déploiement de Data Connect et de Bridge, téléchargez le document technique, [Accéder aux données de votre réseau privé avec Tableau Cloud - Meilleures pratiques pour Data Connect et Tableau Bridge](https://www.tableau.com/fr-ca/learn/whitepapers/tableau-bridge-data-connect-best-practices-guide).