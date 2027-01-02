---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fc9c1adb9f7e8883b596628ebace86fda557673c4fd36158ab0597234210b5c0
title: Gérer un flux
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/prep_conductor_manage_flow.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/prep_conductor_manage_flow.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6fe4fd69bebdcc750d0221c3a279a4940759881e56372c26a0a2aa882f7c6137
description: Manage published flows on Tableau Server or Tableau Cloud.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Passer au contenu principal](#main-content)

# Gérer un flux

Une fois que vous avez publié un flux sur Tableau Server ou Tableau Cloud, vous pouvez gérer vos flux et y apporter les modifications nécessaires. Cette rubrique décrit les différentes actions que vous pouvez effectuer pour gérer vos flux.

**Remarque :** le contenu de cette rubrique s’applique à la fois à Tableau Server et à Tableau Cloud, les exceptions sont signalées spécifiquement.

## Gestion de vos flux

**Voici une liste d’actions que vous pouvez effectuer pour gérer vos flux :**

- **Créer des flux :** à partir de la version 2020.4, avec un rôle Creator, vous pouvez créer des flux directement sur le Web. Depuis la page d’accueil, cliquez sur Créer > Flux ou depuis la page Explorer, cliquez sur Nouveau > Flux. Pour plus d’informations, consultez [Tableau Prep sur le Web](https://help.tableau.com/current/server-linux/fr-ca/prep_web_auth.htm).
- **Modifier les flux :** à partir de la version 2020.4, avec le rôle Creator, vous pouvez modifier les flux directement sur le Web. Accédez à la liste des flux, sélectionnez Actions et cliquez sur Modifier le flux, ou ouvrez un flux et cliquez sur le bouton Modifier.
    
    Lorsque vous modifiez un flux, vos modifications passent à l’état de brouillon. Lorsque vous avez terminé, publiez votre flux pour valider vos modifications et créer une nouvelle version du flux. Pour plus d’informations, consultez [Enregistrement automatique et utilisation des brouillons](https://help.tableau.com/current/server-linux/fr-ca/prep_web_auth.htm#autosave).
    
    Vous pouvez modifier la connexion de données à l’aide de l’option de menu Modifier la connexion à partir de la vue Connexions, et du menu Actions (…) de la source de données. La nouvelle connexion est enregistrée et utilisée la prochaine fois que le flux s’exécute dans Tableau Prep Conductor. Cependant, lorsque vous ouvrez le flux pour l’afficher, la connexion d’origine persiste et ne sera pas mise à jour tant que vous n’aurez pas modifié le flux, mis à jour le connecteur et republié le flux.
    
    Si vous ouvrez, modifiez et republiez le flux sans modifier la connexion d’origine, toutes les modifications de connexion effectuées à l’aide du menu Modifier la connexion seront écrasées et remplacées par la connexion d’origine.
- **Téléverser des flux** (version 2026.2.4 et versions ultérieures) En tant qu’utilisateur Creator, vous pouvez téléverser un fichier de flux dans Tableau Cloud depuis les pages d’accueil ou d’exploration, tout comme les classeurs Tableau. L’intégration des identifiants n’est pas prise en charge actuellement. Une fois le flux téléversé, vous pouvez modifier la connexion ou le flux, puis le republier avec les identifiants intégrés.
    
    Si vous téléversez un flux dont la sortie est dirigée vers un autre serveur, vous devez, après le téléversement, modifier la sortie pour qu’elle pointe vers le projet approprié sur le nouveau serveur avant d’exécuter le flux.
- **Exécuter des flux :** En tant que Creator, vous pouvez exécuter manuellement un flux en plus de créer des tâches de flux planifiées qui s’exécutent à une heure précise. Les utilisateurs Explorer (peut publier) peuvent également exécuter des flux si l’administrateur de serveur leur a accordé cette autorisation.
- **Remarque :** Gestion des données n’est pas nécessaire pour exécuter manuellement les flux, mais est requis pour planifier l’exécution des flux.
- Accédez à la liste des flux, sélectionnez un ou plusieurs flux que vous souhaitez exécuter, sélectionnez Actions et cliquez sur Exécuter maintenant.
- **Balise :** les balises sont des mots-clés que vous pouvez créer pour les flux afin de vous aider à rechercher, filtrer et catégoriser le contenu. Les auteurs peuvent ajouter des balises aux flux lorsqu’ils les publient. Mais vous pouvez également ajouter des balises à n’importe quel classeur, vue ou source de données auquel vous avez accès et vous pouvez supprimer toutes les balises que vous avez ajoutées. Vous pouvez ajouter une balise à une liste de flux.
    
    Accédez à la liste des flux, sélectionnez un ou plusieurs éléments que vous souhaitez baliser, sélectionnez Actions et cliquez sur Balise. Pour ajouter une balise à un flux spécifique, vous pouvez le faire à partir de la liste des flux comme décrit ci-dessus. Ouvrez le flux, dans l’onglet Présentation, sélectionnez Actions et cliquez sur Balise.
- **Changer de propriétaire :** les administrateurs et les propriétaires de flux peuvent transférer la propriété à tout Creator de leur site. Dans la version 2025.1 et les versions antérieures, ils ne pouvaient transférer la propriété qu’à leur propre compte. Pour plus d’informations, consultez [Gérer la propriété du contenu](https://help.tableau.com/current/online/fr-ca/owner.htm?).
- **Autorisations :** vous pouvez définir des autorisations pour les utilisateurs et spécifier si ces derniers peuvent effectuer des actions de modification telles que l’enregistrement, le téléchargement, le déplacement vers un autre projet et la suppression. En outre, vous pouvez spécifier qui peut afficher et exécuter le flux.
- **Télécharger :** vous pouvez télécharger un flux pour l’afficher ou le modifier à l’aide de Tableau Prep Builder. Pour télécharger un flux, vous avez besoin d’autorisations de téléchargement. Vous possédez cette autorisation par défaut si vous êtes le propriétaire, par contre il vous faudra peut-être l’ajouter pour d’autres utilisateurs.
- **Historique des révisions :** lorsque vous apportez une modification au flux et que vous le republiez dans le même projet sous le même nom, une nouvelle version du flux est créée. Vous pouvez afficher l’historique des révisions en sélectionnant cet historique dans le menu des actions. Les propriétaires de flux sont autorisés à restaurer une version précédente d’un flux.
- **Déplacer :** vous pouvez déplacer des flux entre projets. Pour déplacer un flux, les utilisateurs doivent disposer de l’autorisation Déplacer. Vous possédez cette autorisation par défaut pour les flux que vous possédez, par contre il vous faudra peut-être l’ajouter pour d’autres utilisateurs.
- **Renommer :** vous pouvez renommer un flux. Pour renommer un flux, les utilisateurs ont besoin de l’autorisation Enregistrer. Vous possédez cette autorisation par défaut pour les flux que vous possédez, par contre il vous faudra peut-être l’ajouter pour d’autres utilisateurs.
- **Supprimer :** vous pouvez supprimer un flux. Pour supprimer un flux, les utilisateurs ont besoin de l’autorisation Supprimer. Vous possédez cette autorisation par défaut pour les flux que vous possédez, par contre il vous faudra peut-être l’ajouter pour d’autres utilisateurs. À partir de la version 2025.3, vous pouvez récupérer les flux supprimés qui se trouvent dans la corbeille. Pour plus d’informations, consultez [Récupérer les flux supprimés](https://help.tableau.com/current/prep/fr-ca/prep_save_share.htm#recover-deleted-flows).

### Qui peut le faire?

Administrateur de Tableau Server

**Peut effectuer les tâches suivantes sur tous les sites :**

- Créer des flux
- Modifier des flux publiés
- Téléverser des flux
- Afficher une liste de tous les brouillons de flux
- Exécuter des flux
- Supprimer des flux
- Activer et configurer la corbeille
- Récupérer les flux supprimés
- Télécharger des flux
- Changer de propriétaire
- Modifier les autorisations
- Changer de projet
- Ajouter/supprimer des balises
- Modifier la description
- Changer de nom
- Mettre à jour une tâche de flux
- Supprimer une tâche de flux
- Créer une tâche de flux\*
- Gestion des versions\*

\*Certaines conditions supplémentaires s’appliquent à ces actions :

- Pour créer une tâche de flux :
    
    - Une programmation de flux doit être disponible. Dans Tableau Server, seuls les administrateurs de serveur peuvent créer une programmation. Dans Tableau Cloud, les utilisateurs autorisés à programmer des tâches de flux peuvent créer une programmation personnalisée. Pour en savoir plus, consultez [Programmer des tâches de flux](https://help.tableau.com/current/online/fr-ca/prep_conductor_schedule_flow_task.htm).
    - Le flux doit comporter au moins une étape de sortie.
    - La version du flux doit être compatible avec la version de Tableau Server.
- Gestion des versions :
    
    - L’historique des révisions doit être activé sur le site.
    - Le rôle d’utilisateur est autorisé à publier dans le projet.

Administrateur de site Tableau

**Peut effectuer les tâches suivantes sur les flux publiés sur les sites dont il est l’administrateur de site :**

- Créer des flux
- Modifier des flux publiés
- Téléverser des flux
- Afficher une liste de tous les brouillons de flux
- Exécuter des flux
- Supprimer des flux
- Activer et configurer la corbeille
- Récupérer les flux supprimés
- Télécharger des flux
- Changer de propriétaire
- Modifier les autorisations
- Changer de projet
- Ajouter/supprimer des balises
- Modifier la description
- Changer de nom
- Mettre à jour une tâche de flux
- Supprimer une tâche de flux
- Créer une tâche de flux\*
- Gestion des versions\*

Certaines conditions supplémentaires s’appliquent à ces actions :

- Pour créer une tâche de flux :
    
    - Une programmation de flux doit être disponible. Dans Tableau Server, seuls les administrateurs de serveur peuvent créer une programmation. Dans Tableau Cloud, les utilisateurs autorisés à programmer des tâches de flux peuvent créer une programmation personnalisée. Pour en savoir plus, consultez [Programmer des tâches de flux](https://help.tableau.com/current/online/fr-ca/prep_conductor_schedule_flow_task.htm).
    - Le flux doit comporter au moins une étape de sortie.
    - La version du flux doit être compatible avec la version de Tableau Server.
- Gestion des versions :
    
    - L’historique des révisions doit être activé sur le site.
    - Le rôle d’utilisateur est autorisé à publier dans le projet.

Responsable de projet

**Peut effectuer les tâches suivantes sur les flux publiés dans les projets pour lesquels il disposent d’autorisations de chef de projet :**

- Créer des flux
- Modifier des flux publiés
- Téléverser des flux
- Exécuter des flux
- Supprimer
- Télécharger
- Modifier les autorisations
- Changer de projet
- Ajouter/supprimer des balises
- Modifier la description
- Changer de nom
- Mettre à jour une tâche de flux
- Supprimer une tâche de flux
- Créer une tâche de flux\*
- Gestion des versions\*

\*Certaines conditions supplémentaires s’appliquent à ces actions :

- Pour créer une tâche de flux :
    
    - Une programmation de flux doit être disponible. Dans Tableau Server, seuls les administrateurs de serveur peuvent créer une programmation. Dans Tableau Cloud, les utilisateurs autorisés à programmer des tâches de flux peuvent créer une programmation personnalisée. Pour en savoir plus, consultez [Programmer des tâches de flux](https://help.tableau.com/current/online/fr-ca/prep_conductor_schedule_flow_task.htm).
    - Le flux doit comporter au moins une étape de sortie.
    - La version du flux doit être compatible avec la version de Tableau Server.
- Gestion des versions :
    
    - L’historique des révisions doit être activé sur le site.
    - Le rôle d’utilisateur est autorisé à publier dans le projet.

Propriétaire du projet

**Peut effectuer les tâches suivantes sur les flux publiés dans les projets dont il est propriétaire :**

- Créer des flux
- Modifier des flux publiés
- Téléverser des flux
- Exécuter des flux
- Supprimer
- Télécharger
- Modifier les autorisations
- Changer de projet
- Ajouter/supprimer des balises
- Modifier la description
- Changer de nom
- Mettre à jour une tâche de flux
- Supprimer une tâche de flux
- Créer une tâche de flux\*
- Gestion des versions\*

\* Certaines conditions supplémentaires s’appliquent à ces actions :

- Pour créer une tâche de flux :
    
    - Une programmation de flux doit être disponible. Dans Tableau Server, seuls les administrateurs de serveur peuvent créer une programmation. Dans Tableau Cloud, les utilisateurs autorisés à programmer des tâches de flux peuvent créer une programmation personnalisée. Pour en savoir plus, consultez [Programmer des tâches de flux](https://help.tableau.com/current/online/fr-ca/prep_conductor_schedule_flow_task.htm).
    - Le flux doit comporter au moins une étape de sortie.
    - La version du flux doit être compatible avec la version de Tableau Server.
- Gestion des versions :
    
    - L’historique des révisions doit être activé sur le site.
    - Le rôle d’utilisateur est autorisé à publier dans le projet.

Propriétaire de flux

**Peut effectuer les tâches suivantes sur les flux dont il est propriétaires :**

- Créer des flux
- Modifier le brouillon (flux dont il est propriétaire) et les flux publiés
- Téléverser des flux
- Exécuter des flux
- Supprimer des flux
- Récupérer les flux supprimés (avec la corbeille activée par l’administrateur)
- Télécharger des flux
- Changer de propriétaire
- Modifier les autorisations
- Changer de projet
- Ajouter/supprimer des balises
- Modifier la description
- Changer de nom
- Mettre à jour une tâche de flux
- Supprimer une tâche de flux
- Créer une tâche de flux\*
- Gestion des versions\*

\*Certaines conditions supplémentaires s’appliquent à ces actions :

- Pour créer une tâche de flux :
    
    - Une programmation de flux doit être disponible. Dans Tableau Server, seuls les administrateurs de serveur peuvent créer une programmation. Dans Tableau Cloud, les utilisateurs autorisés à programmer des tâches de flux peuvent créer une programmation personnalisée. Pour en savoir plus, consultez [Programmer des tâches de flux](https://help.tableau.com/current/online/fr-ca/prep_conductor_schedule_flow_task.htm).
    - Le flux doit comporter au moins une étape de sortie.
    - La version du flux doit être compatible avec la version de Tableau Server.
- Gestion des versions :
    
    - L’historique des révisions doit être activé sur le site.
    - Le rôle d’utilisateur est autorisé à publier dans le projet.

Utilisateur disposant d’une licence Creator

**Peut effectuer les tâches suivantes :**

- Créer des flux
- Modifier le brouillon (flux dont il est propriétaire) et les flux publiés
- Téléverser des flux
- Exécuter des flux (avec les autorisations d’exécution de flux)
- Supprimer (avec autorisations de suppression)
- Récupérer les flux supprimés (avec la corbeille activée par l’administrateur)
- Télécharger (avec autorisations de téléchargement ou Enregistrer sous et autorisations de lecture)
- Modifier les autorisations (avecles autorisations de modification)
- Changer de projet (avec des autorisations de déplacement et des autorisations d’écriture sur le projet de destination)
- Ajouter/supprimer des balises (avec autorisations de lecture)
- Modifier la description (avec autorisations d’enregistrement)
- Modifier le nom (avec autorisations d’enregistrement)
- Tâche de mise à jour de flux (avec autorisations d’exécution)
- Supprimer une tâche de flux (avec autorisations d’exécution)
- Créer une tâche de flux\* (avec autorisations d’exécution)
- Gestion des versions\* (avec autorisations d’affichage, de lecture, d’enregistrement sous et de téléchargement)

\* Certaines conditions supplémentaires s’appliquent à ces actions :

- Pour créer une tâche de flux :
    
    - Une programmation de flux doit être disponible. Dans Tableau Server, seuls les administrateurs de serveur peuvent créer une programmation. Dans Tableau Cloud, les utilisateurs autorisés à programmer des tâches de flux peuvent créer une programmation personnalisée. Pour en savoir plus, consultez [Programmer des tâches de flux](https://help.tableau.com/current/online/fr-ca/prep_conductor_schedule_flow_task.htm).
    - Le flux doit comporter au moins une étape de sortie.
    - La version du flux doit être compatible avec la version de Tableau Server.
- Gestion des versions :
    
    - L’historique des révisions doit être activé sur le site.
    - Le rôle d’utilisateur est autorisé à publier dans le projet.

Utilisateur disposant d’une licence Explorer

**Peut effectuer les tâches suivantes :**

**Remarque** : Depuis la version 2020.4, les utilisateurs disposant d’une licence Explorer ne peuvent plus exécuter des flux sur Tableau Server, même si l’administrateur de serveur leur attribue l’autorisation Exécuter un flux : autorisé.

- Les utilisateurs disposant d’une licence Explorer (peut publier) avec l’autorisation Exécuter un flux : autorisé peuvent exécuter des flux sur Tableau Server et Tableau Cloud.
- Supprimer (avec autorisations de suppression)
- Récupérer les flux supprimés (avec les autorisations de l’Explorer (peut publier) et la corbeille activée par l’administrateur)
- Télécharger (avec autorisations de téléchargement ou Enregistrer sous et autorisations de lecture)
- Modifier les autorisations (avecles autorisations de modification)
- Changer de projet (avec autorisations de déplacement et d’écriture sur le projet de destination)
- Ajouter/supprimer des balises (avec autorisations de lecture)
- Modifier la description (avec autorisations d’enregistrement)
- Modifier le nom (avec autorisations d’enregistrement)
- Tâche de mise à jour de flux (avec autorisations d’exécution)
- Supprimer une tâche de flux (avec autorisations d’exécution)
- Créer une tâche de flux\* (avec autorisations d’exécution)
- Gestion des versions\* (avec autorisations d’affichage, de lecture, d’enregistrement sous et de téléchargement)

\*Certaines conditions supplémentaires s’appliquent à ces actions :

- Pour créer une tâche de flux :
    
    - Une programmation de flux doit être disponible. Dans Tableau Server, seuls les administrateurs de serveur peuvent créer une programmation. Dans Tableau Cloud, les utilisateurs autorisés à programmer des tâches de flux peuvent créer une programmation personnalisée. Pour en savoir plus, consultez [Programmer des tâches de flux](https://help.tableau.com/current/online/fr-ca/prep_conductor_schedule_flow_task.htm).
    - Le flux doit comporter au moins une étape de sortie.
    - La version du flux doit être compatible avec la version de Tableau Server.
- Gestion des versions :
    
    - L’historique des révisions doit être activé sur le site.
    - Le rôle d’utilisateur est autorisé à publier dans le projet.

Utilisateur disposant d’une licence Viewer

Les visualiseurs ne peuvent pas gérer les flux, ils peuvent toutefois visualiser le flux et les différentes versions du flux.

Pour plus d’informations sur les fonctionnalités complètes que vous pouvez définir sur les flux, consultez [Autorisations](https://help.tableau.com/current/server/fr-ca/permissions.htm).