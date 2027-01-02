---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bb7dca89f48e0141d5506f88cf2cf16c4841f27c3d2aed1815e1464224b0f4b5
title: Référence des types d’événements de site dans le journal d’activité
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/activity_log_schema.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/activity_log_schema.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 71de8130f3a920c334994bfb13cf71de593f86657c4bb956cf71b8e9ab8a4ed0
description: Reference of Activity Log site event types and attributes for auditing activity in Tableau Cloud.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Référence des types d’événements de site dans le journal d’activité

Cette rubrique décrit les types et les attributs des événements de site dans le journal d’activité.

## Détails du type d’événement

Le contenu suivant décrit les types et les attributs des événements de site dans le journal d’activité.Utilisez la liste alphabétique des types d’événements sur la droite, ou la commande **ctrl/cmd-f** pour accéder directement aux mots-clés que vous avez en tête.

**Remarque :** les horodatages des événements sont enregistrés au format ISO 8601 UTC.

## Attributs communs

Le tableau suivant contient les attributs communs à tous les événements de site du journal d’activité.Pour les attributs spécifiques à un événement, consultez les tables d’événements individuelles dans cette rubrique.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>actorUserId</td><td>entier</td><td>ID de l’utilisateur qui a effectué l’action à l’origine de l’événement</td></tr><tr><td>actorUserLuid</td><td>chaîne</td><td>LUID d’utilisateur de l’utilisateur qui a effectué l’action à l’origine de l’événement</td></tr><tr><td>eventOutcome</td><td>chaîne</td><td>Représente le résultat final de l’opération.Voici les valeurs possibles&nbsp;:<ul><li><b>success&nbsp;:</b> l’opération tentée s’est correctement déroulée.</li><li><b>unauthorized&nbsp;:</b> l’utilisateur initiateur n’était pas autorisé à effectuer l’opération.</li><li><b>client_error&nbsp;:</b> l’opération a échoué en raison d’une cause imputable au client/appelant,par exemple des paramètres de demande d’API non valides, un délai d’expiration de la connexion client ou une limitation.</li><li><b>internal_error&nbsp;:</b> l’opération a échoué en raison d’une erreur interne inattendue.</li></ul></td></tr><tr><td>eventOutcomeReason</td><td>chaîne</td><td>Fournit des détails supplémentaires sur le résultat de l’événement</td></tr><tr><td>eventProcessedTime</td><td>chaîne</td><td>Horodatage du moment où l’événement était disponible dans le journal d’activité.Cet attribut s’applique aux événements écrits après la migration vers Hyperforce en mars&nbsp;2026.Pour voir l’horodatage du moment où l’événement s’est produit, utilisez l’attribut <code>eventTime</code>.</td></tr><tr><td>eventTime</td><td>chaîne</td><td>Horodatage de l’événement</td></tr><tr><td>initiatingUserId</td><td>entier</td><td>ID de l’utilisateur initiateur.Cette valeur est généralement identique à <code>actorUserId</code> et ne diffère que pour l’authentification déléguée, telle que les tickets de confiance ou l’emprunt d’identité.Lors d’un emprunt d’identité, il s’agit de l’ID de l’utilisateur administratif qui a initié la session.Lorsque la session n’a pas d’utilisateur initiateur ou qu’aucune session n’existe, <code>initiatingUserId</code> utilise la valeur <code>actorUserId</code>.</td></tr><tr><td>initiatingUserLuid</td><td>chaîne</td><td>LUID de l’utilisateur initiateur.Pour l’usurpation d’identité, il s’agit de l’LUID de l’utilisateur administratif qui a initié l’usurpation d’identité.Pour une connexion standard, la valeur est la même que <code>actorUserLuid</code>.</td></tr><tr><td>licensingRoleName</td><td>chaîne</td><td>Nom du rôle de licence de l’utilisateur au moment où l’événement s’est produit</td></tr><tr><td>serviceName</td><td>chaîne</td><td>Nom du service qui a initié l’événement, tel que vizportal, vizqlserver ou sitesaml.</td></tr><tr><td>siteLuid</td><td>chaîne</td><td>LUID du site Tableau où l’événement a eu lieu</td></tr><tr><td>siteRoleId</td><td>entier</td><td>L’ID du rôle sur le site de l’utilisateur.La valeur 0 = SiteAdministratorExplorer, 1 = SupportUser, 2 = ExplorerCanPublish, 3 = Explorer, 7 = Invité, 8 = Sans licence, 9 = Visionneuse, 10 = Créateur et 11 = SiteAdministratorCreator.</td></tr><tr><td>systemAdminLevel</td><td>entier</td><td>Indique si l’utilisateur est un administrateur système.Valeur&nbsp;10&nbsp;=&nbsp;Administrateur de site et 0&nbsp;=&nbsp;Pas un administrateur de site.</td></tr></tbody></table>

