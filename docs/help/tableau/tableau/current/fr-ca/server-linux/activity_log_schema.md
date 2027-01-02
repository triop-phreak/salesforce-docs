---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e8ef054ef6d9629d26cbbf629c442199684e7b09942f98fcd4ca8aa70076b547
title: Référence du type d’événement de site du journal d’activité
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/activity_log_schema.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/activity_log_schema.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 30dd15d4e9543b87d24034eb96b076098833f48e235ab29a6549c3f62c4b0632
description: Reference of Activity Log site event types and attributes for auditing activity in Tableau Cloud.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Référence du type d’événement de site du journal d’activité

Cette rubrique décrit les types d’événements de site et les attributs du journal d’activité.

## Détails concernant le type d’événement

Le contenu suivant décrit les types d’événements de site et les attributs dans le journal d’activité.Utilisez la liste alphabétique des types d’événements sur la droite, ou **ctrl/cmd-f** pour accéder directement aux mots-clés que vous avez en tête.

**Remarque :** Les horodatages des événements sont enregistrés au format ISO 8601 (UTC).

## Attributs courants

La table contient les attributs courants de tous les événements de site du journal d’activité.Pour les attributs spécifiques à un événement, consultez les tables d’événements individuelles dans la présente rubrique.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>actorUserId</td><td>entier</td><td>ID de l’utilisateur ayant exécuté l’action à l’origine de l’événement</td></tr><tr><td>acteurUtilisateurLuid</td><td>chaîne</td><td>LUID de l’utilisateur ayant exécuté l’action à l’origine de l’événement</td></tr><tr><td>eventOutcome</td><td>chaîne</td><td>Représente le résultat final de l’opération.Valeur possibles&nbsp;:<ul><li><b>succès&nbsp;:</b> L’opération tentée s’est terminée avec succès.</li><li><b>non autorisé&nbsp;:</b> L’utilisateur émetteur n’était pas autorisé à effectuer l’opération.</li><li><b>erreur_client&nbsp;:</b> L’opération a échoué en raison d’une cause imputable au client ou à l’appelant.Par exemple, des paramètres de requête d’API non valides, l’expiration de la connexion client ou une limitation.</li><li><b>erreur_interne&nbsp;:</b> L’opération a échoué en raison d’une erreur interne inattendue.</li></ul></td></tr><tr><td>eventOutcomeReason</td><td>chaîne</td><td>Fournit des détails supplémentaires sur le résultat de l’événement</td></tr><tr><td>eventProcessedTime</td><td>chaîne</td><td>Horodatage du moment auquel l’événement est devenu disponible dans le journal d’activité.Cet attribut s’applique aux événements consignés après la migration vers Hyperforce en mars&nbsp;2026.Pour voir l’horodatage du moment auquel l’événement s’est produit, utilisez l’attribut <code>eventTime</code>.</td></tr><tr><td>eventTime</td><td>chaîne</td><td>Horodatage du moment où l’événement s’est produit</td></tr><tr><td>initialisationUserId</td><td>entier</td><td>ID de l’utilisateur émetteur.Cette valeur est généralement la même que <code>actorUserId</code> et ne diffère que pour l’authentification déléguée, comme les billets de confiance ou l’emprunt d’identité.Lors de l’emprunt d’identité, il s’agit de l’identifiant de l’utilisateur administratif qui a initié la session.Lorsque la session n’a pas d’utilisateur initiateur ou qu’il n’existe aucune session, <code>initiatingUserId</code> utilise la valeur <code>actorUserId</code>.</td></tr><tr><td>initiatingUserLuid</td><td>chaîne</td><td>LUID de l’utilisateur émetteur.Pour l’emprunt d’identité, il s’agit du LUID de l’utilisateur administratif qui a initié l’emprunt d’identité.Pour une connexion standard, la valeur est la même que <code>actorUserLuid</code>.</td></tr><tr><td>licensingRoleName</td><td>chaîne</td><td>Nom du rôle d’octroi de licences de l’utilisateur au moment où l’événement s’est produit</td></tr><tr><td>serviceName</td><td>chaîne</td><td>Nom du service qui a initié l’événement, comme vizportal, vizqlserver ou sitesaml.</td></tr><tr><td>siteLuid</td><td>chaîne</td><td>LUID du site Tableau où l’événement s’est produit</td></tr><tr><td>siteRoleId</td><td>entier</td><td>L’ID du rôle sur le site de l’utilisateur.La valeur de&nbsp;0&nbsp;=&nbsp;Administrateur de site - Explorer, 1&nbsp;=&nbsp;Utilisateur de l’assistance, 2&nbsp;=&nbsp;Explorer (peut publier), 3&nbsp;=&nbsp;Explorer, 7&nbsp;=&nbsp;Invité, 8&nbsp;=&nbsp;Sans licence, 9&nbsp;=&nbsp;Viewer, 10&nbsp;=&nbsp;Creator 11&nbsp;=&nbsp;Administrateur de site - Creator.</td></tr><tr><td>systemAdminLevel</td><td>entier</td><td>Indique si l’utilisateur est un administrateur système.10 = administrateur système, 0 = pas un administrateur système.</td></tr></tbody></table>

