---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2f68af576475eea895e11f72368b66bf28a69d049cd932e5a80226881a961513
title: Annuler des travaux TSM
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/tsm-jobs-cancel.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/tsm-jobs-cancel.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7920f9bae521d863ba25e5d0ef889fe137653785a36e6dd005d210d614152653
description: Cancel TSM jobs using the web interface or CLI.
---
[Passer au contenu principal](#main-content)

# Annuler des travaux TSM

Vous pouvez annuler des travaux TSM via l’interface Web TSM ou l’interface en ligne de commande TSM. Il y a beaucoup de travaux TSM, mais seuls certains travaux peuvent être annulés une fois qu’ils sont en cours. Tout travail qui n’a pas encore commencé peut être annulé à l’aide de l’interface en ligne de commande TSM.

**Interface Web TSM :** pour les travaux qui peuvent être annulés alors qu’ils sont en cours d’exécution, l’option Annuler est disponible dans la boîte de dialogue Travail comme indiqué ci-dessous :

![Fenêtre de confirmation d’annulation du travail en cours d’exécution.](/tableau/current/fr-ca/server-linux/fr-ca/Img/tsm-job--confirm-cancel.png)

**Interface en ligne de commande TSM :** pour annuler des travaux à l’aide de l’interface en ligne de commande TSM, consultez [tsm jobs](https://help.tableau.com/current/server-linux/fr-ca/cli_jobs_tsm.htm).

Pour plus d’informations sur les travaux TSM en général, consultez [Travaux Tableau Services Manager](https://help.tableau.com/current/server-linux/fr-ca/tsm-jobs.htm).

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