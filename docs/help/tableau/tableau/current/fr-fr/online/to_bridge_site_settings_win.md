---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 014d2ef9642e1f301fa2c8169a4fe1f2f8c6b0785c2f6a0dbf1f4f20c5d719cb
title: Modifier le service du client Windows
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/to_bridge_site_settings_win.md
canonical_url: https://help.tableau.com/current/online/fr-fr/to_bridge_site_settings_win.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 94dde764df828c6c7bbc00c8fd331929f1f9e14a6fe98b7f1ded49521b6ae5c5
description: Configure the Tableau Bridge Windows client to run as a service.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Modifier le service du client Windows

Pour être inclus dans un pool, un client doit s’exécuter en tant que service Windows (mode Service). Par défaut, un client est configuré pour s’exécuter en tant que service Windows afin de pouvoir équilibrer la charge des requêtes en direct et des actualisations en arrière-plan sans exiger qu’un utilisateur dédié soit connecté à l’ordinateur. Pour qu’un client s’exécute en tant que service Windows, le compte utilisateur Windows qui exécute le client doit être un membre du groupe des administrateurs locaux sur l’ordinateur.

**Remarque :** si vous êtes propriétaire d’une source de données et gérez le client vous-même, votre client ne sera pas inclus dans le pool. Toutefois, si vous souhaitez que l’(ancienne) programmation Bridge s’exécute en arrière-plan même lorsque vous n’êtes pas connecté à votre ordinateur, votre client doit s’exécuter en tant que service Windows (mode Service).

1. Ouvrez la barre d’état système Windows et cliquez sur l’icône Bridge pour ouvrir le client.
2. Dans le menu déroulant Mode, sélectionnez Service. Une fenêtre de connexion s’affiche.
    
    ![Exécutez Tableau Bridge en continu en tant que service Windows.](/tableau/current/fr-fr/online/fr-fr/Img/to_sync_run_as_service.png)
3. Entrez vos informations d’identification d’administrateur local.
    
    Dans la liste des services Windows, Bridge s’affiche en tant que Service Tableau Bridge. Vous pouvez le voir dans la console des services Windows ou dans l’onglet Services du Gestionnaire de tâches.

### Redémarrer le client Windows

Le mode de redémarrage du client varie selon que le client s’exécute en mode Application ou Service.

- En mode Application : dans le menu du client, sélectionnez Quitter.
- En mode Service : dans le menu déroulant Mode, sélectionnez Application ; dans le menu du client, sélectionnez Quitter. Dans la boîte de dialogue, cochez la case Quitter le client et arrêter les activités et cliquez sur Fermer.
- ![Une boîte de dialogue avec un avertissement indiquant que la fermeture du client Tableau Bridge arrêtera les opérations de requête en direct et d’actualisation programmée.](/tableau/current/fr-fr/online/fr-fr/Img/bridge_exit_service.png)

### Dissocier le client Windows

Faites un clic droit sur l’icône Bridge dans la barre d’état système Windows, puis sélectionnez Dissocier.

![Un menu affiche les options Aide, Dissocier et Quitter.](/tableau/current/fr-fr/online/fr-fr/Img/to_sync_unlink.png)

Pour plus d’informations sur l’option Dissocier, consultez [Arrêter d’actualiser les données via Bridge](https://help.tableau.com/current/online/fr-fr/to_sync_signout_unlink.htm#unlink-effects).

### Cesser d’exécuter Bridge en tant que service Windows

Pour empêcher le client de s’exécuter en tant que service, modifiez son mode.

1. Ouvrez la barre d’état système Windows et cliquez sur l’icône Bridge pour ouvrir le client.
2. Dans le menu déroulant Mode, sélectionnez Application.
    
    ![Exécutez Tableau Bridge en tant qu’application plutôt que service.](/tableau/current/fr-fr/online/fr-fr/Img/to_sync_revert_to_application.png)

Lorsque le client s’exécute en mode Application, les requêtes en direct et les actualisations programmées ne peuvent s’exécuter que lorsque l’utilisateur est connecté au compte utilisateur Windows sur l’ordinateur d’où le client s’exécute.

### Modifier le site auquel un client est associé

Si vous souhaitez qu’un client garde à jour le contenu publié sur un site Tableau Cloud différent, vous pouvez dissocier le client existant et vous authentifier sur le nouveau site depuis le client.

1. Ouvrez la barre d’état système Windows et cliquez sur l’icône Bridge pour ouvrir le client.
2. Dans le menu déroulant, sélectionnez Dissocier.
    
    ![L’option Dissocier supprime toutes les informations de données et arrête l’envoi d’actualisations à Tableau Cloud.](/tableau/current/fr-fr/online/fr-fr/Img/to_sync_unlink.png)  
    
    La dissociation supprime la liste des sources de données qui utilisent les (anciennes) programmations Bridge ainsi que les informations de connexion du client.
3. Ouvrez la barre d’état système Windows et cliquez sur l’icône Bridge pour ouvrir le client.
4. Lorsque vous y êtes invité, connectez-vous au nouveau site avec vos informations d’identification d’administrateur de site.
5. Effectuez une des opérations suivantes ou les deux pour configurer le client :
    
    - Si ce client actualise les sources de données associées à un client spécifique, demandez aux propriétaires de sources de données de reconfigurer leurs sources de données et programmations d’actualisation.
    - Si vous souhaitez que ce client facilite les connexions en direct ou les connexions aux extraits qui utilisent les actualisations Online, assurez-vous que le nouveau client fait partie du pool. Pour plus d’informations, consultez [Configurer les pools](https://help.tableau.com/current/online/fr-fr/to_enable_bridge_live_connections.htm)

Lorsque vous dissociez un client, vous devrez peut-être également supprimer les (anciennes) programmations Bridge pour les sources de données que le client était en train d’actualiser. Pour les autres sources de données, les tâches d’actualisation des données continueront d’être effectuées par d’autres clients enregistrés dans le pool.

Pour plus d’informations, consultez [Arrêter d’actualiser les données via Bridge](https://help.tableau.com/current/online/fr-fr/to_sync_signout_unlink.htm#unlink-effects).