## add\_delete\_user\_to\_group

L’événement `add_delete_user_to_group` est consigné lorsqu’un utilisateur est ajouté ou supprimé d’un groupe.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>groupId</td><td>entier</td><td>Identifiant du groupe</td></tr><tr><td>groupLuid</td><td>chaîne</td><td>LUID du groupe</td></tr><tr><td>groupOperation</td><td>chaîne</td><td>Opération de groupe, soit l’ajout soit la suppression d’un utilisateur dans un groupe</td></tr><tr><td>isError</td><td>boolean</td><td>Indique si le scénario d’audit s’est déroulé avec succès ou s’il s’est soldé par une erreur</td></tr><tr><td>userId</td><td>entier</td><td>L’identifiant de l’utilisateur</td></tr><tr><td>userLuid</td><td>chaîne</td><td>LUID de l’utilisateur</td></tr></tbody></table>

## content\_owner\_change

L’événement `content_owner_change` est consigné lorsque le propriétaire du contenu change.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>contentId</td><td>entier</td><td>ID du contenu dont le propriétaire a changé</td></tr><tr><td>contentLuid</td><td>chaîne</td><td>LUID du contenu dont le propriétaire a changé</td></tr><tr><td>contentName</td><td>chaîne</td><td>Nom du contenu dont le propriétaire a changé</td></tr><tr><td>contentType</td><td>chaîne</td><td>Type de contenu, par exemple la source de données, le classeur ou la vue</td></tr><tr><td>isError</td><td>boolean</td><td>Indique si le scénario d’audit s’est déroulé avec succès ou s’il s’est soldé par une erreur</td></tr><tr><td>newOwnerId</td><td>entier</td><td>Identifiant du nouveau propriétaire de contenu</td></tr><tr><td>newOwnerLuid</td><td>chaîne</td><td>LUID du nouveau propriétaire de contenu</td></tr><tr><td>oldOwnerId</td><td>entier</td><td>Identifiant de l’ancien propriétaire de contenu</td></tr><tr><td>oldOwnerLuid</td><td>chaîne</td><td>LUID de l’ancien propriétaire de contenu</td></tr></tbody></table>

## create\_delete\_group

L’événement `create_delete_group` est consigné lorsqu’un groupe est créé ou supprimé.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>groupDomain</td><td>chaîne</td><td>Domaine du groupe, par exemple, local</td></tr><tr><td>groupId</td><td>entier</td><td>Identifiant du groupe</td></tr><tr><td>groupLuid</td><td>chaîne</td><td>LUID du groupe</td></tr><tr><td>groupName</td><td>chaîne</td><td>Nom du groupe dont les autorisations ont été modifiées</td></tr><tr><td>groupOperation</td><td>chaîne</td><td>Opération de groupe, soit la création soit la suppression</td></tr><tr><td>isError</td><td>boolean</td><td>Indique si le scénario d’audit s’est déroulé avec succès ou s’il s’est soldé par une erreur</td></tr></tbody></table>

## create\_permissions

L’événement `create_permissions` est consigné lorsqu’une nouvelle règle d’autorisation explicite est créée.

