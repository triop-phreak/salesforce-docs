---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2d47da03c9871c1137e31e8181f9010959ce483666ad0a71e96fc229a9a510ef
title: Planifier des tâches de flux
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/prep_conductor_schedule_flow_task.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/prep_conductor_schedule_flow_task.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a3ae3397d0bd1923797a30b3beee7202b7ad153b64f979025f1fdd03b48d0c47
description: Schedule flow tasks and linked tasks on Tableau Cloud or Tableau Server.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Passer au contenu principal](#main-content)

# Planifier des tâches de flux

**Remarque** : l’exécution des flux peut être programmée sur Tableau Cloud ou Tableau Server à l’aide de Tableau Prep Conductor. La licence Prep Conductor est octroyée par le biais de Data Management sur la base d’un déploiement individuel. Après avoir acheté et obtenu une licence pour le module Data Management, vous devez activer Prep Conductor.  
Depuis la version 2020.4.1, vous n’avez plus besoin de la licence Data Management pour publier des flux sur le Web. En tant que Creator, vous pouvez également créer et modifier des flux directement sur votre serveur. Pour plus d’informations sur la création de flux sur le Web, consultez [Tableau Prep sur le Web](https://help.tableau.com/current/server-linux/fr-fr/prep_web_auth.htm).  

> [!IMPORTANT]
> 
> **Remarque :** avec la version 2024.1, des modifications ont été apportées à la programmation de flux sur Tableau Cloud. L’onglet Programmations dans le volet de navigation de gauche a été supprimé et les utilisateurs autorisés à programmer des tâches de flux peuvent désormais créer des programmations personnalisées directement depuis l’onglet Tâches planifiées des flux.

Pour planifier l’exécution de flux à une heure spécifique, vous pouvez créer des tâches planifiées. Les tâches planifiées reposent sur des programmations préconfigurées. Les programmations sont créées par l’administrateur système. Pour plus d’informations sur la création de programmations sur Tableau Server, consultez [Étape 3 : Créer des programmations pour les tâches de flux](https://help.tableau.com/current/server/fr-fr/prep_conductor_create_schedule_definitions.htm) dans l’aide de Tableau Server. Les tâches planifiées sont exécutées en fonction de la priorité spécifiée dans la programmation. Seuls les administrateurs peuvent modifier une priorité de programmation. Pour plus d’informations, voir [Hiérarchisation des tâches serveur planifiées](https://help.tableau.com/current/server/fr-fr/task_prioritization.htm).

Depuis la version 2021.3, vous pouvez lier les exécutions de flux ensemble lors de la programmation de tâches pour exécuter des flux l’une après l’autre. Pour plus d’informations, consultez [Planifier des tâches liées](#linked_tasks) dans cette rubrique.

Depuis la version 2022.1, vous pouvez également exécuter des tâches liées via l’API REST à l’aide des nouvelles méthodes de flux Interroger les tâches liées , Interroger les tâches liées uniques et Exécuter des tâches liées maintenant. Pour plus d’informations, consultez [Méthodes de flux](https://help.tableau.com/current/api/rest_api/fr-fr/REST/rest_api_ref_flow.htm) dans l’aide de l’API REST de Tableau.

**Exécution de flux incluant des paramètres**

Depuis la version 2021.4, vous pouvez inclure des paramètres utilisateur dans vos flux afin de rendre les flux plus dynamiques. Lorsque le flux s’exécute, vous êtes invité à entrer vos valeurs de paramètre. Lors de la configuration des flux dans une programmation, vous spécifiez les valeurs des paramètres à ce moment-là.

Vous devez spécifier les valeurs de paramètre pour tous les paramètres requis. Pour les paramètres facultatifs, vous pouvez également saisir ces valeurs ou accepter la valeur actuelle (par défaut) du paramètre. Pour plus d’informations sur l’exécution de flux avec des paramètres, consultez [Exécuter des flux de manière programmée](https://help.tableau.com/current/prep/fr-fr/prep_parameters.htm#run-flow-schedule) dans l’aide de Tableau Server.

Depuis la version 2023.2 de Tableau Prep Builder et Tableau Cloud, vous pouvez activer les paramètres système de date ou d’heure aux noms de sortie de flux pour les types de sortie de fichier et de source de données publiée. L’heure de début est automatiquement ajoutée au nom de sortie du flux.

**Remarque** : votre administrateur doit activer les paramètres de serveur et de site Paramètres de flux sur votre serveur avant que vous puissiez exécuter des flux incluant des paramètres dans Tableau Server ou Tableau Cloud. Pour plus d’informations, consultez **Créer et modifier des flux publiés sur le Web** dans l’aide de [Tableau Server](https://help.tableau.com/current/server/fr-fr/web_author_flows.htm#flow-parameters) ou [Tableau Cloud](https://help.tableau.com/current/online/fr-fr/web_author_flows.htm#flow-parameters).

## Planifier une tâche de flux

1. Effectuez l’une des actions suivantes :
    - (À partir de la version 2022.1) Sur la page Explorer, vue Liste , dans le menu Actions , sélectionnez Planifier le flux > Tâche unique. Si vous sélectionnez un flux dans la liste, vous pouvez également utiliser le menu supérieur Actions.
        
        ![Planifiez un flux pour une tâche unique dans l’onglet Explorer.](/tableau/current/fr-fr/server-linux/fr-fr/Img/prep_schedule_tasks_explore.jpg)
    - Dans la page Vue d’ensemble du flux, onglet **Tâches planifiées**, cliquez sur **Nouvelle tâche** ou cliquez sur le menu déroulant et sélectionnez Tâche unique.
        
        ![Planifiez un flux pour une tâche unique dans l’onglet Tâches planifiées.](/tableau/current/fr-fr/server-linux/fr-fr/Img/prep_schedule_tasks_overview.jpg)
        
        Si l’étape de sortie n’est pas affectée à une tâche, vous pouvez également créer une nouvelle tâche à partir de la page Présentation. Dans le champ Programmations de cette page, cliquez sur Créer une tâche.
2. Dans la boîte de dialogue **Nouvelle tâche**, dans l’onglet Tâche unique (Nouvelle tâche dans les versions antérieures), sélectionnez une programmation dans la liste déroulante.
    
    ![Un menu déroulant d’options de programmation pour une nouvelle tâche.](/tableau/current/fr-fr/server-linux/fr-fr/Img/prep_server_newtask2.png)
3. Sélectionnez l’une des options suivantes :
    
    - Inclure automatiquement toutes les étapes de sortie pour ce flux : (par défaut) Sélectionnez cette option pour inclure toutes les étapes de sortie actuelles et futures pour ce flux dans la tâche planifiée. Lorsque de nouvelles étapes de sortie sont ajoutées au flux dans le temps, elles sont automatiquement incluses dans la programmation lors de son exécution.
    - Sélectionner les étapes de sortie à inclure dans cette tâche : sélectionnez cette option pour sélectionner manuellement les étapes de sortie à inclure dans cette tâche planifiée. 
        
        Pour inclure toutes les étapes de sortie dans la tâche de flux, activez la case à cocher en regard de Étapes de sortie. Cette zone ne peut pas être modifiée si la case d’option Inclure automatiquement toutes les étapes de sortie pour ce flux est sélectionnée. Sélectionnez l’autre case d’option pour activer cette section.
    
    ![Un formulaire de création de tâche répertoriant les étapes de sortie, les noms, les emplacements et les types d’actualisation.](/tableau/current/fr-fr/server-linux/fr-fr/Img/prep_server_newtask.png)
4. (version 2020.2.1 et ultérieure) Sélectionnez un Type d’actualisation. Pour plus d’informations sur ces paramètres, consultez [Actualiser les données de flux à l’aide d’une actualisation incrémentielle](https://help.tableau.com/current/prep/fr-fr/prep_incremental_refresh.htm).
    
    **Remarque** : depuis la version 2020.2.1 et ultérieure, si une entrée est configurée pour utiliser l’actualisation incrémentielle et qu’elle est associée à plusieurs sorties, ces sorties doivent être exécutées ensemble et doivent utiliser le même type d’actualisation. Sinon, le flux échouera.
    
    - Actualisation complète (par défaut) : actualisez toutes les données et créez ou ajoutez des données à votre table en fonction du paramètre de sortie de flux.
    - Actualisation incrémentielle : actualisez uniquement les nouvelles lignes et créez ou ajoutez des données à votre table en fonction du paramètre de sortie de flux. L’option d’actualisation incrémentielle n’est disponible que lorsque le flux est configuré pour utiliser ce type d’actualisation.
        
        **Remarque** : Tableau Prep Conductor effectue une actualisation complète pour toutes les sorties, quelle que soit l’option d’exécution que vous sélectionnez si aucune sortie existante n’est trouvée. Les flux ultérieurs utiliseront le processus d’actualisation incrémentielle et récupéreront et traiteront uniquement vos nouvelles lignes à moins qu’il ne manque des données de configuration d’actualisation incrémentielle ou que la sortie existante soit supprimée.
        
        ![Menu Nouvelle tâche avec sélection de l’option Actualisation complète dans une liste déroulante Type d’actualisation. ](/tableau/current/fr-fr/server-linux/fr-fr/Img/prep_incremental_server_task.png)
5. (Facultatif) Si vous êtes le propriétaire du flux, sélectionnez Envoyer un e-mail lorsque vous avez terminé pour avertir les utilisateurs lorsque le flux a réussi. Pour plus d’informations sur l’envoi de notifications par e-mail lors de l’exécution de flux, consultez [Notifier les utilisateurs des exécutions de flux réussies](https://help.tableau.com/current/server-linux/fr-fr/prep_conductor_subscribe_to_flow.htm).
6. (version 2021.4 et versions ultérieures) Si vos flux incluent des paramètres, saisissez les valeurs de paramètre requises ou facultatives. Vous devez entrer les valeurs requises pour que le flux s’exécute.
    
    ![La boîte de dialogue Nouvelle tâche est ouverte et les paramètres requis sont sélectionnés.](/tableau/current/fr-fr/server-linux/fr-fr/Img/prep_parameters_schedule_task.png)
7. Cliquez sur **Créer une tâche** pour créer la tâche planifiée.

## Planifier des tâches liées

_Pris en charge dans Tableau Server et Tableau Cloud à compter de la version 2021.3.0._

**Remarque** : à partir de la version 2022.1, la fonctionnalité Tâches liées est activée par défaut. Les administrateurs de serveur et de site peuvent désactiver cette fonctionnalité dans la page Paramètres et dans les programmations de flux (boîte de dialogue Programmations). Dans les versions précédentes, les administrateurs de serveur doivent d’abord activer cette fonctionnalité pour l’utiliser et la gérer. Pour plus d’informations, consultez [Étape 2 : Configurer les paramètres de flux pour Tableau Server](https://help.tableau.com/current/server-linux/fr-fr/prep_conductor_configure_server_site_settings.htm) et [Étape 3 : Créer des programmations pour les tâches de flux](https://help.tableau.com/current/server-linux/fr-fr/prep_conductor_create_schedule_definitions.htm).

Utilisez l’option Tâches liées pour planifier jusqu’à 50 flux qui s’exécuteront l’un après l’autre. Configurez facilement votre liste de flux en sélectionnant votre programmation, puis sélectionnez les flux en aval à exécuter dans l’ordre de votre choix.

Les flux s’exécutent dans l’ordre spécifié dans la liste. Utilisez le menu pour déplacer les flux dans votre liste ou ajouter à la liste de nouveaux flux en amont ou en aval à tout moment.

Sélectionnez les sorties que vous souhaitez inclure dans l’exécution de flux et configurez les paramètres pour indiquer à Tableau que faire avec les flux restants dans la programmation si l’exécution de flux précédente échoue.

![L’onglet Tâches liées pour planifier et automatiser les exécutions de flux Tableau Prep.](/tableau/current/fr-fr/server-linux/fr-fr/Img/prep_linked_tasks2.png)

1. Effectuez l’une des actions suivantes :
    - (À partir de la version 2022.1) Depuis la page Explorer, vue Liste, dans le menu Actions , sélectionnez Planifier le flux > Tâche liée . Si vous sélectionnez plusieurs flux dans la liste, vous pouvez également utiliser le menu supérieur Actions.
        
        ![Planifiez un flux pour une tâche unique dans l’onglet Explorer.](/tableau/current/fr-fr/server-linux/fr-fr/Img/prep_schedule_tasks_explore.jpg)
    - Dans la page Présentation du flux, onglet **Tâches planifiées**, cliquez sur **Nouvelle tâche** et sélectionnez l’onglet Tâche liée, ou cliquez sur le menu déroulant et sélectionnez Tâche liée.
        
        ![Planifiez un flux pour une tâche unique dans l’onglet Tâches planifiées.](/tableau/current/fr-fr/server-linux/fr-fr/Img/prep_schedule_tasks_overview.jpg)
        
        Si l’étape de sortie n’est pas affectée à une tâche, vous pouvez également créer une nouvelle tâche à partir de la page Présentation. Dans le champ Programmations de cette page, cliquez sur Créer une tâche.
2. Dans la boîte de dialogue **Nouvelle tâche**, sur l’onglet Tâches liées, sélectionnez une programmation dans la liste déroulante. Seules les programmations activées pour les tâches liées sont affichées.
    
    ![Une liste de programmations possibles pour les tâches.](/tableau/current/fr-fr/server-linux/fr-fr/Img/prep_linked_tasks_schedule.png)
3. Cliquez sur la liste déroulante Sélectionner les étapes de sortie pour sélectionner les sorties de flux à exécuter. Par défaut, toutes les sorties de flux sont incluses. Pour sélectionner des sorties spécifiques, décochez la case Inclure toutes les étapes de sortie actuelles et futures pour ce flux.
    
    Le flux dans lequel la tâche est lancée est automatiquement défini comme le premier flux à exécuter, mais vous pouvez utiliser le menu pour modifier l’ordre d’exécution après avoir ajouté d’autres flux à votre liste.
    
    ![L’onglet Tâches liées montre comment vous pouvez réorganiser vos exécutions de flux et définir votre type d’actualisation.](/tableau/current/fr-fr/server-linux/fr-fr/Img/prep_linked_tasks3.png)
4. Sélectionnez le type d’actualisation parmi les options suivantes :
    
    **Remarque** : si une entrée est configurée pour utiliser l’actualisation incrémentielle et qu’elle est associée à plusieurs sorties, ces sorties doivent être exécutées ensemble et doivent utiliser le même type d’actualisation. Sinon, le flux échouera.
    
    - Actualisation complète (par défaut) : actualisez toutes les données et créez ou ajoutez des données à votre table en fonction du paramètre de sortie de flux.
    - Actualisation incrémentielle : actualisez uniquement les nouvelles lignes et créez ou ajoutez des données à votre table en fonction du paramètre de sortie de flux. L’option d’actualisation incrémentielle n’est disponible que lorsque le flux est configuré pour utiliser ce type d’actualisation. Pour plus d’informations, consultez [Actualiser les données de flux à l’aide d’une actualisation incrémentielle](https://help.tableau.com/current/prep/fr-fr/prep_incremental_refresh.htm).
        
        **Remarque** : Tableau Prep Conductor effectue une actualisation complète pour toutes les sorties, quelle que soit l’option d’exécution que vous sélectionnez si aucune sortie existante n’est trouvée. Les flux ultérieurs utiliseront le processus d’actualisation incrémentielle et récupéreront et traiteront uniquement vos nouvelles lignes à moins qu’il ne manque des données de configuration d’actualisation incrémentielle ou que la sortie existante soit supprimée.
5. (Facultatif) Si vous êtes le propriétaire du flux, sélectionnez Envoyer un e-mail lorsque vous avez terminé pour avertir les utilisateurs lorsque le flux a réussi. Pour plus d’informations sur l’envoi de notifications par e-mail lors de l’exécution de flux, consultez [Notifier les utilisateurs des exécutions de flux réussies](https://help.tableau.com/current/server-linux/fr-fr/prep_conductor_subscribe_to_flow.htm).
6. Ajouter un avertissement sur la qualité des données. Vous pouvez activer ou désactiver la surveillance de l’exécution du flux au niveau du flux pour générer un avertissement sur la qualité des données. Ce dernier s’affichera sur le flux en cas d’échec de l’exécution du flux. Pour plus d’informations concernant les avertissements sur la qualité des données, consultez [Configurer un avertissement sur la qualité des données](https://help.tableau.com/current/online/fr-fr/dm_dqw.htm?source=productlink#how-to-turn-on-a-monitoring-quality-warning).
    
    - Dans le menu Plus d’actions ![Icône du menu Plus d’actions.](/tableau/current/fr-fr/server-linux/fr-fr/Img/prep_moreoptions_icon.png "Prep"), à côté du nom du flux, sélectionnez Étiquettes de données > Surveillance de l’exécution du flux.
    - Dans la boîte de dialogue Surveillance de l’exécution du flux, activez ou désactivez la surveillance de l’exécution du flux et entrez éventuellement un message d’avertissement afin que les utilisateurs des données soient informés des problèmes. Le message persiste jusqu’à ce que le flux s’exécute avec succès.
    
    ![Menu permettant de configurer un avertissement sur la qualité des données du flux.](/tableau/current/fr-fr/server-linux/fr-fr/Img/prep_linked_tasks_dqw_menu.png)
    
    ![Boîte de dialogue Surveillance de l’exécution du flux.](/tableau/current/fr-fr/server-linux/fr-fr/Img/prep_linked_tasks_dqw_flow_run_monitoring_page.png)
7. Définissez les autres options d’échec de flux :
    - Arrêter les tâches restantes : sélectionnez cette option pour empêcher les tâches en aval de la liste d’être mises dans la file d’attente d’exécution.
    - M’envoyer un e-mail : des notifications par e-mail sont automatiquement envoyées au propriétaire du flux et au créateur de la tâche liée lorsque le flux échoue, est suspendu ou est annulé.
8. (version 2021.4 et versions ultérieures) Si vos flux incluent des paramètres, saisissez les valeurs de paramètre requises ou facultatives. Vous devez entrer les valeurs requises pour que le flux s’exécute.
    
    ![La boîte de dialogue « Nouvelle tâche » avec l’onglet « Tâche liée » sélectionné. L’option « Paramètre requis » est ouverte.](/tableau/current/fr-fr/server-linux/fr-fr/Img/prep_parameters_linked_tasks.png)
9. Cliquez sur le menu déroulant de la 2ème tâche pour ajouter votre prochain flux. Les flux qui utilisent les sorties du flux précédent s’affichent automatiquement. Vous pouvez sinon cliquer sur Afficher tous les flux pour voir tous les flux disponibles.
    
    Sélectionnez un ou plusieurs flux et cliquez sur Ajouter ou cliquez sur Ajouter la tâche suivante pour ajouter d’autres tâches d’exécution de flux à votre liste.
    
    ![L’onglet Tâches liées montre comment vous pouvez ajouter des flux supplémentaires aux tâches liées.](/tableau/current/fr-fr/server-linux/fr-fr/Img/prep_linked_tasks4.png)
    
    Si vous n’êtes pas autorisé à exécuter le flux, vous devez contacter le propriétaire du flux pour accorder des autorisations avant d’ajouter le flux à votre liste.
    
    ![Une fenêtre de création de tâche liée avec un message d’erreur indiquant qu’une autorisation du propriétaire du flux est nécessaire pour exécuter le flux sélectionné.](/tableau/current/fr-fr/server-linux/fr-fr/Img/prep_linked_tasks_no_permission.png)
10. Répétez les étapes 3 à 5 pour configurer vos options d’exécution de flux.
    
    **Remarque** : depuis la version 2021.4, cliquez sur l’icône Modifier![Icône en forme de crayon représentant la fonction Modifier.](/tableau/current/fr-fr/server-linux/fr-fr/Img/prep_linked_tasks_edit_icon.png) à côté de votre nouveau flux pour développer le volet Options.
11. (Facultatif) Cliquez sur la liste déroulante à côté de n’importe quelle tâche numérotée pour ouvrir le menu permettant de modifier l’ordre de vos tâches de flux ou d’insérer de nouvelles tâches entre les tâches existantes.
    
    ![Un menu déroulant avec des choix pour réorganiser vos tâches.](/tableau/current/fr-fr/server-linux/fr-fr/Img/prep_linked_tasks_move_menu.png)
12. Cliquez sur **Créer des tâche**s pour créer les tâches planifiées liées.

### Qui peut le faire ?

- L’administrateur de serveur peut effectuer cette opération sur tous les sites du serveur. L’administrateur de site peut effectuer cette opération sur les sites auxquels il a accès si les paramètres de site permettant aux utilisateurs de publier et de planifier des tâches sont activés.
- Pour les tâches liées, l’administrateur du serveur peut effectuer cette opération sur tous les sites où les paramètres du serveur permettant aux utilisateurs de planifier des tâches liées sont activés. L’administrateur de site peut effectuer cette opération sur les sites auxquels il a accès si les paramètres de site permettant aux utilisateurs de publier et de planifier des tâches sont activés.
- Les propriétaires de flux et les responsables de projets dotés du rôle sur le site peuvent créer des tâches de flux pour les flux ou les projets qu’ils possèdent respectivement.

Les administrateurs de site, les propriétaires de flux et les responsables de projets peuvent créer des tâches de flux pour les flux et les projets qu’ils possèdent respectivement. Seul le rôle sur le site Creator et supérieur peut créer ou modifier une tâche de flux.

Pour plus d’informations, consultez [Définir les rôles sur le site des utilisateurs](https://help.tableau.com/current/online/fr-fr/users_site_roles.htm) et [Autorisations et propriété du contenu](https://help.tableau.com/current/online/fr-fr/permissions.htm)