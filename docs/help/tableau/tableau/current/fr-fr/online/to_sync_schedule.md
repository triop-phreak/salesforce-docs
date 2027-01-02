---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5fdeeaf0afa38f2104a37789d1c80e45e6e7eda16f94d0e5b3125304b9c48f8a
title: Configurer une programmation d’actualisation de réseau privé
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/to_sync_schedule.md
canonical_url: https://help.tableau.com/current/online/fr-fr/to_sync_schedule.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1b0ab80cd63d0fae8a45298d8ad7669f062a9b26648b2d925c93e4c9c64a5bf5
description: Set up a private network refresh schedule using Tableau Bridge.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Configurer une programmation d’actualisation de réseau privé

Cette rubrique décrit comment un propriétaire de source de données Tableau peut configurer et mettre à jour les programmations d’actualisation d’une source de données qui se connecte aux données de réseau privé. Les programmations d’actualisation des sources de données qui se connectent aux données de réseau privé s’appuient sur Tableau Bridge. Les tâches décrites dans cette rubrique supposent que Bridge a été installé et est géré par votre administrateur de site. Il existe quelques exceptions.

Cette rubrique ne couvre pas la configuration des programmations d’actualisation pour les connexions virtuelles. Pour plus d’informations sur les connexions virtuelles, consultez [Programmer des actualisations d’extraits pour une connexion virtuelle](https://help.tableau.com/current/online/fr-fr/dm_vconn_extract.htm).

**Remarques :**

- Bridge prend en charge l’actualisation des données pour les sources de données intégrées dans des classeurs. Consultez [Utilisation de sources de données intégrées](https://help.tableau.com/current/online/fr-fr/to_bridge_eds.htm).
- Si vous souhaitez configurer des programmations d’actualisation pour des sources de données cloud privées, consultez [Se connecter aux données cloud privées](https://help.tableau.com/current/online/fr-fr/to_bridge_vpc.htm).

## Comparaison entre les programmations d’actualisation Bridge et les anciennes programmations Bridge

Dans le cas des sources de données configurées pour utiliser les connexions à des extraits, Bridge utilise des programmations d’actualisation pour garder les données à jour.

On distingue deux types de programmations d’actualisation que vous pouvez configurer pour Bridge : 

- Programmations d’actualisation Bridge
- Anciennes programmations Bridge : afin que les clients disposent de davantage de temps pour migrer hors des anciennes programmations, l’obsolescence des anciennes programmations Bridge a été reportée à la version 2025.2. Jusqu’à cette date, les anciennes programmations continueront d’être prises en charge par Tableau. Pour savoir comment migrer vers les programmations d’actualisation Bridge, consultez la section ci-dessous, [Migrer des anciennes programmations Bridge vers les programmations d’actualisation Bridge](#migrate).  
    **Remarque :** Les anciennes programmations Bridge ne prennent pas en charge les actualisations pour les connexions virtuelles.

La programmation que vous utilisez dépend de plusieurs facteurs, par exemple la version dans laquelle la programmation d’origine a été créée et le type de données sous-jacentes auxquelles la source de données se connecte. En résumé, les programmations d’actualisation Bridge sont conçues pour confier les tâches de gestion des clients à l’administrateur de site et vous permettent d’effectuer toutes vos tâches de gestion des sources de données directement sur Tableau Cloud.

#### Version

Depuis Bridge 2021.4.3, les actualisations d’extraits pour les sources de données publiées basées sur des fichiers peuvent utiliser les programmations d’actualisation Bridge. Les programmations d’actualisation Bridge pour les sources de données basées sur des fichiers exigent qu’au moins un client Bridge 2021.4.3 (ou ultérieur) soit configuré et aouté au pool de clients par votre administrateur de site.

Depuis Bridge 2024.2.1, les actualisations d’extraits pour les sources de données intégrées basées sur des fichiers peuvent utiliser les programmations d’actualisation Bridge. Les programmations d’actualisation Bridge pour les sources de données intégrées basées sur des fichiers exigent qu’au moins un client Bridge 2024.2.1 (ou ultérieur) soit configuré et ajouté à un pool nommé par votre administrateur de site.

Par défaut, les programmations créées pour les sources de données basées sur des fichiers qui ont été créées avant Bridge 2021.4.3 utilisent les anciennes programmations Bridge. Les anciennes programmations Bridge peuvent être converties en des programmations d’actualisation Bridge.

### Comparer les programmations

Le tableau suivant souligne les principales différences entre les programmations d’actualisation Bridge et les anciennes programmations Bridge.

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr><td style="font-weight: bold;">&nbsp;</td><th style="font-weight: bold;">Programmation d’actualisation Bridge</th><th style="font-weight: bold;">Ancienne programmation Bridge</th></tr><tr><td><strong>Types de fichiers pris en charge</strong></td><td><p>Données relationnelles</p><p>Données de fichiers</p><p>Données sur site</p><p>Données cloud privées</p></td><td><p>Données relationnelles</p><p>Données de fichiers</p><p>Données sur site</p></td></tr><tr><td><strong>Types de requêtes pris en charge</strong></td><td><p>Sources de données publiées</p><p>En direct et extrait</p><p>Sources de données intégrées</p><p>Connexions virtuelles</p><p>Actualisation incrémentielle</p></td><td><p>Sources de données publiées</p><p>En direct et extrait</p></td></tr><tr><td><strong>Gestion des programmations</strong></td><td><p>Volet Source de données</p><p>Classeur (connexions en direct uniquement)</p><p>Gestion des programmations distribuée</p><p>Intégré aux programmations Tableau Cloud pour un contrôle renforcé et une visibilité partagée</p></td><td><p>Volet Source de données</p><p>Accessible uniquement par l’utilisateur connecté au client Bridge</p></td></tr><tr><td><strong>Prise en charge de fonctionnalités supplémentaires</strong></td><td><p>Prend en charge la mise en pools pour équilibrer les charges de travail</p><p>Surveillance disponible&nbsp;: <a href="https://help.tableau.com/current/online/fr-fr/server_backgrounder_job_management.htm" target="_blank">Travaux</a>, <a href="https://help.tableau.com/current/online/fr-fr/adminview_insights.htm" target="_blank">Console Administrateur</a> et <a href="https://help.tableau.com/current/online/fr-fr/adminview_backgrnd.htm">Vues administratives</a>.</p><p>API REST&nbsp;:&nbsp;<a href="https://help.tableau.com/current/api/rest_api/fr-fr/REST/rest_api_ref.htm#run_extract_refresh_task" target="_blank">Exécuter l’actualisation d’extrait maintenant</a></p><p>API REST&nbsp;: <a href="https://help.tableau.com/current/api/rest_api/fr-fr/REST/rest_api_ref.htm#update_data_source_now" target="_blank">Mettre à jour la source de données maintenant</a></p></td><td>Non pris en charge</td></tr></tbody></table>

## Gérer les programmations

Bien que les tâches de programmation soient identiques en tous points, il existe deux points d’entrée principaux pour configurer une programmation d’actualisation Bridge pour une source de données qui se connecte aux données de réseau privé. Le premier point d’entrée a lieu lors du processus de publication des sources de données, à partir de Tableau Desktop. Le deuxième point d’entrée à lieu à tout moment après le processus de publication de la source de données.

### Configurer une programmation

Dans la plupart des cas, vous allez configurer une programmation lorsque vous publiez votre source de données depuis Tableau Desktop.

**Remarque** : les extraits planifiés de sources de données publiées ne prennent pas en charge plusieurs pools. Vous pouvez avoir besoin de plusieurs pools si vous disposez d’une connexion dans une seule source de données à des sources de données situées dans deux emplacements réseau ou plus.

1. Dans Tableau Desktop, créez votre source de données.
2. Sélectionnez Serveur > Publier la source de données pour commencer le processus de publication. Si vous n’êtes pas déjà connecté à Tableau Cloud, vous serez invité à le faire.
3. Dans la boîte de dialogue Publier la source de données sur Tableau Cloud, configurez les diverses options de votre source de données, puis cliquez sur le bouton Publier. Une fenêtre de navigateur s’ouvre alors dans Tableau Cloud.
    
    **Remarque :** selon les données auxquelles la source de données est connectée ou la manière dont vous avez configuré la source de données, la boîte de dialogue de publication d’extrait s’affiche par défaut ou vous donne la possibilité de publier un extrait. Si des options vous sont proposées, sélectionnez l’option de publication d’extrait.
4. Dans la boîte de dialogue Publication terminée, cliquez sur le bouton Programmer une actualisation d’extrait.
    
    ![Une boîte de dialogue confirme la publication réussie des données et vous invite à programmer une actualisation d’extrait.](/tableau/current/fr-fr/online/fr-fr/Img/bridge_online_publish_done_schedule.png)
5. Dans la boîte de dialogue Créer une actualisation d’extrait, configurez une programmation d’actualisation. Pour plus d’informations sur la façon de configurer la programmation, consultez [Programmer des actualisations sur Tableau Cloud](https://help.tableau.com/current/online/fr-fr/schedule_add.htm).
    
    ![Une boîte de dialogue de création d’extrait avec la possibilité de sélectionner le type d’actualisation, la fréquence et le fuseau horaire.](/tableau/current/fr-fr/online/fr-fr/Img/bridge_schedule_integ.png)
6. Cliquez sur le bouton Créer.

### Ajouter ou mettre à jour une programmation existante

Si pour une raison quelconque, vous ne pouvez pas programmer une actualisation pendant le processus de publication de la source de données, vous pouvez ajouter une nouvelle programmation ou la mettre à jour à tout moment par la suite.

1. Connectez-vous à Tableau Cloud et accédez à votre source de données.
2. Dans le volet Source de données, cliquez sur l’onglet Actualisations d’extraits.
3. Effectuez l’une des actions suivantes :
    
    1. Pour configurer une nouvelle programmation, cliquez sur le bouton Nouvelle programmation d’actualisation et configurez une programmation pour votre actualisation.
    2. Pour mettre à jour une programmation existante, cochez la case en regard de la programmation, cliquez sur le menu Actions, puis sélectionnez Modifier la fréquence pour reconfigurer la programmation d’actualisation.
4. Cliquez sur le bouton Créer.

### Modifier le type de connexion pour l’actualisation

Par défaut, Tableau Cloud utilise Bridge lorsqu’une source de données publiée possède au moins un cloud public et une connexion sur site.

Pour plus d’informations sur la modification du type de connexion, voir [Modifier le type de connexion d’une actualisation de manière à utiliser Tableau Cloud](https://help.tableau.com/current/online/fr-fr/to_sync_signout_unlink.htm#use_cloud).

## Alternative : gérer les anciennes programmations Bridge

Vous pouvez sinon utiliser une ancienne programmation Bridge pour garder à jour vos données.

**Remarques :**

- **Important :** la prise en charge des anciennes programmations Bridge sera supprimée dans la version 2025.2. Pour assurer une transition en douceur, nous vous recommandons d’utiliser des programmations d’actualisation Bridge. Pour plus d’informations, consultez [Migrer des anciennes programmations Bridge vers les programmations d’actualisation Bridge](#migrate).
- Les programmations d’actualisation Bridge offrent une plus grande flexibilité, prennent en charge davantage de types de sources de données et offrent une administration beaucoup plus simple de Tableau Bridge.
- Pour que les anciennes programmations Bridge réussissent, vous devez avoir intégré vos informations d’identification pour la base de données dans la connexion au niveau du client Bridge. Pour plus d’informations, consultez [Intégrer ou mettre à jour des informations d’identification de la base de données](https://help.tableau.com/current/online/fr-fr/to_sync_client_settings.htm#embed-credentials).
- Lorsque vous utilisez une ancienne programmation Bridge, l’heure qui s’affiche sur le client et celle qui s’affiche sur Tableau Cloud correspondent au fuseau horaire de l’ordinateur sur lequel le client s’exécute.

### Migrer des anciennes programmations Bridge vers les programmations d’actualisation Bridge

Par défaut, les programmations d’actualisation pour les sources de données basées sur des fichiers qui ont été créées avant Bridge 2021.4.3 utilisent les anciennes programmations Bridge. Vous pouvez migrer les anciennes programmations Bridge de manière à utiliser les programmations d’actualisation pour garder à jour vos données. Les programmations d’actualisation Bridge s’exécutent sur les clients Bridge gérés par votre administrateur de site et profitent d’un pool de clients disponibles pour effectuer les actualisations.

1. Assurez-vous que vous disposez d’un pool nommé auquel au moins un client est affecté. Les pools sont utilisés pour répartir les tâches d’actualisation des données (ou équilibrer leur charge) parmi les clients disponibles. Ils offrent également la possibilité de dédier des clients à l’actualisation de données spécifiques et à la gestion centralisée de la sécurité.
2. Dans ce pool, indiquez les domaines des emplacements de réseau privé que vous souhaitez rendre accessibles à Bridge pour le compte de Tableau Cloud. Pour plus d’informations, consultez [Configurer la mise en pool](https://help.tableau.com/current/online/fr-fr/to_enable_bridge_live_connections.htm#configure-pooling).
3. Vérifiez que le client est configuré pour s’exécuter en mode Service et non en mode Application. (Plus d’informations : [Linux](https://help.tableau.com/current/online/fr-fr/to_bridge_linux_install.htm#troubleshooting) | [Windows](https://help.tableau.com/current/online/fr-fr/to_bridge_client.htm#application--versus-service-mode)).
4. Dans l’ancienne programmation, accédez à la source de données publiée et cliquez sur l’onglet Actualisations d’extraits pour afficher l’(Ancienne) programmation Bridge.
    
    ![](/tableau/current/fr-fr/online/fr-fr/Img/bridge_legacy_convert.png)
5. Utilisez le menu d’action pour supprimer toutes les anciennes programmations.
    
    ![](/tableau/current/fr-fr/online/fr-fr/Img/bridge_extract_legacy.png)
6. Sur l’onglet Relations, cliquez sur Modifier la connexion, puis entrez le nom d’utilisateur et le mot de passe pour la connexion.
    
    ![](/tableau/current/fr-fr/online/fr-fr/Img/bridge_edit_conn_legacy.png)
7. Pour toutes les sources de données publiées, Mot de passe intégré à la connexion et Réseau privé doivent être sélectionnés.
    
    ![](/tableau/current/fr-fr/online/fr-fr/Img/bridge_embed_legacy.png)
8. Sur l’onglet Actualisations d’extraits, cliquez sur Nouvelle actualisation d’extraits pour planifier une actualisation du pool nommé.
    
    ![](/tableau/current/fr-fr/online/fr-fr/Img/bridge_new_legacy.png)
9. Cliquez sur Créer pour ajouter l’actualisation de remplacement planifiée. La nouvelle programmation est répertoriée comme Programmation au lieu de Ancienne programmation Bridge.
10. Poursuivez ce processus pour toutes les anciennes programmations Bridge exécutées sur votre site. Vous trouverez une liste de toutes les anciennes programmations Bridge actuelles en vous connectant au client Bridge sur l’ordinateur du client. Toutes les anciennes programmations Bridge actives s’affichent sur le client.

### Configurer une ancienne programmation Bridge

**Important :** la prise en charge des anciennes programmations Bridge sera supprimée dans la version 2025.2. Pour assurer une transition en douceur, nous vous recommandons d’utiliser des programmations d’actualisation Bridge. Pour plus d’informations, consultez [Migrer des anciennes programmations Bridge vers les programmations d’actualisation Bridge](#migrate).

Tout comme le workflow des programmations d’actualisation Bridge, dans la plupart des cas, vous allez configurer une ancienne programmation Bridge au fur et à mesure que vous publiez votre source de données depuis Tableau Desktop.

1. Dans Tableau Desktop, créez votre source de données.
2. Sélectionnez Serveur > Publier la source de données pour commencer le processus de publication. Si vous n’êtes pas déjà connecté à Tableau Cloud, vous serez invité à le faire.
3. Dans la boîte de dialogue Publier la source de données sur Tableau Cloud, configurez les diverses options de votre source de données, puis cliquez sur le bouton Publier. Une fenêtre de navigateur s’ouvre alors dans Tableau Cloud.
4. Dans la boîte de dialogue Publication terminée, cliquez sur le bouton Programmer une actualisation d’extrait. Vous voyez s’afficher la boîte de dialogue Créer une actualisation d’extrait, où vous configurez l’ancienne programmation Bridge.
5. Dans la boîte de dialogue Créer une actualisation d’extrait, suivez chaque étape pour configurer la programmation.
    
    ![Menu déroulant Tableau Bridge avec option de programmation avec Bridge.](/tableau/current/fr-fr/online/fr-fr/Img/bridge_schedule_leg_moved.png)
    
    **Remarques :** 
    
    - **Pour actualiser au cours d’une période spécifique lors de jours sélectionnés :** sélectionnez Fréquence horaire, spécifiez la plage d’heures pendant la journée à l’aide des listes déroulantes De et À, puis sélectionnez les jours de la semaine.
        
        Pour optimiser les performances sur le serveur, les tâches d’actualisation sont réparties sur une plage de cinq minutes maximum autour de l’heure du jour que vous spécifiez. Par exemple, si vous configurez une programmation horaire, l’occurrence définie pour s’exécuter à 1h00 peut s’exécuter à tout moment entre 1h00 et 1h05.
    - **Actualisation complète ou incrémentielle :** si l’option est disponible, spécifiez si vous souhaitez une actualisation complète ou incrémentielle. Par défaut, Tableau Cloud exécute une actualisation complète. L’actualisation incrémentielle n’est disponible que si vous avez configuré la source de données pour une actualisation incrémentielle dans Tableau Desktop avant la publication. Pour plus d’informations, consultez [Actualiser les extraits](https://help.tableau.com/current/pro/desktop/fr-fr/extracting_refresh.htm) dans l’aide de Tableau.
6. Cliquez sur le bouton Créer.

### Ajouter une nouvelle programmation ou mettre à jour une ancienne programmation Bridge existante

**Important :** la prise en charge des anciennes programmations Bridge sera supprimée dans la version 2025.2. Pour assurer une transition en douceur, nous vous recommandons d’utiliser des programmations d’actualisation Bridge. Pour plus d’informations, consultez [Migrer des anciennes programmations Bridge vers les programmations d’actualisation Bridge](#migrate).

Si vous ne parvenez pas à programmer une actualisation pendant le processus de publication de la source de données, vous pouvez ajouter une nouvelle ancienne programmation Bridge ou la mettre à jour à tout moment par la suite. Original (pour les sites qui ont été migrés)

1. Connectez-vous à Tableau Cloud et accédez à votre source de données.
2. Dans le volet Source de données, cliquez sur l’onglet Actualisations d’extraits.
3. Effectuez l’une des actions suivantes :
    
    1. Pour configurer une nouvelle ancienne programmation Bridge, dans le menu Actions de la source de données, sélectionnez Programmer avec une ancienne programmation Bridge, configurez la programmation, puis cliquez sur le bouton Programmer une actualisation.
        
        ![Un menu déroulant répertorie les options pour un produit appartenant à Neil.](/tableau/current/fr-fr/online/fr-fr/Img/bridge_schedule_leg_menu.png)
    2. Pour mettre à jour une ancienne programmation Bridge existante, cochez la case en regard de la programmation existante, cliquez sur le menu Actions de la source de données, puis sélectionnez Modifier la programmation. Dans ce workflow, vous ne pouvez pas modifier le client qui effectue l’actualisation. Si vous avez besoin de modifier le client qui effectue l’actualisation, consultez [Modifier le client qui exécute l’ancienne programmation Bridge](#change-computer). Une fois terminé, cliquez sur le bouton Modifier la programmation.

### Autres tâches de gestion des anciennes programmations Bridge

#### Ajouter une nouvelle programmation ou mettre à jour une programmation existante à partir du client

Si c’est vous, et non votre administrateur de site, qui gérez les clients « nommés », vous pouvez ajouter une nouvelle programmation Bridge ou mettre à jour une ancienne programmation Bridge existante directement depuis le client Bridge.

1. Ouvrez la barre d’état système Windows et cliquez sur l’icône Bridge pour ouvrir le client.
2. Survolez la source de données, puis cliquez sur l’icône Programmation. Une fenêtre de navigateur s’ouvre sur le volet Source de données dans Tableau Cloud.
3. Répétez les étapes 2 et 3 de la section [Ajouter une nouvelle programmation ou mettre à jour une ancienne programmation Bridge existante](#Add) ci-dessus pour configurer la programmation.

#### Ajouter un nouvel ordinateur (client) pour effectuer une actualisation programmée

Dans le cadre du processus de programmation, dans la boîte de dialogue de programmation, vous pouvez spécifier un ordinateur. L’ordinateur que vous spécifiez est le client Bridge qui exécute l’actualisation.

L’ancienne programmation Bridge affiche les clients auxquels vous êtes connecté.

![Source de données d’actualisation de Tableau Bridge avec liste déroulante pour sélectionner un ordinateur de votre réseau sur lequel un client Bridge est installé.](/tableau/current/fr-fr/online/fr-fr/Img/bridge_schedule_leg_client.png)

Si le client que vous souhaitez sélectionner n’est pas disponible dans la liste déroulante, plusieurs raisons peuvent expliquer ce fait : 

- Vous n’êtes pas connecté au client.
- Le client n’est pas correctement enregistré ou connecté au site. Accédez au client et ouvrez-le et assurez-vous qu’il affiche un état vert ou « Connecté ».
- Votre administrateur de site gère tous les clients de votre entreprise. Lors de l’utilisation d’anciennes programmations Bridge, le propriétaire de la source de données et l’utilisateur connecté au client doivent être identiques. S’il est connecté au client, votre administrateur de site doit se réaffecter à lui-même la propriété de la source de données afin de programmer une actualisation.

#### Annuler une actualisation en cours

Dans certains cas, vous pouvez avoir besoin d’annuler une actualisation en cours. Vous ne pouvez annuler une actualisation que pour une source de données qui utilise l’ancienne programmation Bridge.

1. Ouvrez la barre d’état système Windows et cliquez sur l’icône Bridge pour ouvrir le client.
2. Cliquez sur le bouton Annuler l’actualisation. Cette action annule la programmation en cours.
    
    ![Une fenêtre Tableau Bridge avec des options pour le site, les commandes et le mode.](/tableau/current/fr-fr/online/fr-fr/Img/bridge_cancelrefresh.png)

**Remarque :** un client peut effectuer une seule ancienne actualisation Bridge à la fois. Si vous avez besoin d’actualiser plus d’une ancienne actualisation Bridge à la fois, envisagez de configurer des clients supplémentaires sur différents ordinateurs pour exécuter les actualisations d’extraits.

#### Modifier le client qui exécute l’ancienne programmation Bridge

Si vous utilisez une ancienne programmation Bridge et que vous souhaitez modifier l’emplacement ou l’ordinateur qui effectue l’actualisation, vous devez configurer une nouvelle programmation d’actualisation. Vous pouvez uniquement programmer une actualisation à l’aide d’un client auquel vous êtes connecté.

Pour configurer une nouvelle ancienne programmation Bridge, consultez [Configurer une ancienne programmation Bridge](#Set). Lorsque vous avez terminé la configuration d’une nouvelle programmation d’actualisation, assurez-vous de supprimer la programmation précédente identique à la nouvelle programmation.

**Important :** si la source de données exige des informations d’identification pour la base de données afin d’accéder aux données sous-jacentes, vous devez également revenir au client et modifier les informations de connexion de manière à réintégrer les informations d’identification pour la base de données. Vous pouvez utiliser l’option Tester la connexion sur le client pour vérifier si la source de données peut accéder aux données sous-jacentes.

#### Supprimer définitivement un client d’un site

Une fois que vous avez modifié le client qui exécute l’ancienne programmation Bridge, envisagez de supprimer définitivement le client du site s’il n’est plus utilisé pour d’autres tâches d’actualisation des données.

1. Connectez-vous à Tableau Cloud.
2. En haut à droite du navigateur, cliquez sur votre image de profil ou vos initiales, puis sélectionnez Paramètres de Mon compte.
3. Sous Clients connectés, cliquez sur Supprimer à côté du client que vous souhaitez supprimer du site.

## Vérifier une programmation antérieure ou à venir

Vous pouvez vérifier quand une actualisation antérieure a eu lieu ou savoir quand aura lieu la prochaine actualisation.

1. Connectez-vous à Tableau Cloud et accédez à votre source de données.
2. Dans le volet Source de données, cliquez sur l’onglet Actualisations d’extraits.
3. En regard de la programmation, consultez les colonnes Dernière mise à jour et Prochaine mise à jour.

## Supprimer une programmation d’actualisation

1. Connectez-vous à Tableau Cloud et accédez à la source de données dont vous souhaitez supprimer la programmation d’actualisation.
2. Dans le volet Source de données, cliquez sur l’onglet Actualisations d’extraits.
3. Cochez la case à côté de la programmation que vous souhaitez supprimer, puis sélectionnez Actions > Supprimer.