---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 14a7b9902c0a05480435055ebd0fdb2c01d1b9b74d724fd3a1d26f704fc39bb3
title: "Configuration d’une connexion privée sortante : Tableau Cloud"
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/private_connect_setup_tableau_cloud.md
canonical_url: https://help.tableau.com/current/online/fr-fr/private_connect_setup_tableau_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1ba4af835197a4533518008eafc2719524bcac9a86847f2c2ad76d1aceee97ab
description: Create, assign, edit, and delete private connections in Tableau Cloud Manager.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Configuration d’une connexion privée sortante : Tableau Cloud

Les administrateurs Cloud peuvent créer, modifier et supprimer des connexions privées dans Tableau Cloud Manager (TCM). Ils attribuent également des connexions privées aux sites et peuvent fournir des informations de connexion aux utilisateurs de type Creator et aux groupes qui les prennent en charge.

## Conditions préalables

- **Le service de point de terminaison AWS et le fournisseur de données hébergées par AWS doivent être configurés.** Pour plus d’informations sur la configuration d’AWS et du fournisseur de données hébergées par AWS, consultez les rubriques [Configuration d’une connexion privée sortante : AWS](https://help.tableau.com/current/online/fr-fr/private_connect_setup_aws.htm).
- **Vous êtes un administrateur cloud** capable d’utiliser Tableau Cloud Manager (TCM).
- **L’onglet Connexion privée s’affiche dans les paramètres TCM.** L’onglet Connexion privée s’affiche lorsque vous utilisez Tableau Cloud avec une édition de licence Enterprise ou Tableau+, et que vous avez au moins une licence complémentaire de point de terminaison Connexion privée.
- **TCM indique la capacité de connexion privée disponible.** Au-dessus de la table des connexions privées, la capacité est représentée sous la forme X/Y, où X correspond au nombre actuel de connexions privées et Y au nombre maximum. S’il n’y a pas de capacité disponible, supprimez une connexion privée ou discutez avec votre gestionnaire de compte Tableau pour augmenter la capacité.
- **Vous connaissez le nom du service de point de terminaison AWS.** Le nom du service de point de terminaison commence par « com.amazonaws.vpce » et se présente comme suit : `com.amazonaws.vpce.us-west-1.vpce-svc-0123456789abcdef0`. Il se peut que vous obteniez le nom du service de point de terminaison ou que vous deviez faire appel à un tiers qui l’obtiendra pour vous. Cela dépend du fournisseur de données. Pour plus d’informations, consultez les rubriques sous [Configuration d’une connexion privée sortante : AWS](https://help.tableau.com/current/online/fr-fr/private_connect_setup_aws.htm).
- **Vous connaissez les allocations ou les exigences relatives à la connexion avec une adresse personnalisée.** Pour plus d’informations, consultez les rubriques sous [Configuration d’une connexion privée sortante : AWS](https://help.tableau.com/current/online/fr-fr/private_connect_setup_aws.htm).

### Créer une connexion privée

1. Connectez-vous à Tableau Cloud Manager (TCM).
2. Allez à Paramètres.
3. Sélectionnez l’onglet Connexion privée.
4. Sélectionnez Créer.

Dans la boîte de dialogue de création Connexion privée :

1. Entrez un Nom. Les administrateurs cloud et les administrateurs de site peuvent voir le nom de la connexion privée. Cela n’a pas d’effet fonctionnel sur la connexion privée, mais peut aider les administrateurs à distinguer cette connexion privée des autres.
2. Vous pouvez aussi entrer une Description. Les administrateurs cloud et les administrateurs de site peuvent voir la description de la connexion privée. Cela n’a pas d’effet fonctionnel sur la connexion privée, mais peut aider les administrateurs à distinguer une connexion privée d’une autre.
3. Sélectionnez une Région. Sélectionnez la région de votre site Tableau Cloud. La région correspond également à l’ARN IAM autorisé en tant que principal sur le service de point de terminaison AWS. Pour les connexions privées à Athena, Heroku Postgres ou Teradata Vantage Cloud, votre site Tableau Cloud et le fournisseur de données hébergé par AWS doivent se trouver dans la même région AWS. Pour une table qui inclut des pods Tableau Cloud et les régions associées, consultez [Adresses IP pour Tableau Cloud](https://help.tableau.com/current/online/fr-fr/to_keep_data_fresh.htm#ip-addresses-for-tableau-cloud).
4. Entrez le Nom du service de point de terminaison d’AWS. Le nom du service de point de terminaison commence par « com.amazonaws.vpce ».
5. Si le service de point de terminaison l’exige ou l’autorise, entrez l’Adresse personnalisée du service de point de terminaison. Le groupe qui administre le service de point de terminaison AWS peut vous aider à déterminer si vous avez besoin de l’option d’adresse personnalisée dans ce champ.
6. Sélectionnez Créer pour créer la connexion privée.

![La boîte de dialogue Créer une connexion privée](/tableau/current/fr-fr/online/fr-fr/Img/private_connect_create_private_connection.png)

La nouvelle connexion privée est ajoutée à la table des connexions privées et commence à l’état Allocating.

## État de la connexion privée

Sélectionnez Synchroniser dans le menu Actions (...) de la connexion privée pour rechercher les mises à jour de l’état de la connexion privée.

<table class="table--plain"><colgroup><col><col><col></colgroup><tbody><tr><td><strong>État</strong></td><td><strong>Description</strong></td><td><strong>Étapes suivantes</strong></td></tr><tr><td>Allocating</td><td>La mise en service de la connexion privée est en cours. Il s’agit d’un état en attente qui se conclut par un succès ou un échec.</td><td>Sélectionnez <span class="uicontrol">Synchroniser</span> dans le menu <span class="uicontrol">Actions</span> (...) pour vérifier l’état mis à jour toutes les quelques minutes jusqu’à ce que l’état change. Si l’état ne change jamais par rapport Allocating, vérifiez que votre site Tableau Cloud et le service de point de terminaison se trouvent dans la même zone AWS.</td></tr><tr><td>PendingAcceptance</td><td>La mise en service est en attente car la connexion privée doit être acceptée par le service de point de terminaison dans AWS.</td><td>Acceptez la connexion dans AWS. Si vous préférez, configurez le service de point de terminaison dans AWS afin qu’il ne nécessite pas d’acceptation.</td></tr><tr><td>RejectedRemotely</td><td>La connexion privée a été rejetée par le service de point de terminaison dans AWS. Il s’agit d’un état d’erreur.</td><td>Assurez-vous que le service du point de terminaison est configuré pour autoriser les connexions depuis Tableau Cloud. Vérifiez que l’ARN IAM est un principal autorisé sur le service de point de terminaison AWS.</td></tr><tr><td>Ready</td><td>La mise en service est terminée et la connexion privée peut être attribuée à des sites.</td><td>Sélectionnez <span class="uicontrol">Affecter à des sites</span> dans le menu <span class="uicontrol">Actions</span> (...) pour attribuer la connexion privée à des sites. Une fois qu’une connexion privée est attribuée à un site, les administrateurs du site peuvent la voir dans l’onglet <span class="uicontrol">Connexion privée</span> des paramètres du site, et les utilisateurs de type Creator peuvent l’utiliser pour créer du contenu.</td></tr><tr><td>Inactive</td><td>La connexion privée est configurée mais inactive. Après 30 jours d’état Inactive, la connexion privée est supprimée.</td><td>Supprimez la connexion privée si elle n’est pas utilisée, ou résolvez la raison de l’état Inactive.</td></tr></tbody></table>

![Table des connexions privées d’un administrateur cloud](/tableau/current/fr-fr/online/fr-fr/Img/private_connect_cloud_admin_private_connection_table.png)

## Attribuer une connexion privée à des sites

Une fois dans l’état Ready, une connexion privée peut être attribuée à des sites. Une fois qu’une connexion privée est attribuée à un site, les administrateurs de site peuvent la voir dans l’onglet Connexion privée des paramètres du site, et les utilisateurs de type Creator peuvent l’utiliser pour créer des classeurs et des sources de données. Le trafic de données utilisant une connexion privée ne transite jamais par l’Internet public.

Pour attribuer une connexion privée à des sites :

1. Recherchez la connexion privée dans la liste des connexions privées.
2. Sélectionnez Affecter à des sites dans le menu Actions (...).
3. Sélectionnez ou désélectionnez des sites pour modifier l’attribution de la connexion privée. Vous pouvez rechercher des sites à l’aide de la barre de recherche ou cocher la case dans l’en-tête du tableau pour sélectionner ou désélectionner tous les sites. Le nombre dans le bouton Enregistrer l’affectation indique le nombre total de sites auxquels la connexion privée sera affectée.
4. Sélectionnez Enregistrer l’affectation.

## Modifier la description de la connexion privée

Pour modifier la description d’une connexion privée :

1. Recherchez la connexion privée dans la liste des connexions privées.
2. Sélectionnez Modifier la description dans le menu Actions (...).
3. Modifiez la description.
4. Sélectionnez Enregistrer.

La description n’a pas d’effet fonctionnel sur la connexion privée, mais peut aider les administrateurs à distinguer une connexion privée d’une autre.

## Supprimer une connexion privée

Pour supprimer une connexion privée :

1. Recherchez la connexion privée dans la liste des connexions privées.
2. Sélectionnez Supprimer dans le menu Actions (...).
3. Sélectionnez Supprimer dans la boîte de dialogue **Supprimer la connexion privée**.

Vous ne pouvez pas annuler cette action. Une fois la connexion privée supprimée, les classeurs et les sources de données utilisant la connexion privée cessent de fonctionner. De plus, étant donné qu’une adresse de connexion unique est attribuée à chaque connexion privée au moment de sa création, la recréation de la connexion privée ne résoudra pas les classeurs et sources de données interrompus. Toutefois, si la connexion privée supprimée et la connexion privée recréée utilisent toutes deux une adresse personnalisée et que ces adresses sont identiques, les classeurs et les sources de données continueront de fonctionner après la suppression et la recréation de la connexion privée.