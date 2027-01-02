---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b04beae08c0176d696f453dd362514c6bc38fe5044c95f44ed39a1459b8891d0
title: Annuler des travaux TSM
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/server/tsm-jobs-cancel.md
canonical_url: https://help.tableau.com/v0.0/server/fr-ca/tsm-jobs-cancel.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 52e94ea035574b9628f30e9df3bfb5151276b27cdc23607f0f73f9b1a139c73e
description: Cancel TSM jobs using the web interface or CLI.
---
[Passer au contenu principal](#main-content)

# Annuler des travaux TSM

Vous pouvez annuler des travaux TSM via l’interface Web TSM ou l’interface en ligne de commande TSM. Il y a beaucoup de travaux TSM, mais seuls certains travaux peuvent être annulés une fois qu’ils sont en cours. Tout travail qui n’a pas encore commencé peut être annulé à l’aide de l’interface en ligne de commande TSM.

**Interface Web TSM :** pour les travaux qui peuvent être annulés alors qu’ils sont en cours d’exécution, l’option Annuler est disponible dans la boîte de dialogue Travail comme indiqué ci-dessous :

![Fenêtre de confirmation d’annulation du travail en cours d’exécution.](/tableau/next/fr-ca/server/fr-ca/Img/tsm-job--confirm-cancel.png)

**Interface en ligne de commande TSM :** pour annuler des travaux à l’aide de l’interface en ligne de commande TSM, consultez [tsm jobs](https://help.tableau.com/v0.0/server/fr-ca/cli_jobs_tsm.htm).

Pour plus d’informations sur les travaux TSM en général, consultez [Travaux Tableau Services Manager](https://help.tableau.com/v0.0/server/fr-ca/tsm-jobs.htm).

## Annulation de travaux en cours

Seules certaines tâches peuvent être annulées alors qu’elles sont déjà en cours d’exécution : Nettoyer, mettre hors service le stockage de fichiers, générer une sauvegarde, redémarrer le serveur, démarrer le serveur. Le comportement d’annulation peut être différent selon la tâche et l’état de la tâche au moment où elle a été annulée. Vous trouverez ci-dessous des explications détaillées :

- **Nettoyage :** si vous annulez un travail de nettoyage, tous les services qui ont été démarrés afin de procéder au nettoyage seront arrêtés. Selon le moment où le travail a été annulé, certains fichiers peuvent avoir été supprimés et d’autres pas encore, résultant en un nettoyage partiel.
- **Désactiver le stockage de fichiers :** si vous annulez ce travail, la topologie stockage de fichiers Tableau Server revient à son état d’avant le début du processus de désactivation.
- **Générer une sauvegarde :** si vous annulez ce travail, tous les services utilisés pour la sauvegarde sont arrêtés et Tableau Server tente de supprimer tous les fichiers qu’il a créés dans le cadre du processus de sauvegarde.
- **Redémarrer le serveur :**
    - La tâche est annulée lorsque les processus Tableau Server s’arrêtent : la tâche est annulée, mais les services tenteront d’atteindre un état arrêté.
    - La tâche est annulée pendant le redémarrage des processus Tableau Server : la tâche est annulée, mais les services tenteront de redémarrer.
- **Démarrer le serveur :** le travail est annulé, mais les processus tentent malgré tout de démarrer.
- **Arrêter le serveur :** le travail est annulé, mais les processus tentent malgré tout de s’arrêter.

Voici quelques-unes des principales raisons pouvant vous amener à annuler un travail :

1. Puisque les travaux tsm peuvent uniquement être exécutés un par un, vous pourriez avoir besoin d’annuler un travail en cours pour exécuter un autre travail à la place.
2. Le travail en cours implique d’apporter des modifications que vous n’aviez pas l’intention de faire sur Tableau Server.