**Remarque :** Obsolète depuis octobre 2024.À la place, utilisez l’événement [set\_permissions](#set-permissions).

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>authorizableType</td><td>chaîne</td><td>Type de contenu dont les autorisations ont été modifiées, par exemple un projet ou un classeur</td></tr><tr><td>capabilityId</td><td>entier</td><td>Identifiant de la capacité.Une capacité est la possibilité d’exécuter des actions sur un contenu, par exemple afficher, filtrer, télécharger ou supprimer</td></tr><tr><td>capabilityValue</td><td>chaîne</td><td>Description de la fonctionnalité</td></tr><tr><td>contentId</td><td>entier</td><td>Identifiant du contenu dont les autorisations ont été mises à jour</td></tr><tr><td>contentLuid</td><td>chaîne</td><td>LUID de l’élément de contenu</td></tr><tr><td>contentName</td><td>chaîne</td><td>Nom du contenu dont les autorisations ont été mises à jour</td></tr><tr><td>granteeId</td><td>entier</td><td>Identifiant du bénéficiaire</td></tr><tr><td>granteeLuid</td><td>chaîne</td><td>LUID du bénéficiaire</td></tr><tr><td>granteeType</td><td>chaîne</td><td>Type de bénéficiaire, utilisateur ou groupe</td></tr><tr><td>granteeValue</td><td>chaîne</td><td>Valeur d’autorisations mise à jour, par exemple «&nbsp;user allow&nbsp;» ou «&nbsp;group allow&nbsp;»</td></tr><tr><td>isError</td><td>boolean</td><td>Indique si le scénario d’audit s’est déroulé avec succès ou s’il s’est soldé par une erreur</td></tr></tbody></table>

## delete\_all\_permissions

L’événement `delete_all_permissions` est consigné lorsque toutes les règles d’autorisation explicites d’un contenu sont supprimées, généralement lorsque le contenu est supprimé.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>authorizableType</td><td>chaîne</td><td>Type de contenu dont les autorisations ont été modifiées, par exemple un projet ou un classeur</td></tr><tr><td>contentId</td><td>entier</td><td>Identifiant du contenu dont les autorisations ont été mises à jour</td></tr><tr><td>contentLuid</td><td>chaîne</td><td>LUID du contenu</td></tr><tr><td>contentName</td><td>chaîne</td><td>Nom du contenu dont les autorisations ont été mises à jour</td></tr><tr><td>isError</td><td>boolean</td><td>Indique si le scénario d’audit s’est déroulé avec succès ou s’il s’est soldé par une erreur</td></tr></tbody></table>

## delete\_permissions

L’événement `delete_permissions` est consigné lorsqu’une règle d’autorisation explicite est supprimée d’un élément de contenu via l’API REST.Pour plus d’informations, consultez [Méthodes d’autorisation](https://help.tableau.com/current/api/rest_api/fr-ca/REST/rest_api_ref_permissions.htm) dans l’aide de l’API REST de Tableau.

Les autres méthodes de suppression des autorisations sont consignées comme des événements distincts :

- La suppression d’une fonctionnalité dans la boîte de dialogue Autorisations est consignée comme un événement `set_permissions` dont le `permissionType` est défini sur `unspecified`, car l’ensemble des autorisations du bénéficiaire est remplacé.
- La suppression de contenu est consignée comme un événement `delete_all_permissions`.
- La suppression d’un utilisateur ou d’un groupe est consignée comme un événement `delete_permissions_grantee`.

Pour capturer toutes les suppressions d’autorisations, surveillez les événements `set_permissions`, `delete_all_permissions` et `delete_permissions_grantee`.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>authorizableType</td><td>chaîne</td><td>Type de contenu dont les autorisations ont été modifiées, par exemple un projet ou un classeur</td></tr><tr><td>capabilityId</td><td>entier</td><td>Identifiant de la capacité.Une capacité est la possibilité d’exécuter des actions sur un contenu, par exemple afficher, filtrer, télécharger ou supprimer</td></tr><tr><td>capabilityValue</td><td>chaîne</td><td>Description de la fonctionnalité</td></tr><tr><td>contentId</td><td>entier</td><td>Identifiant du contenu dont les autorisations ont été mises à jour</td></tr><tr><td>contentLuid</td><td>chaîne</td><td>LUID du contenu</td></tr><tr><td>contentName</td><td>chaîne</td><td>Nom du contenu dont les autorisations ont été mises à jour</td></tr><tr><td>granteeId</td><td>entier</td><td>Identifiant du bénéficiaire</td></tr><tr><td>granteeLuid</td><td>chaîne</td><td>Le LUID du bénéficiaire.Cette valeur peut être Null si le bénéficiaire a été récemment supprimé ou si le service de recherche du LUID n’est pas disponible.L’attribut <code>granteeId</code> est toujours présent.</td></tr><tr><td>granteeType</td><td>chaîne</td><td>Type de bénéficiaire, utilisateur ou groupe</td></tr><tr><td>granteeValue</td><td>chaîne</td><td>Valeur d’autorisations mise à jour, par exemple «&nbsp;user allow&nbsp;» ou «&nbsp;group allow&nbsp;»</td></tr><tr><td>isError</td><td>boolean</td><td>Indique si le scénario d’audit s’est déroulé avec succès ou s’il s’est soldé par une erreur</td></tr></tbody></table>

## delete\_permissions\_grantee

L’événement `delete_permissions_grantee` est consigné lorsque toutes les règles d’autorisation explicites d’un utilisateur ou d’un groupe sont supprimées, généralement lorsque l’utilisateur ou le groupe est supprimé.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>granteeId</td><td>entier</td><td>Identifiant du bénéficiaire</td></tr><tr><td>granteeLuid</td><td>chaîne</td><td>Le LUID du bénéficiaire.Cette valeur peut être Null si le bénéficiaire a été récemment supprimé ou si le service de recherche du LUID n’est pas disponible.L’attribut <code>granteeId</code> est toujours présent.</td></tr><tr><td>granteeType</td><td>chaîne</td><td>Type de bénéficiaire, utilisateur ou groupe</td></tr><tr><td>isError</td><td>boolean</td><td>Indique si le scénario d’audit s’est déroulé avec succès ou s’il s’est soldé par une erreur</td></tr></tbody></table>

## display\_sheet\_tabs

L’événement `display_sheet_tabs` est consigné lorsque la valeur « Vues avec onglets » est actualisée sur un classeur.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>displayTabs</td><td>boolean</td><td>Indique si les feuilles du classeur sont affichées sous forme d’onglets ou non</td></tr><tr><td>isError</td><td>boolean</td><td>Indique si le scénario d’audit s’est déroulé avec succès ou s’il s’est soldé par une erreur</td></tr><tr><td>workbookId</td><td>entier</td><td>Identifiant du classeur</td></tr></tbody></table>

## move\_content

L’événement `move_content` est consigné lorsque le contenu est déplacé, par exemple, le déplacement d’un classeur entre des projets.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>contentId</td><td>entier</td><td>ID du contenu dont le propriétaire a changé</td></tr><tr><td>contentLuid</td><td>chaîne</td><td>LUID du contenu dont le propriétaire a changé</td></tr><tr><td>contentName</td><td>chaîne</td><td>Nom du contenu dont le propriétaire a changé</td></tr><tr><td>contentType</td><td>chaîne</td><td>Type de contenu, par exemple la source de données, le classeur ou la vue</td></tr><tr><td>isError</td><td>boolean</td><td>Indique si le scénario d’audit s’est déroulé avec succès ou s’il s’est soldé par une erreur</td></tr><tr><td>newContainerLuid</td><td>chaîne</td><td>LUID du nouveau conteneur</td></tr><tr><td>newContainerType</td><td>chaîne</td><td>Nouveau type de conteneur, tel qu’un projet</td></tr><tr><td>oldContainerLuid</td><td>chaîne</td><td>LUID du conteneur précédent</td></tr><tr><td>oldContainerType</td><td>chaîne</td><td>Type de conteneur précédent, tel qu’un projet</td></tr></tbody></table>

## project\_lock\_unlock

L’événement `project_lock_unlock` est généré lorsque les autorisations du projet sont verrouillées ou déverrouillées.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>controllingProjectLuid</td><td>chaîne</td><td>LUID du projet qui contrôle les autorisations pour le projet imbriqué</td></tr><tr><td>isError</td><td>boolean</td><td>Indique si le scénario d’audit s’est déroulé avec succès ou s’il s’est soldé par une erreur</td></tr><tr><td>projectLuid</td><td>chaîne</td><td>LUID du projet</td></tr><tr><td>projectOperation</td><td>chaîne</td><td>Opération de projet, soit verrouiller soit déverrouiller</td></tr></tbody></table>

## set\_permissions

L’événement `set_permissions` est consigné lorsqu’une règle d’autorisation est créée ou mise à jour pour un élément de contenu, généralement lorsque vous enregistrez les modifications dans la boîte de dialogue Autorisations.La suppression d’une règle d’autorisation est également consignée comme cet événement, avec un `permissionType` défini sur `unspecified`.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>authorizableType</td><td>chaîne</td><td><p>Le type de contenu dont les autorisations ont été modifiées, par exemple un projet ou un classeur</p></td></tr><tr><td>capabilityId</td><td>entier</td><td>Identifiant de la capacité.Une capacité est la possibilité d’effectuer une action donnée sur un élément de contenu spécifique, par exemple afficher, filtrer, télécharger ou supprimer.</td></tr><tr><td>capabilityValue</td><td>chaîne</td><td>Description de la fonctionnalité</td></tr><tr><td>contentId</td><td>entier</td><td>L’identifiant du contenu dont les autorisations ont été définies</td></tr><tr><td>contentLuid</td><td>chaîne</td><td>LUID de l’élément de contenu</td></tr><tr><td>contentName</td><td>chaîne</td><td>Le nom du contenu dont les autorisations ont été définies</td></tr><tr><td>granteeId</td><td>entier</td><td>Identifiant du bénéficiaire</td></tr><tr><td>granteeLuid</td><td>chaîne</td><td>Le LUID du bénéficiaire.Cette valeur peut être Null si le bénéficiaire a été récemment supprimé ou si le service de recherche du LUID n’est pas disponible.L’attribut <code>granteeId</code> est toujours présent.</td></tr><tr><td>granteeType</td><td>chaîne</td><td>Type de bénéficiaire, utilisateur ou groupe</td></tr><tr><td>granteeValue</td><td>chaîne</td><td>La valeur des autorisations définies, par exemple «&nbsp;user allow&nbsp;» ou «&nbsp;group allow&nbsp;»</td></tr><tr><td>isError</td><td>boolean</td><td>Indique si le scénario d’audit s’est déroulé avec succès ou s’il s’est soldé par une erreur</td></tr><tr><td>permissionType</td><td>chaîne</td><td>Type d’autorisation.Une valeur <code>explicit</code> signifie qu’une règle Autoriser ou Refuser a été définie.Une valeur <code>unspecified</code> signifie qu’une règle a été supprimée ou définie sur héritée.</td></tr></tbody></table>

## update\_permissions

L’événement `update_permissions` est consigné lorsqu’une règle d’autorisation explicite est mise à jour pour un élément de contenu.

**Remarque :** Obsolète depuis octobre 2024.À la place, utilisez l’événement [set\_permissions](#set-permissions).

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>authorizableType</td><td>chaîne</td><td>Type de contenu dont les autorisations ont été modifiées, par exemple un projet ou un classeur</td></tr><tr><td>capabilityId</td><td>entier</td><td>Identifiant de la capacité.Une capacité est la possibilité d’exécuter des actions sur un contenu, par exemple afficher, filtrer, télécharger ou supprimer</td></tr><tr><td>capabilityValue</td><td>chaîne</td><td>Description de la fonctionnalité</td></tr><tr><td>contentId</td><td>entier</td><td>Identifiant du contenu dont les autorisations ont été mises à jour</td></tr><tr><td>contentLuid</td><td>chaîne</td><td>LUID du contenu</td></tr><tr><td>contentName</td><td>chaîne</td><td>Nom du contenu dont les autorisations ont été mises à jour</td></tr><tr><td>granteeId</td><td>entier</td><td>Identifiant du bénéficiaire</td></tr><tr><td>granteeLuid</td><td>chaîne</td><td>LUID du bénéficiaire</td></tr><tr><td>granteeType</td><td>chaîne</td><td>Type de bénéficiaire, utilisateur ou groupe</td></tr><tr><td>granteeValue</td><td>chaîne</td><td>Valeur d’autorisations mise à jour, par exemple «&nbsp;user allow&nbsp;» ou «&nbsp;group allow&nbsp;»</td></tr><tr><td>isError</td><td>boolean</td><td>Indique si le scénario d’audit s’est déroulé avec succès ou s’il s’est soldé par une erreur</td></tr><tr><td>permissionType</td><td>chaîne</td><td>Type d’autorisation, explicite ou non spécifié</td></tr></tbody></table>

## update\_permissions\_template

L’événement `update_permissions_template` est consigné lorsque le modèle d’autorisation d’un projet est mis à jour.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>authorizableType</td><td>chaîne</td><td>Type de contenu dont les autorisations ont été modifiées, par exemple un projet ou un classeur</td></tr><tr><td>capabilityId</td><td>entier</td><td>Identifiant de la capacité.Une capacité est la possibilité d’exécuter des actions sur un contenu, par exemple afficher, filtrer, télécharger ou supprimer</td></tr><tr><td>capabilityValue</td><td>chaîne</td><td>Description de la fonctionnalité</td></tr><tr><td>contentId</td><td>entier</td><td>Identifiant du contenu dont les autorisations ont été mises à jour</td></tr><tr><td>contentLuid</td><td>chaîne</td><td>LUID du contenu</td></tr><tr><td>contentName</td><td>chaîne</td><td>Nom du contenu dont les autorisations ont été mises à jour</td></tr><tr><td>granteeId</td><td>entier</td><td>Identifiant du bénéficiaire</td></tr><tr><td>granteeLuid</td><td>chaîne</td><td>Le LUID du bénéficiaire.Cette valeur peut être Null si le bénéficiaire a été récemment supprimé ou si le service de recherche du LUID n’est pas disponible.L’attribut <code>granteeId</code> est toujours présent.</td></tr><tr><td>granteeType</td><td>chaîne</td><td>Type de bénéficiaire, utilisateur ou groupe</td></tr><tr><td>granteeValue</td><td>chaîne</td><td>Valeur d’autorisations mise à jour, par exemple «&nbsp;user allow&nbsp;» ou «&nbsp;group allow&nbsp;»</td></tr><tr><td>isError</td><td>boolean</td><td>Indique si le scénario d’audit s’est déroulé avec succès ou s’il s’est soldé par une erreur</td></tr><tr><td>permissionType</td><td>chaîne</td><td>Type d’autorisation.Une valeur <code>explicit</code> signifie qu’une règle Autoriser ou Refuser a été définie.Une valeur <code>unspecified</code> signifie qu’une règle a été supprimée ou définie sur héritée.</td></tr><tr><td>templateType</td><td>chaîne</td><td>Type de modèle d’autorisation utilisé pour modifier les autorisations, par exemple un classeur ou une source de données</td></tr></tbody></table>

## user\_create\_delete

L’événement `user_create_delete` est consigné lorsqu’un utilisateur est créé ou supprimé.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>forUserName</td><td>chaîne</td><td>Nom de l’utilisateur dont le compte a été créé, mis à jour ou supprimé</td></tr><tr><td>isError</td><td>boolean</td><td>Indique si le scénario d’audit s’est déroulé avec succès ou s’il s’est soldé par une erreur</td></tr><tr><td>siteRole</td><td>chaîne</td><td>Rôle sur le site de l’utilisateur.Correspond au niveau maximum d’accès qu’un utilisateur peut avoir sur le site</td></tr><tr><td>targetUserId</td><td>entier</td><td>Identifiant de l’utilisateur dont le compte a été créé, mis à jour ou supprimé</td></tr><tr><td>targetUserLuid</td><td>chaîne</td><td>LUID de l’utilisateur dont le compte a été créé, mis à jour ou supprimé</td></tr><tr><td>userOperation</td><td>chaîne</td><td>Action effectuée sur un utilisateur, par exemple la création, la suppression ou la modification d’un rôle sur le site</td></tr></tbody></table>