## add\_delete\_user\_to\_group

L’événement `add_delete_user_to_group` est enregistré lorsqu’un utilisateur est ajouté à un groupe ou en est supprimé.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>groupId</td><td>entier</td><td>ID du groupe</td></tr><tr><td>groupLuid</td><td>chaîne</td><td>LUID du groupe</td></tr><tr><td>groupOperation</td><td>chaîne</td><td>Opération de groupe, ajout ou suppression d’un utilisateur dans un groupe</td></tr><tr><td>isError</td><td>booléen</td><td>Indique si le scénario d’audit s’est terminé avec succès ou a échoué avec une erreur</td></tr><tr><td>userId</td><td>entier</td><td>ID de l’utilisateur</td></tr><tr><td>userLuid</td><td>chaîne</td><td>LUID de l’utilisateur</td></tr></tbody></table>

## content\_owner\_change

L’événement `content_owner_change` est enregistré lorsque le propriétaire du contenu change.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>contentId</td><td>entier</td><td>ID du contenu dont le propriétaire a changé</td></tr><tr><td>contentLuid</td><td>chaîne</td><td>LUID du contenu dont le propriétaire a changé</td></tr><tr><td>contentName</td><td>chaîne</td><td>Nom du contenu dont le propriétaire a changé</td></tr><tr><td>contentType</td><td>chaîne</td><td>Type de contenu, tel que la source de données, le classeur ou la vue</td></tr><tr><td>isError</td><td>booléen</td><td>Indique si le scénario d’audit s’est terminé avec succès ou a échoué avec une erreur</td></tr><tr><td>newOwnerId</td><td>entier</td><td>ID du nouveau propriétaire du contenu</td></tr><tr><td>newOwnerLuid</td><td>chaîne</td><td>LUID du nouveau propriétaire du contenu</td></tr><tr><td>oldOwnerId</td><td>entier</td><td>ID de l’ancien propriétaire du contenu</td></tr><tr><td>oldOwnerLuid</td><td>chaîne</td><td>LUID de l’ancien propriétaire du contenu</td></tr></tbody></table>

## create\_delete\_group

L’événement `create_delete_group` est enregistré lors de la création ou de la suppression d’un groupe.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>groupDomain</td><td>chaîne</td><td>Domaine du groupe (local, par exemple)</td></tr><tr><td>groupId</td><td>entier</td><td>ID du groupe</td></tr><tr><td>groupLuid</td><td>chaîne</td><td>LUID du groupe</td></tr><tr><td>groupName</td><td>chaîne</td><td>Nom du groupe dont les autorisations ont été modifiées</td></tr><tr><td>groupOperation</td><td>chaîne</td><td>Opération de groupe, création ou suppression</td></tr><tr><td>isError</td><td>booléen</td><td>Indique si le scénario d’audit s’est terminé avec succès ou a échoué avec une erreur</td></tr></tbody></table>

## create\_permissions

L’événement `create_permissions` est enregistré lorsqu’une nouvelle règle d’autorisation explicite est créée.

