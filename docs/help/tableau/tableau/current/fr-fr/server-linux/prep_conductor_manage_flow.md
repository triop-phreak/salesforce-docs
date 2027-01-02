---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 853381faed916557ff887039635ecd8da80ffdf981741cc5366adfc65db95ec1
title: Gérer un flux
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/prep_conductor_manage_flow.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/prep_conductor_manage_flow.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a14d2968579c642a0aefe21d49c78b5f2e7f000829d40e48cdec8ea872561e1a
description: Manage published flows on Tableau Server or Tableau Cloud.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Passer au contenu principal](#main-content)

# Gérer un flux

Une fois que vous avez publié un flux sur Tableau Server ou Tableau Cloud, vous pouvez gérer vos flux et les modifier si nécessaire. Cette rubrique décrit les différentes actions que vous pouvez entreprendre pour gérer vos flux.

**Remarque** : le contenu de cette rubrique s’applique à la fois à Tableau Server et à Tableau Cloud, et les exceptions sont désignées spécifiquement.

## Gestion de vos flux

**Voici une liste des actions que vous pouvez effectuer pour gérer vos flux :**

- **Créer des flux :** à partir de la version 2020.4, en tant que Creator, vous pouvez créer des flux directement sur le Web. À partir de la page d’accueil, cliquez sur Créer > Flux ou à partir de la page Explorer, cliquez sur Nouveau > Flux. Pour plus d’informations, consultez [Tableau Prep sur le Web](https://help.tableau.com/current/server-linux/fr-fr/prep_web_auth.htm).
- **Modifier les flux :** depuis la version 2020.4, en tant que Creator, vous pouvez modifier les flux directement sur le Web. Accédez à la liste des flux, sélectionnez Actions et cliquez sur Modifier le flux, ou ouvrez un flux et cliquez sur le bouton Modifier.
    
    Lorsque vous modifiez un flux, vos modifications sont déplacées vers un état de brouillon. Lorsque vous avez terminé, publiez votre flux pour valider vos modifications et créez une nouvelle version du flux. Pour plus d’informations, consultez [Enregistrement automatique et utilisation des brouillons](https://help.tableau.com/current/server-linux/fr-fr/prep_web_auth.htm#autosave).
    
    Vous pouvez modifier la connexion de données à l’aide de l’option de menu Modifier la connexion depuis la vue Connexions, menu Actions (…) de la source de données. La nouvelle connexion est enregistrée et utilisée la prochaine fois que le flux s’exécute dans Tableau Prep Conductor. Par contre, lorsque vous ouvrez le flux pour l’afficher, la connexion d’origine persiste et n’est pas mise à jour tant que vous n’avez pas modifié le flux, mis à jour le connecteur et republié le flux.
    
    Si vous ouvrez, modifiez et republiez le flux sans modifier la connexion d’origine, toutes les modifications de connexion effectuées à l’aide du menu Modifier la connexion sont écrasées et remplacées par la connexion d’origine.
- **Charger des flux** (version 2026.2.4 et versions ultérieures) En tant que Creator, vous pouvez charger un fichier de flux dans Tableau Cloud depuis les pages Accueil ou Explorer, tout comme les classeurs Tableau. L’intégration des informations d’identification n’est pas prise en charge actuellement. Une fois le flux chargé, vous pouvez soit modifier la connexion, soit modifier le flux et le republier avec les informations d’identification intégrées.
    
    Si vous chargez un flux qui envoie des sorties vers un serveur différent, après l’avoir chargé, vous devrez modifier la sortie pour pointer vers le projet correct sur le nouveau serveur avant d’exécuter le flux.
- **Exécuter des flux :** en tant que Creator, vous pouvez exécuter manuellement un flux en plus de créer des tâches de flux planifiées qui s’exécutent à une heure spécifique. Les utilisateurs Explorer (peut publier) peuvent également exécuter des flux si l’administrateur de serveur leur a accordé cette autorisation.
- **Remarque** : Data Management n’est pas nécessaire pour exécuter manuellement les flux, mais vous en aurez besoin si vous souhaitez programmer l’exécution de flux.
- Accédez à la liste des flux, sélectionnez un ou plusieurs flux que vous souhaitez exécuter, sélectionnez Actions puis cliquez sur Exécuter maintenant.
- **Balise :** Les balises sont des mots-clés que vous pouvez créer pour les flux afin de trouver, filtrer et classer le contenu. Les auteurs peuvent ajouter des balises à des flux lorsqu’ils les publient. Mais vous pouvez également ajouter des balises aux classeurs, vues ou sources de données auxquels vous êtes autorisé à accéder et supprimer les balises que vous avez ajoutées. Vous pouvez ajouter une balise à une liste de flux.
    
    Accédez à la liste des flux, sélectionnez un ou plusieurs éléments auxquels ajouter une balise, sélectionnez Actions et cliquez sur Balise. Pour ajouter une balise à un flux spécifique, vous pouvez le faire à partir de la liste des flux comme décrit ci-dessus. Ouvrez le flux, depuis l’onglet Présentation, sélectionnez Actions, puis cliquez sur Balise.
- **Changer de propriétaire :** les administrateurs et les propriétaires de flux peuvent modifier le propriétaire, sur Creator sur leur site. Dans la version 2025.1 et les versions antérieures, ils ne pouvaient modifier le propriétaire que sur eux-mêmes. Pour plus d'informations, consultez [Gérer la propriété du contenu](https://help.tableau.com/current/server-linux/fr-fr/%3Chttps://help.tableau.com/current/online/fr-fr/owner.htm ?>).
- **Autorisations :** vous pouvez définir des autorisations pour les utilisateurs et spécifier s’ils peuvent effectuer des actions de modification, par exemple enregistrer, télécharger, déplacer vers un autre projet et supprimer. En outre, vous pouvez spécifier qui peut afficher et exécuter le flux.
- **Télécharger :** vous pouvez télécharger un flux pour le consulter ou le modifier à l’aide de Tableau Prep Builder. Pour télécharger un flux, vous devez disposer des autorisations de téléchargement. Vous disposez de cette autorisation par défaut si vous êtes le propriétaire, mais vous devrez peut-être l’ajouter pour d’autres utilisateurs.
- **Historique des révisions :** lorsque vous modifiez le flux et que vous le republiez dans le même projet portant le même nom, une nouvelle version du flux est créée. Vous pouvez afficher l’historique de révision en sélectionnant l’historique de révision dans le menu Actions. Les propriétaires de flux disposent d’autorisations pour restaurer une version précédente d’un flux.
- **Déplacer :** vous pouvez déplacer des flux entre des projets. Pour déplacer un flux, les utilisateurs ont besoin de l’autorisation Déplacer. Vous disposerez par défaut de cette autorisation pour les flux que vous possédez, mais vous devrez peut-être l’ajouter pour d’autres utilisateurs.
- **Renommer :** vous pouvez renommer un flux. Pour renommer un flux, les utilisateurs ont besoin de l’autorisation Enregistrer. Vous disposerez par défaut de cette autorisation pour les flux que vous possédez, mais vous devrez peut-être l’ajouter pour d’autres utilisateurs.
- **Supprimer :** vous pouvez supprimer un flux. Pour supprimer un flux, les utilisateurs ont besoin de l’autorisation Supprimer. Vous disposerez par défaut de cette autorisation pour les flux que vous possédez, mais vous devrez peut-être l’ajouter pour d’autres utilisateurs. Depuis la version 2025.3, vous pouvez récupérer les flux supprimés à partir de la corbeille. Pour plus d’informations, consultez [Récupérer les flux supprimés](https://help.tableau.com/current/prep/fr-fr/prep_save_share.htm#recover-deleted-flows).

### Qui peut le faire ?

Administrateur Tableau Server

**Peut effectuer les tâches suivantes sur tous les sites :**

- Créer des flux
- Modifier les flux publiés
- Charger des flux
- Afficher une liste de tous les brouillons de flux
- Exécuter des flux
- Supprimer des flux
- Activer et configurer la corbeille
- Récupérer les flux supprimés
- Télécharger des flux
- Modifier le propriétaire
- Modifier les autorisations
- Modifier le projet
- Ajouter/supprimer des balises
- Modifier la description
- Changer le nom
- Mettre à jour une tâche de flux
- Supprimer une tâche de flux
- Créer une tâche de flux\*
- Gestion des versions\*

\*Certaines conditions supplémentaires s’appliquent à ces actions :

- Pour créer une tâche de flux :
    
    - Une programmation de flux doit être disponible. Dans Tableau Server, seuls les administrateurs de serveur peuvent créer une programmation. Dans Tableau Cloud, les utilisateurs autorisés à planifier des tâches de flux peuvent créer une programmation personnalisée. Pour plus d’informations, consultez [Planifier des tâches de flux](https://help.tableau.com/current/online/fr-fr/prep_conductor_schedule_flow_task.htm).
    - Le flux doit avoir au moins une étape de sortie.
    - La version du flux doit être compatible avec la version de Tableau Server.
- Gestion des versions :
    
    - L’historique des révisions doit être activé sur le site.
    - Le rôle d’utilisateur est autorisé à publier sur le projet.

Administrateur de site Tableau

**Peut effectuer les tâches suivantes pour les flux publiés sur les sites dont il est l’administrateur :**

- Créer des flux
- Modifier les flux publiés
- Charger des flux
- Afficher une liste de tous les brouillons de flux
- Exécuter des flux
- Supprimer des flux
- Activer et configurer la corbeille
- Récupérer les flux supprimés
- Télécharger des flux
- Modifier le propriétaire
- Modifier les autorisations
- Modifier le projet
- Ajouter/supprimer des balises
- Modifier la description
- Changer le nom
- Mettre à jour une tâche de flux
- Supprimer une tâche de flux
- Créer une tâche de flux\*
- Gestion des versions\*

Certaines conditions supplémentaires s’appliquent à ces actions :

- Pour créer une tâche de flux :
    
    - Une programmation de flux doit être disponible. Dans Tableau Server, seuls les administrateurs de serveur peuvent créer une programmation. Dans Tableau Cloud, les utilisateurs autorisés à planifier des tâches de flux peuvent créer une programmation personnalisée. Pour plus d’informations, consultez [Planifier des tâches de flux](https://help.tableau.com/current/online/fr-fr/prep_conductor_schedule_flow_task.htm).
    - Le flux doit avoir au moins une étape de sortie.
    - La version du flux doit être compatible avec la version de Tableau Server.
- Gestion des versions :
    
    - L’historique des révisions doit être activé sur le site.
    - Le rôle d’utilisateur est autorisé à publier sur le projet.

Responsable de projet

**Peut effectuer les tâches suivantes pour les flux publiés sur les projets pour lesquels il possède des autorisations de responsable de projet :**

- Créer des flux
- Modifier les flux publiés
- Charger des flux
- Exécuter des flux
- Supprimer
- Télécharger
- Modifier les autorisations
- Modifier le projet
- Ajouter/supprimer des balises
- Modifier la description
- Changer le nom
- Mettre à jour une tâche de flux
- Supprimer une tâche de flux
- Créer une tâche de flux\*
- Gestion des versions\*

\*Certaines conditions supplémentaires s’appliquent à ces actions :

- Pour créer une tâche de flux :
    
    - Une programmation de flux doit être disponible. Dans Tableau Server, seuls les administrateurs de serveur peuvent créer une programmation. Dans Tableau Cloud, les utilisateurs autorisés à planifier des tâches de flux peuvent créer une programmation personnalisée. Pour plus d’informations, consultez [Planifier des tâches de flux](https://help.tableau.com/current/online/fr-fr/prep_conductor_schedule_flow_task.htm).
    - Le flux doit avoir au moins une étape de sortie.
    - La version du flux doit être compatible avec la version de Tableau Server.
- Gestion des versions :
    
    - L’historique des révisions doit être activé sur le site.
    - Le rôle d’utilisateur est autorisé à publier sur le projet.

Propriétaire du projet

**Peut effectuer les tâches suivantes pour les flux publiés sur les projets qu’il possède :**

- Créer des flux
- Modifier les flux publiés
- Charger des flux
- Exécuter des flux
- Supprimer
- Télécharger
- Modifier les autorisations
- Modifier le projet
- Ajouter/supprimer des balises
- Modifier la description
- Changer le nom
- Mettre à jour une tâche de flux
- Supprimer une tâche de flux
- Créer une tâche de flux\*
- Gestion des versions\*

\* Certaines conditions supplémentaires s’appliquent à ces actions :

- Pour créer une tâche de flux :
    
    - Une programmation de flux doit être disponible. Dans Tableau Server, seuls les administrateurs de serveur peuvent créer une programmation. Dans Tableau Cloud, les utilisateurs autorisés à planifier des tâches de flux peuvent créer une programmation personnalisée. Pour plus d’informations, consultez [Planifier des tâches de flux](https://help.tableau.com/current/online/fr-fr/prep_conductor_schedule_flow_task.htm).
    - Le flux doit avoir au moins une étape de sortie.
    - La version du flux doit être compatible avec la version de Tableau Server.
- Gestion des versions :
    
    - L’historique des révisions doit être activé sur le site.
    - Le rôle d’utilisateur est autorisé à publier sur le projet.

Propriétaire de flux

**Peut effectuer les tâches suivantes pour les flux qu’il possède :**

- Créer des flux
- Modifier le brouillon (flux qu’ils possèdent) et les flux publiés
- Charger des flux
- Exécuter des flux
- Supprimer des flux
- Récupérer les flux supprimés (avec activation de la corbeille par l’administrateur)
- Télécharger des flux
- Modifier le propriétaire
- Modifier les autorisations
- Modifier le projet
- Ajouter/supprimer des balises
- Modifier la description
- Changer le nom
- Mettre à jour une tâche de flux
- Supprimer une tâche de flux
- Créer une tâche de flux\*
- Gestion des versions\*

\*Certaines conditions supplémentaires s’appliquent à ces actions :

- Pour créer une tâche de flux :
    
    - Une programmation de flux doit être disponible. Dans Tableau Server, seuls les administrateurs de serveur peuvent créer une programmation. Dans Tableau Cloud, les utilisateurs autorisés à planifier des tâches de flux peuvent créer une programmation personnalisée. Pour plus d’informations, consultez [Planifier des tâches de flux](https://help.tableau.com/current/online/fr-fr/prep_conductor_schedule_flow_task.htm).
    - Le flux doit avoir au moins une étape de sortie.
    - La version du flux doit être compatible avec la version de Tableau Server.
- Gestion des versions :
    
    - L’historique des révisions doit être activé sur le site.
    - Le rôle d’utilisateur est autorisé à publier sur le projet.

Utilisateur avec licence Creator

**Peut effectuer les tâches suivantes :**

- Créer des flux
- Modifier le brouillon (flux qu’ils possèdent) et les flux publiés
- Charger des flux
- Exécuter des flux (avec des autorisations d’exécution de flux)
- Supprimer (avec autorisations de suppression)
- Récupérer les flux supprimés (avec activation de la corbeille par l’administrateur)
- Télécharger (avec autorisations Télécharger ou Enregistrer sous, et autorisations de lecture)
- Modifier les autorisations (avec autorisations de modification)
- Modifier le projet (avec autorisations de déplacement et d’écriture sur le projet de destination)
- Ajouter/Supprimer des balises (avec autorisations de lecture)
- Modifier la description (avec autorisations d’enregistrement)
- Modifier le nom (avec autorisations d’enregistrement)
- Mettre à jour une tâche de flux (avec autorisations d’exécution)
- Supprimer une tâche de flux (avec autorisations d’exécution)
- Créer une tâche de flux\* (avec autorisations d’exécution)
- Gestion des versions\* (avec autorisations d’affichage, de lecture, d’enregistrement, de téléchargement)

\* Certaines conditions supplémentaires s’appliquent à ces actions :

- Pour créer une tâche de flux :
    
    - Une programmation de flux doit être disponible. Dans Tableau Server, seuls les administrateurs de serveur peuvent créer une programmation. Dans Tableau Cloud, les utilisateurs autorisés à planifier des tâches de flux peuvent créer une programmation personnalisée. Pour plus d’informations, consultez [Planifier des tâches de flux](https://help.tableau.com/current/online/fr-fr/prep_conductor_schedule_flow_task.htm).
    - Le flux doit avoir au moins une étape de sortie.
    - La version du flux doit être compatible avec la version de Tableau Server.
- Gestion des versions :
    
    - L’historique des révisions doit être activé sur le site.
    - Le rôle d’utilisateur est autorisé à publier sur le projet.

Utilisateur avec licence Explorer

**Peut effectuer les tâches suivantes :**

**Remarque** : à partir de la version 2020.4, les utilisateurs de licence Explorer ne peuvent plus exécuter de flux sur Tableau Server, même si l’administrateur de serveur leur attribue les autorisations Exécuter le flux : Autorisé .

- Les utilisateurs titulaires d’une licence Explorer (peut publier) avec l’autorisation Exécuter un flux : Autorisé peuvent exécuter des flux sur Tableau Server et Tableau Cloud.
- Supprimer (avec autorisations de suppression)
- Récupérer les flux supprimés (avec les autorisations Explorer (peut publier) et l’activation de la corbeille par l’administrateur)
- Télécharger (avec autorisations Télécharger ou Enregistrer sous, et autorisations de lecture)
- Modifier les autorisations (avec autorisations de modification)
- Modifier le projet (avec autorisations de déplacement et d’écriture sur le projet de destination)
- Ajouter/Supprimer des balises (avec autorisations de lecture)
- Modifier la description (avec autorisations d’enregistrement)
- Modifier le nom (avec autorisations d’enregistrement)
- Mettre à jour une tâche de flux (avec autorisations d’exécution)
- Supprimer une tâche de flux (avec autorisations d’exécution)
- Créer une tâche de flux\* (avec autorisations d’exécution)
- Gestion des versions\* (avec autorisations d’affichage, de lecture, d’enregistrement, de téléchargement)

\*Certaines conditions supplémentaires s’appliquent à ces actions :

- Pour créer une tâche de flux :
    
    - Une programmation de flux doit être disponible. Dans Tableau Server, seuls les administrateurs de serveur peuvent créer une programmation. Dans Tableau Cloud, les utilisateurs autorisés à planifier des tâches de flux peuvent créer une programmation personnalisée. Pour plus d’informations, consultez [Planifier des tâches de flux](https://help.tableau.com/current/online/fr-fr/prep_conductor_schedule_flow_task.htm).
    - Le flux doit avoir au moins une étape de sortie.
    - La version du flux doit être compatible avec la version de Tableau Server.
- Gestion des versions :
    
    - L’historique des révisions doit être activé sur le site.
    - Le rôle d’utilisateur est autorisé à publier sur le projet.

Utilisateur avec licence Viewer

Les utilisateurs avec licence Viewer ne peuvent pas gérer les flux, mais ils peuvent afficher le flux et les différentes versions du flux.

Pour plus d’informations sur les fonctionnalités complètes que vous pouvez définir sur les flux, consultez [Fonctionnalités d’autorisation](https://help.tableau.com/current/server/fr-fr/permissions.htm).