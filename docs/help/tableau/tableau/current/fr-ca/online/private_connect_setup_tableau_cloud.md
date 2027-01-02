---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cff26b2aa5c6507c2a54f18b53173e40722408acb469450b44a8c67446f4d55f
title: "Configuration de la connexion privée sortante : Tableau Cloud"
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/private_connect_setup_tableau_cloud.md
canonical_url: https://help.tableau.com/current/online/fr-ca/private_connect_setup_tableau_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f7b61f98d6ef82f6e6f85657332f59383e5805755acecc95e3a2e79eea30d9c9
description: Create, assign, edit, and delete private connections in Tableau Cloud Manager.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Configuration de la connexion privée sortante : Tableau Cloud

Les administrateurs Cloud créent, modifient et suppriment des connexions privées dans Tableau Cloud Manager (TCM). Ils affectent également des connexions privées aux sites et peuvent fournir des informations de connexion aux créateurs et aux groupes qui les prennent en charge.

## Conditions préalables

- **Le service du point de terminaison AWS et le fournisseur de données hébergées par AWS sont configurés.** Pour plus d’informations sur la configuration d’AWS et du fournisseur de données hébergé par AWS, consultez les rubriques [Configuration de la connexion privée sortante : AWS](https://help.tableau.com/current/online/fr-ca/private_connect_setup_aws.htm).
- **Vous êtes un administrateur Cloud** capable d’utiliser Tableau Cloud Manager (TCM).
- **L’onglet Connexion privée s’affiche dans les paramètres TCM.** L’onglet Connexion privée s’affiche lorsque vous disposez de Tableau Cloud avec une édition sous licence Enterprise ou Tableau+, et que vous avez au moins une licence complémentaire de point de terminaison Connexion privée.
- **TCM indique la capacité de connexions privées disponible.** Au-dessus de la table de connexions privées, la capacité est affichée sous la forme X/Y, où X représentant le nombre actuel de connexions privées et Y le nombre maximum. Si la capacité est épuisée, supprimez une connexion privée ou contactez votre gestionnaire de compte Tableau pour augmenter la capacité.
- **Vous connaissez le nom de service du point de terminaison AWS.** Le nom de service du point de terminaison commence par « com.amazonaws.vpce » et se présente comme suit : `com.amazonaws.vpce.us-west-1.vpce-svc-0123456789abcdef0`. Vous pourrez peut-être obtenir le nom de service du point de terminaison par vous-même, ou devoir faire appel à un tiers pour l’obtenir. Cela dépend du fournisseur de données. Pour plus d’informations, consultez les rubriques sous [Configuration de la connexion privée sortante : AWS](https://help.tableau.com/current/online/fr-ca/private_connect_setup_aws.htm).
- **Vous connaissez les autorisations ou les exigences relatives à la connexion avec une adresse personnalisée.** Pour plus d’informations, consultez les rubriques sous [Configuration de la connexion privée sortante : AWS](https://help.tableau.com/current/online/fr-ca/private_connect_setup_aws.htm).

### Créer une connexion privée

1. Connectez-vous à Tableau Cloud Manager (TCM).
2. Accédez aux Paramètres.
3. Sélectionnez l’onglet Connexion privée.
4. Sélectionnez Créer.

Dans la boîte de dialogue Création d’une connexion privée :

1. Entrez un nom. Les administrateurs Cloud et les administrateurs de site peuvent consulter le nom de la connexion privée. Cela n’a aucun effet fonctionnel sur la connexion privée, mais peut aider les administrateurs à distinguer cette connexion privée des autres.
2. Vous pouvez aussi entrer une Description. Les administrateurs Cloud et les administrateurs de site peuvent afficher la description de la connexion privée. Cela n’a aucun effet fonctionnel sur la connexion privée, mais peut aider les administrateurs à distinguer les différentes connexions privées.
3. Sélectionnez une Zone géographique. Sélectionnez la zone géographique de votre site Tableau Cloud. La zone géographique correspond également à l’ARN IAM autorisé comme principal sur le service du point de terminaison AWS. Pour les connexions privées à Athena, Heroku Postgres ou Teradata Vantage Cloud, votre site Tableau Cloud et le fournisseur de données hébergées par AWS doivent partager la même zone géographique AWS. Pour une table comprenant les pods Tableau Cloud et les zones géographiques connexes, consultez [Adresses IP pour Tableau Cloud](https://help.tableau.com/current/online/fr-ca/to_keep_data_fresh.htm#ip-addresses-for-tableau-cloud).
4. Entrez le nom de service du point de terminaison depuis AWS. Le nom de service du point de terminaison commence par « com.amazonaws.vpce ».
5. Si le service du point de terminaison l’exige ou l’autorise, entrez son adresse personnalisée. Le groupe qui administre le service du point de terminaison AWS peut vous indiquer si ce champ nécessite une adresse personnalisée ou si cette option est disponible dans votre configuration.
6. Sélectionnez Créer pour créer la connexion privée.

![La boîte de dialogue Créer une connexion privée](/tableau/current/fr-ca/online/fr-ca/Img/private_connect_create_private_connection.png)

La nouvelle connexion privée est ajoutée à la table des connexions privées et commence à l’état Allocating.

## État de la connexion privée

Sélectionnez Synchroniser dans le menu Actions (...) de la connexion privée pour rechercher les mises à jour de l’état de la connexion privée.

<table class="table--plain"><colgroup><col><col><col></colgroup><tbody><tr><td><strong>État</strong></td><td><strong>Description</strong></td><td><strong>Étapes suivantes</strong></td></tr><tr><td>Allocating</td><td>La mise en service de la connexion privée est en cours. Il s’agit d’un état transitoire qui se termine par un succès ou un échec.</td><td>Sélectionnez <span class="uicontrol">Synchroniser</span> dans le menu <span class="uicontrol">Actions</span> (...) pour vérifier l’état mis à jour toutes les quelques minutes jusqu’au changement d’état. Si l’état reste bloqué sur Allocating, vérifiez que votre site Tableau Cloud et le service du point de terminaison se trouvent dans la même zone AWS.</td></tr><tr><td>PendingAcceptance</td><td>La mise en service est en attente, car la connexion privée doit être acceptée par le service du point de terminaison dans AWS.</td><td>Acceptez la connexion dans AWS. Si vous le souhaitez, configurez le service du point de terminaison dans AWS pour qu’il n’exige plus d’acceptation.</td></tr><tr><td>RejectedRemotely</td><td>La connexion privée a été rejetée par le service du point de terminaison dans AWS. Il s’agit d’un état d’erreur.</td><td>Vérifiez que le service du point de terminaison est configuré pour autoriser les connexions depuis Tableau Cloud. Vérifiez que l’ARN IAM est un principal autorisé sur le service du point de terminaison AWS.</td></tr><tr><td>Ready</td><td>La mise en service est terminée et la connexion privée peut être affectée aux sites.</td><td>Sélectionnez <span class="uicontrol">Affecter aux sites</span> dans le menu <span class="uicontrol">Actions</span> (...) pour affecter la connexion privée aux sites. Lorsque la connexion privée est affectée à un site, les administrateurs de site peuvent l’afficher dans l’onglet <span class="uicontrol">Connexion privée</span> des paramètres du site, et les créateurs peuvent l’utiliser pour créer du contenu.</td></tr><tr><td>Inactive</td><td>La connexion privée est configurée, mais est inactive. Après 30&nbsp;jours à l’état Inactive, la connexion privée sera supprimée.</td><td>Supprimez la connexion privée si elle n’est pas utilisée, ou corrigez la raison pour laquelle elle reste à l’état Inactive.</td></tr></tbody></table>

![Table des connexions privées d’un administrateur Cloud](/tableau/current/fr-ca/online/fr-ca/Img/private_connect_cloud_admin_private_connection_table.png)

## Affecter une connexion privée aux sites

Lorsqu’une connexion privée est à l’état Ready, elle peut être affectée à des sites. Lorsque la connexion privée est affectée à un site, les administrateurs de site peuvent l’afficher dans l’onglet Connexion privée des paramètres du site, et les créateurs peuvent l’utiliser pour créer des classeurs et des sources de données. Le trafic de données utilisant une connexion privée ne transite jamais par l’Internet public.

Pour affecter une connexion privée à des sites :

1. Recherchez la connexion privée dans la liste des connexions privées.
2. Sélectionnez Affecter à des sites dans le menu Actions (...).
3. Cochez ou décochez des sites pour modifier l’affectation d’une connexion privée. Vous pouvez rechercher des sites à l’aide de la barre de recherche ou cocher la case dans l’en-tête de la table pour cocher ou décocher tous les sites. Le nombre dans le bouton Enregistrer l’affectation indique le nombre total de sites auxquels la connexion privée sera affectée.
4. Sélectionnez Enregistrer l’affectation.

## Modifier la description de la connexion privée

Pour modifier la description d’une connexion privée :

1. Recherchez la connexion privée dans la liste des connexions privées.
2. Sélectionnez Modifier la description dans le menu Actions (...).
3. Modifiez la description.
4. Sélectionnez Enregistrer.

La description n’a aucun effet fonctionnel sur la connexion privée, mais permet aux administrateurs de différencier les connexions privées entre elles.

## Supprimer une connexion privée

Pour supprimer une connexion privée :

1. Recherchez la connexion privée dans la liste des connexions privées.
2. Sélectionnez Supprimer dans le menu Actions (...).
3. Sélectionnez Supprimer dans la boîte de dialogue **Supprimer la connexion privée**.

Vous ne pouvez pas annuler une suppression. Une fois la connexion privée supprimée, les classeurs et les sources de données utilisant la connexion privée cesseront de fonctionner. De plus, comme chaque connexion privée se voit attribuer une adresse de connexion unique lors de sa création, recréer la connexion privée ne corrigera pas les classeurs et les sources de données endommagés. Toutefois, si la connexion privée supprimée et la connexion privée recréée utilisent toutes deux une même adresse personnalisée, les classeurs et les sources de données continueront à fonctionner après la suppression et la recréation de la connexion privée.