**Remarque :** obsolète en octobre 2024.Utilisez l’événement [set\_permissions](#set-permissions) à la place.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>authorizableType</td><td>chaîne</td><td>Type de contenu dont les autorisations ont été modifiées, comme un projet ou un classeur</td></tr><tr><td>capabilityId</td><td>entier</td><td>ID de la capacité.Une capacité est la possibilité d’effectuer une action donnée sur un élément de contenu, par exemple afficher, filtrer, télécharger ou supprimer</td></tr><tr><td>capabilityValue</td><td>chaîne</td><td>Description de la capacité</td></tr><tr><td>contentId</td><td>entier</td><td>ID du contenu dont les autorisations ont été mises à jour</td></tr><tr><td>contentLuid</td><td>chaîne</td><td>LUID de l’élément de contenu</td></tr><tr><td>contentName</td><td>chaîne</td><td>Nom du contenu dont les autorisations ont été mises à jour</td></tr><tr><td>granteeId</td><td>entier</td><td>ID du bénéficiaire</td></tr><tr><td>granteeLuid</td><td>chaîne</td><td>LUID du bénéficiaire</td></tr><tr><td>granteeType</td><td>chaîne</td><td>Type de bénéficiaire, utilisateur ou groupe</td></tr><tr><td>granteeValue</td><td>chaîne</td><td>La valeur d’autorisations mise à jour, telle que&nbsp;«&nbsp;user allow&nbsp;»&nbsp;ou «&nbsp;group allow&nbsp;»</td></tr><tr><td>isError</td><td>booléen</td><td>Indique si le scénario d’audit s’est terminé avec succès ou a échoué avec une erreur</td></tr></tbody></table>

## delete\_all\_permissions

L’événement `delete_all_permissions` est enregistré lorsque toutes les règles d’autorisation explicites pour le contenu sont supprimées, généralement lorsque le contenu est supprimé.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>authorizableType</td><td>chaîne</td><td>Type de contenu dont les autorisations ont été modifiées, comme un projet ou un classeur</td></tr><tr><td>contentId</td><td>entier</td><td>ID du contenu dont les autorisations ont été mises à jour</td></tr><tr><td>contentLuid</td><td>chaîne</td><td>LUID du contenu</td></tr><tr><td>contentName</td><td>chaîne</td><td>Nom du contenu dont les autorisations ont été mises à jour</td></tr><tr><td>isError</td><td>booléen</td><td>Indique si le scénario d’audit s’est terminé avec succès ou a échoué avec une erreur</td></tr></tbody></table>

## delete\_permissions

L’événement `delete_permissions` est enregistré lorsqu’une règle d’autorisation explicite est supprimée d’un élément de contenu via l’API REST.Pour plus d’informations, consultez [Méthodes d’autorisation](https://help.tableau.com/current/api/rest_api/fr-fr/REST/rest_api_ref_permissions.htm) dans l’aide de l’API REST Tableau.

Les autres manières de supprimer des autorisations sont enregistrées sous la forme d’événements différents :

- La suppression d’une fonctionnalité dans la boîte de dialogue Autorisations est enregistrée comme un événement `set_permissions` avec `permissionType` défini sur `unspecified`, car l’ensemble d’autorisations du bénéficiaire est entièrement remplacé.
- La suppression de contenu est enregistrée comme `delete_all_permissions`.
- La suppression d’un utilisateur ou d’un groupe est enregistrée comme `delete_permissions_grantee`.

Pour capturer toutes les suppressions d’autorisations, surveillez `set_permissions`, `delete_all_permissions` et `delete_permissions_grantee`.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>authorizableType</td><td>chaîne</td><td>Type de contenu dont les autorisations ont été modifiées, comme un projet ou un classeur</td></tr><tr><td>capabilityId</td><td>entier</td><td>ID de la capacité.Une capacité est la possibilité d’effectuer une action donnée sur un élément de contenu, par exemple afficher, filtrer, télécharger ou supprimer</td></tr><tr><td>capabilityValue</td><td>chaîne</td><td>Description de la capacité</td></tr><tr><td>contentId</td><td>entier</td><td>ID du contenu dont les autorisations ont été mises à jour</td></tr><tr><td>contentLuid</td><td>chaîne</td><td>LUID du contenu</td></tr><tr><td>contentName</td><td>chaîne</td><td>Nom du contenu dont les autorisations ont été mises à jour</td></tr><tr><td>granteeId</td><td>entier</td><td>ID du bénéficiaire</td></tr><tr><td>granteeLuid</td><td>chaîne</td><td>Le LUID du bénéficiaire.Cette valeur peut être null si le bénéficiaire a été récemment supprimé ou si le service de recherche LUID n’est pas disponible.L’attribut <code>granteeId</code> est toujours présent.</td></tr><tr><td>granteeType</td><td>chaîne</td><td>Type de bénéficiaire, utilisateur ou groupe</td></tr><tr><td>granteeValue</td><td>chaîne</td><td>La valeur d’autorisations mise à jour, telle que&nbsp;«&nbsp;user allow&nbsp;»&nbsp;ou «&nbsp;group allow&nbsp;»</td></tr><tr><td>isError</td><td>booléen</td><td>Indique si le scénario d’audit s’est terminé avec succès ou a échoué avec une erreur</td></tr></tbody></table>

## delete\_permissions\_grantee

L’événement `delete_permissions_grantee` est enregistré lorsque toutes les règles d’autorisation explicites pour un utilisateur ou un groupe sont supprimées, généralement lorsque l’utilisateur ou le groupe est supprimé.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>granteeId</td><td>entier</td><td>ID du bénéficiaire</td></tr><tr><td>granteeLuid</td><td>chaîne</td><td>Le LUID du bénéficiaire.Cette valeur peut être null si le bénéficiaire a été récemment supprimé ou si le service de recherche LUID n’est pas disponible.L’attribut <code>granteeId</code> est toujours présent.</td></tr><tr><td>granteeType</td><td>chaîne</td><td>Type de bénéficiaire, utilisateur ou groupe</td></tr><tr><td>isError</td><td>booléen</td><td>Indique si le scénario d’audit s’est terminé avec succès ou a échoué avec une erreur</td></tr></tbody></table>

## display\_sheet\_tabs

L’événement `display_sheet_tabs` est enregistré lorsque la valeur « Vues à onglets » est mise à jour sur un classeur.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>displayTabs</td><td>booléen</td><td>Indique si les feuilles du classeur sont affichées sous forme d’onglets ou non</td></tr><tr><td>isError</td><td>booléen</td><td>Indique si le scénario d’audit s’est terminé avec succès ou a échoué avec une erreur</td></tr><tr><td>workbookId</td><td>entier</td><td>ID du classeur</td></tr></tbody></table>

## move\_content

L’événement `move_content` est enregistré lorsque le contenu est déplacé, par exemple le déplacement d’un classeur entre des projets.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>contentId</td><td>entier</td><td>ID du contenu dont le propriétaire a changé</td></tr><tr><td>contentLuid</td><td>chaîne</td><td>LUID du contenu dont le propriétaire a changé</td></tr><tr><td>contentName</td><td>chaîne</td><td>Nom du contenu dont le propriétaire a changé</td></tr><tr><td>contentType</td><td>chaîne</td><td>Type de contenu, tel que la source de données, le classeur ou la vue</td></tr><tr><td>isError</td><td>booléen</td><td>Indique si le scénario d’audit s’est terminé avec succès ou a échoué avec une erreur</td></tr><tr><td>newContainerLuid</td><td>chaîne</td><td>LUID du nouveau conteneur</td></tr><tr><td>newContainerType</td><td>chaîne</td><td>Nouveau type de conteneur, tel qu’un projet</td></tr><tr><td>oldContainerLuid</td><td>chaîne</td><td>LUID du conteneur précédent</td></tr><tr><td>oldContainerType</td><td>chaîne</td><td>Type de conteneur précédent, tel qu’un projet</td></tr></tbody></table>

## project\_lock\_unlock

L’événement `project_lock_unlock` est consigné lors du verrouillage ou du déverrouillage des autorisations de projet.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>controllingProjectLuid</td><td>chaîne</td><td>LUID du projet qui contrôle les autorisations pour le projet imbriqué</td></tr><tr><td>isError</td><td>booléen</td><td>Indique si le scénario d’audit s’est terminé avec succès ou a échoué avec une erreur</td></tr><tr><td>projectLuid</td><td>chaîne</td><td>LUID du projet</td></tr><tr><td>projectOperation</td><td>chaîne</td><td>Opération de projet, verrouillage ou déverrouillage</td></tr></tbody></table>

## set\_permissions

L’événement `set_permissions` est enregistré lorsqu’une règle d’autorisation est créée ou mise à jour pour un élément de contenu, généralement lorsque vous enregistrez les modifications dans la boîte de dialogue Autorisations.La suppression d’une règle d’autorisation est également enregistrée sous cet événement, avec `permissionType` défini sur `unspecified`.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>authorizableType</td><td>chaîne</td><td><p>Type de contenu dont les autorisations ont été modifiées, comme un projet ou un classeur</p></td></tr><tr><td>capabilityId</td><td>entier</td><td>ID de la capacité.Une fonctionnalité est la capacité d’effectuer une action donnée sur un élément de contenu, par exemple afficher, filtrer, télécharger ou supprimer.</td></tr><tr><td>capabilityValue</td><td>chaîne</td><td>Description de la capacité</td></tr><tr><td>contentId</td><td>entier</td><td>ID du contenu dont les autorisations ont été définies</td></tr><tr><td>contentLuid</td><td>chaîne</td><td>LUID de l’élément de contenu</td></tr><tr><td>contentName</td><td>chaîne</td><td>Nom du contenu dont les autorisations ont été définies</td></tr><tr><td>granteeId</td><td>entier</td><td>ID du bénéficiaire</td></tr><tr><td>granteeLuid</td><td>chaîne</td><td>Le LUID du bénéficiaire.Cette valeur peut être null si le bénéficiaire a été récemment supprimé ou si le service de recherche LUID n’est pas disponible.L’attribut <code>granteeId</code> est toujours présent.</td></tr><tr><td>granteeType</td><td>chaîne</td><td>Type de bénéficiaire, utilisateur ou groupe</td></tr><tr><td>granteeValue</td><td>chaîne</td><td>Valeur de set_permissions, telle que&nbsp;«&nbsp;user allow&nbsp;»&nbsp;ou «&nbsp;group allow&nbsp;»</td></tr><tr><td>isError</td><td>booléen</td><td>Indique si le scénario d’audit s’est terminé avec succès ou a échoué avec une erreur</td></tr><tr><td>permissionType</td><td>chaîne</td><td>Type d’autorisation.Une valeur <code>explicit</code> signifie qu’une règle Autoriser ou Refuser a été définie.Une valeur <code>unspecified</code> signifie qu’une règle a été supprimée ou définie sur Hérité.</td></tr></tbody></table>

## update\_permissions

L’événement `update_permissions` est enregistré lorsqu’une règle d’autorisation explicite est mise à jour pour un élément de contenu.

**Remarque :** obsolète en octobre 2024.Utilisez l’événement [set\_permissions](#set-permissions) à la place.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>authorizableType</td><td>chaîne</td><td>Type de contenu dont les autorisations ont été modifiées, comme un projet ou un classeur</td></tr><tr><td>capabilityId</td><td>entier</td><td>ID de la capacité.Une capacité est la possibilité d’effectuer une action donnée sur un élément de contenu, par exemple afficher, filtrer, télécharger ou supprimer</td></tr><tr><td>capabilityValue</td><td>chaîne</td><td>Description de la capacité</td></tr><tr><td>contentId</td><td>entier</td><td>ID du contenu dont les autorisations ont été mises à jour</td></tr><tr><td>contentLuid</td><td>chaîne</td><td>LUID du contenu</td></tr><tr><td>contentName</td><td>chaîne</td><td>Nom du contenu dont les autorisations ont été mises à jour</td></tr><tr><td>granteeId</td><td>entier</td><td>ID du bénéficiaire</td></tr><tr><td>granteeLuid</td><td>chaîne</td><td>LUID du bénéficiaire</td></tr><tr><td>granteeType</td><td>chaîne</td><td>Type de bénéficiaire, utilisateur ou groupe</td></tr><tr><td>granteeValue</td><td>chaîne</td><td>La valeur d’autorisations mise à jour, telle que&nbsp;«&nbsp;user allow&nbsp;»&nbsp;ou «&nbsp;group allow&nbsp;»</td></tr><tr><td>isError</td><td>booléen</td><td>Indique si le scénario d’audit s’est terminé avec succès ou a échoué avec une erreur</td></tr><tr><td>permissionType</td><td>chaîne</td><td>Type d’autorisation, explicite ou non spécifié</td></tr></tbody></table>

## update\_permissions\_template

L’événement `update_permissions_template` est enregistré lorsqu’un modèle d’autorisation pour un projet est mis à jour.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>authorizableType</td><td>chaîne</td><td>Type de contenu dont les autorisations ont été modifiées, comme un projet ou un classeur</td></tr><tr><td>capabilityId</td><td>entier</td><td>ID de la capacité.Une capacité est la possibilité d’effectuer une action donnée sur un élément de contenu, par exemple afficher, filtrer, télécharger ou supprimer</td></tr><tr><td>capabilityValue</td><td>chaîne</td><td>Description de la capacité</td></tr><tr><td>contentId</td><td>entier</td><td>ID du contenu dont les autorisations ont été mises à jour</td></tr><tr><td>contentLuid</td><td>chaîne</td><td>LUID du contenu</td></tr><tr><td>contentName</td><td>chaîne</td><td>Nom du contenu dont les autorisations ont été mises à jour</td></tr><tr><td>granteeId</td><td>entier</td><td>ID du bénéficiaire</td></tr><tr><td>granteeLuid</td><td>chaîne</td><td>Le LUID du bénéficiaire.Cette valeur peut être null si le bénéficiaire a été récemment supprimé ou si le service de recherche LUID n’est pas disponible.L’attribut <code>granteeId</code> est toujours présent.</td></tr><tr><td>granteeType</td><td>chaîne</td><td>Type de bénéficiaire, utilisateur ou groupe</td></tr><tr><td>granteeValue</td><td>chaîne</td><td>La valeur d’autorisations mise à jour, telle que&nbsp;«&nbsp;user allow&nbsp;»&nbsp;ou «&nbsp;group allow&nbsp;»</td></tr><tr><td>isError</td><td>booléen</td><td>Indique si le scénario d’audit s’est terminé avec succès ou a échoué avec une erreur</td></tr><tr><td>permissionType</td><td>chaîne</td><td>Type d’autorisation.Une valeur <code>explicit</code> signifie qu’une règle Autoriser ou Refuser a été définie.Une valeur <code>unspecified</code> signifie qu’une règle a été supprimée ou définie sur Hérité.</td></tr><tr><td>templateType</td><td>chaîne</td><td>Type de modèle d’autorisation utilisé pour modifier les autorisations, tel que classeur ou source de données</td></tr></tbody></table>

## user\_create\_delete

L’événement `user_create_delete` est enregistré lors de la création ou de la suppression d’un utilisateur.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>forUserName</td><td>chaîne</td><td>Nom de l’utilisateur dont le compte a été créé, mis à jour ou supprimé</td></tr><tr><td>isError</td><td>booléen</td><td>Indique si le scénario d’audit s’est terminé avec succès ou a échoué avec une erreur</td></tr><tr><td>siteRole</td><td>chaîne</td><td>Rôle sur le site de l’utilisateur.Détermine le niveau maximum d’accès qu’un utilisateur peut avoir sur le site</td></tr><tr><td>targetUserId</td><td>entier</td><td>ID de l’utilisateur dont le compte a été créé, mis à jour ou supprimé</td></tr><tr><td>targetUserLuid</td><td>chaîne</td><td>LUID de l’utilisateur dont le compte a été créé, mis à jour ou supprimé</td></tr><tr><td>userOperation</td><td>chaîne</td><td>Action effectuée sur un utilisateur, création, suppression ou modification d’un rôle sur le site</td></tr></tbody></table>