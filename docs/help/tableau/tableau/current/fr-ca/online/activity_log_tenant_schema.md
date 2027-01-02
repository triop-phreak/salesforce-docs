---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 686a97b0c0367fcea094f3099c55efe4c084e541ce42a5311d1bb1b479490eaa
title: Référence du type d’événement de locataire du fichier journal d’activité
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/activity_log_tenant_schema.md
canonical_url: https://help.tableau.com/current/online/fr-ca/activity_log_tenant_schema.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5e67fd04ec1365d1e21a1a61e9021ccf72e49b4c8dc08594421985eb9a5f572e
description: Reference of Activity Log tenant event types and attributes for auditing activity in Tableau Cloud.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Référence du type d’événement de locataire du fichier journal d’activité

Cette rubrique décrit les types d’événements de locataire et les attributs du fichier journal d’activité. Pour des informations sur les événements de site, consultez [Référence du type d’événement de site du journal d’activité](https://help.tableau.com/current/online/fr-ca/activity_log_schema.htm).

## Détails concernant le type d’événement

Le contenu suivant décrit les types d’événements de locataire et les attributs dans le fichier journal d’activité. Utilisez la liste alphabétique des types d’événements sur la droite, ou **ctrl/cmd-f** pour accéder directement aux mots-clés que vous avez en tête.

**Remarque :** Les horodatages des événements sont enregistrés au format ISO 8601 (UTC).

## Attributs courants

La table contient les attributs courants de tous les événements de locataire du fichier journal d’activité. Pour les attributs spécifiques à un événement, consultez les tables d’événements individuelles dans la présente rubrique.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>eventId</td><td>string</td><td>Identifiant unique de l’événement</td></tr><tr><td>eventOutcome</td><td>chaîne</td><td>Représente le résultat final de l’opération. Valeur possibles&nbsp;:<ul><li><b>succès&nbsp;:</b> L’opération tentée s’est terminée avec succès.</li><li><b>non autorisé&nbsp;:</b> L’utilisateur émetteur n’était pas autorisé à effectuer l’opération.</li><li><b>erreur_client&nbsp;:</b> L’opération a échoué en raison d’une cause imputable au client ou à l’appelant. Par exemple, des paramètres de requête d’API non valides, l’expiration de la connexion client ou une limitation.</li><li><b>erreur_interne&nbsp;:</b> L’opération a échoué en raison d’une erreur interne inattendue.</li></ul></td></tr><tr><td>eventOutcomeReason</td><td>chaîne</td><td>Fournit des détails supplémentaires sur le résultat de l’événement</td></tr><tr><td>eventProcessedTime</td><td>string</td><td>Horodatage du moment auquel l’événement est devenu disponible dans le journal d’activité. Pour voir l’horodatage du moment auquel l’événement s’est produit, utilisez l’attribut <code>eventTime</code>.</td></tr><tr><td>eventTime</td><td>chaîne</td><td>Horodatage du moment où l’événement s’est produit</td></tr><tr><td>eventType</td><td>string</td><td>Type d’événement</td></tr><tr><td>eventVersion</td><td>string</td><td>Version du schéma de l’événement</td></tr><tr><td>initiatingSessionId</td><td>chaîne</td><td>Identifiant de la session de l’utilisateur qui a lancé l’opération</td></tr><tr><td>initiatingUrl</td><td>chaîne</td><td>URL associée à la requête qui a lancé l’opération, telle que l’URL d’un point de terminaison d’API REST qui a été invoqué.</td></tr><tr><td>initiatingUserAgent</td><td>chaîne</td><td>En-tête de l’agent utilisateur HTTP associé à la requête qui a lancé l’opération</td></tr><tr><td>initiatingUserDisplayName</td><td>chaîne</td><td>Nom d’affichage de l’utilisateur qui a lancé l’opération</td></tr><tr><td>initiatingUserEmail</td><td>chaîne</td><td>Adresse de courriel de l’utilisateur qui a lancé l’opération</td></tr><tr><td>initialisationUserId</td><td>chaîne</td><td>Identifiant de l’utilisateur qui a lancé l’opération</td></tr><tr><td>initiatingUserIpAddress</td><td>chaîne</td><td>Adresse IP du client distant de la requête qui a lancé l’opération. Adresse IPv4 ou adresse IPv6 valide.</td></tr><tr><td>initiatingUserRole</td><td>chaîne</td><td>Rôle ou niveau de privilège ayant autorisé l’utilisateur émetteur à effectuer l’opération</td></tr><tr><td>podUri</td><td>chaîne</td><td>Identifiant de ressource uniforme (URI) du pod où l’opération s’est produite</td></tr><tr><td>siteId</td><td>chaîne</td><td>Identifiant du site où l’opération s’est produite</td></tr><tr><td>siteName</td><td>chaîne</td><td>Nom du site où l’opération s’est produite</td></tr><tr><td>siteUri</td><td>chaîne</td><td>Identifiant de ressource uniforme (URI) du site où l’opération s’est produite</td></tr><tr><td>tenantId</td><td>chaîne</td><td>Identifiant du locataire où l’opération s’est produite</td></tr><tr><td>tenantName</td><td>chaîne</td><td>Nom du locataire où l’opération s’est produite</td></tr><tr><td>tenantUri</td><td>chaîne</td><td>Identifiant de ressource uniforme (URI) du locataire où l’opération s’est produite</td></tr><tr><td>traceUuid</td><td>chaîne</td><td>UUID généré automatiquement et identique pour tous les événements d’un lot, par exemple plusieurs autorisations modifiées par une seule action de l’utilisateur.</td></tr></tbody></table>

## batch\_revoke\_personal\_access\_token

L’événement `batch_revoke_personal_access_token` se produit lorsqu’un locataire est suspendu ou supprimé, ou qu’un utilisateur est supprimé.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>patUserId</td><td>chaîne</td><td>Identifiant de l’utilisateur dont les PAT ont été révoqués. Non inclus si les PAT ont été révoqués pour l’ensemble du locataire.</td></tr></tbody></table>

## batch\_revoke\_session

L’événement `batch_revoke_sessions` se produit lorsque toutes les sessions associées à un locataire ou à un utilisateur sont révoquées.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>sessionUserId</td><td>chaîne</td><td>Identifiant de l’utilisateur dont les sessions ont été révoquées. Non inclus si les sessions ont été révoquées pour l’ensemble du locataire.</td></tr></tbody></table>

## create\_or\_update\_oidc\_config

L’événement `create_or_update_oidc_config` se produit lorsque la configuration d’OIDC change.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>isSecretUpdated</td><td>bool</td><td>Indique si le secret a été mis à jour. La valeur réelle du secret n’est pas enregistrée. Cet attribut aide les administrateurs à faire le suivi des changements dans leur organisation, tels que ceux qui affectent les fonctionnalités du système ou qui garantissent que les rotations secrètes programmées sont effectuées correctement.</td></tr><tr><td>newSettingsValue</td><td>chaîne</td><td>Nouveaux paramètres de configuration d’OIDC</td></tr><tr><td>oldSettingsValue</td><td>chaîne</td><td>Anciens paramètres de configuration d’OIDC</td></tr><tr><td>resourceId</td><td>chaîne</td><td>Identifiant de ressource d’une configuration d’OIDC</td></tr></tbody></table>

## create\_or\_update\_saml\_config

L’événement `create_or_update_saml_config` se produit lorsque la configuration de SAML change.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>newSettingsValue</td><td>chaîne</td><td>Nouveaux paramètres de configuration de SAML</td></tr><tr><td>oldSettingsValue</td><td>chaîne</td><td>Anciens paramètres de configuration de SAML</td></tr><tr><td>resourceId</td><td>chaîne</td><td>Identifiant de ressource d’une configuration de SAML</td></tr></tbody></table>

## create\_or\_update\_uat\_configuration

L’événement `create_or_update_uat_configuration` se produit lorsque des modifications sont apportées à la configuration du jeton Web JSON (JWT) du jeton d’accès unifié (UAT). Cet événement permet d’effectuer le suivi des modifications de conformité de sécurité et de résolution des problèmes.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>configId</td><td>chaîne</td><td>Identifiant unique (UUID) de la configuration du JWT du jeton&nbsp;UAT</td></tr><tr><td>isSecretUpdated</td><td>bool</td><td>Indique si le secret a été mis à jour. La valeur réelle du secret n’est pas enregistrée. Cet attribut permet aux administrateurs de suivre les modifications apportées aux valeurs de clé publique ou de jwks_uri.</td></tr><tr><td>issuer</td><td>chaîne</td><td>Valeur de revendication de l’émetteur du JWT. Utilisée pour identifier le fournisseur d’identité concerné par le changement de configuration.</td></tr><tr><td>newSettingsValue</td><td>chaîne</td><td>Nouveaux paramètres de configuration du JWT du jeton&nbsp;AUT. Les valeurs sont sérialisées en JSON et excluent les clés sensibles comme publicKey et publicKeyActive.</td></tr><tr><td>oldSettingsValue</td><td>chaîne</td><td>Anciens paramètres de configuration du JWT du jeton&nbsp;AUT. Les valeurs sont sérialisées en JSON et excluent les clés sensibles comme publicKey et publicKeyActive.</td></tr></tbody></table>

## create\_personal\_access\_token

L’événement `create_personal_access_token` se produit lorsqu’un jeton d’accès personnel (PAT) est généré.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>expiresAt</td><td>chaîne</td><td>Horodatage de l’expiration du PAT. Non inclus en cas d’échec de la tentative de création.</td></tr><tr><td>tokenId</td><td>chaîne</td><td>Identifiant du PAT créé. Non inclus en cas d’échec de la tentative de création.</td></tr><tr><td>tokenName</td><td>chaîne</td><td>Nom du PAT</td></tr></tbody></table>

## create\_private\_connection

L’événement `create_private_connection` se produit lorsqu’une connexion privée est créée.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>description</td><td>chaîne</td><td>Description de la connexion privée</td></tr><tr><td>endpointServiceName</td><td>chaîne</td><td>Nom du service de point de terminaison AWS de la connexion privée</td></tr><tr><td>name</td><td>chaîne</td><td>Nom de la connexion privée</td></tr><tr><td>privateConnectionId</td><td>chaîne</td><td>Identifiant de la connexion privée créée</td></tr><tr><td>region</td><td>chaîne</td><td>Zone géographique AWS où la connexion privée a été créée</td></tr></tbody></table>

## create\_site

L’événement `create_site` se produit lorsqu’un site est créé dans un locataire.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td colspan="3">Cet événement utilise uniquement les attributs courants. Pour plus d’informations, consultez la section <a href="#common-attributes">Attributs courants</a> dans cette rubrique.</td></tr></tbody></table>

## create\_tenant

L’événement `create_tenant` se produit lorsqu’un locataire est créé.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td colspan="3">Cet événement utilise uniquement les attributs courants. Pour plus d’informations, consultez la section <a href="#common-attributes">Attributs courants</a> dans cette rubrique.</td></tr></tbody></table>

## create\_user

L’événement `create_user` se produit lorsqu’un nouvel utilisateur est créé dans un locataire.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>email</td><td>chaîne</td><td>Courriel de l’utilisateur ajouté au locataire</td></tr><tr><td>language</td><td>chaîne</td><td>Code de langue de l’utilisateur ajouté au locataire</td></tr><tr><td>locale</td><td>chaîne</td><td>Code de paramètres régionaux de l’utilisateur ajouté au locataire</td></tr><tr><td>userId</td><td>chaîne</td><td>Identifiant unique de l’utilisateur ajouté au locataire</td></tr><tr><td>userName</td><td>chaîne</td><td>Nom d’utilisateur de l’utilisateur ajouté au locataire</td></tr></tbody></table>

## create\_uat\_revocation

L’événement `create_uat_revocation` se produit lorsqu’un jeton Web JSON (JWT) est ajouté à la liste bloquée. Cet événement permet d’effectuer le suivi des modifications de conformité de sécurité et de contrôle d’accès.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>revokedJwtRecords</td><td>chaîne</td><td>Tableau JSON d’enregistrements de JWT ajoutés à la liste bloquée. Chaque enregistrement contient un «&nbsp;jti&nbsp;» (ID du JWT) et un «&nbsp;exp&nbsp;» (horodatage Unix d’expiration en secondes).</td></tr></tbody></table>

## delete\_oidc\_config

L’événement `delete_oidc_config` se produit lorsque la configuration d’OIDC est supprimée.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>idpConfigurationId</td><td>chaîne</td><td>Identifiant de la configuration du fournisseur d’identité</td></tr><tr><td>idpConfigurationName</td><td>chaîne</td><td>Nom de la configuration du fournisseur d’identité</td></tr><tr><td>resourceId</td><td>chaîne</td><td>Identifiant de ressource de la configuration d’OIDC</td></tr></tbody></table>

## delete\_private\_connection

L’événement `delete_private_connection` se produit lorsqu’une connexion privée est supprimée dans un locataire.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>privateConnectionId</td><td>chaîne</td><td>Identifiant de la connexion privée supprimée</td></tr></tbody></table>

## delete\_saml\_config

L’événement `delete_saml_config` se produit lorsque la configuration d’SAML est supprimée.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>idpConfigurationId</td><td>chaîne</td><td>Identifiant de la configuration du fournisseur d’identité</td></tr><tr><td>idpConfigurationName</td><td>chaîne</td><td>Nom de la configuration du fournisseur d’identité</td></tr><tr><td>resourceId</td><td>chaîne</td><td>Identifiant de ressource de la configuration d’SAML</td></tr></tbody></table>

## delete\_site

L’événement `delete_site` se produit lorsqu’un site est supprimé dans un locataire.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td colspan="3">Cet événement utilise uniquement les attributs courants. Pour plus d’informations, consultez la section <a href="#common-attributes">Attributs courants</a> dans cette rubrique.</td></tr></tbody></table>

## delete\_tenant

L’événement `delete_tenant` se produit lorsqu’un locataire est supprimé.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td colspan="3">Cet événement utilise uniquement les attributs courants. Pour plus d’informations, consultez la section <a href="#common-attributes">Attributs courants</a> dans cette rubrique.</td></tr></tbody></table>

## delete\_user

L’événement `delete_user` se produit lorsqu’un utilisateur est supprimé dans un locataire.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>email</td><td>chaîne</td><td>Courriel de l’utilisateur supprimé</td></tr><tr><td>userId</td><td>chaîne</td><td>Identifiant de l’utilisateur supprimé</td></tr><tr><td>userName</td><td>chaîne</td><td>Nom d’utilisateur de l’utilisateur supprimé</td></tr></tbody></table>

## delete\_uat\_configuration

L’événement `delete_uat_configuration` se produit lorsqu’on supprime une configuration du jeton Web JSON (JWT) pour un fournisseur d’identité. Cet événement permet d’effectuer le suivi des modifications de conformité de sécurité et de surveillance d’accès.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>configId</td><td>chaîne</td><td>Identifiant unique (UUID) de la configuration supprimée du JWT du jeton&nbsp;UAT</td></tr><tr><td>issuer</td><td>chaîne</td><td>Valeur de revendication de l’émetteur du JWT de la configuration supprimée. Permet d’identifier le fournisseur d’identité concerné.</td></tr></tbody></table>

## delete\_uat\_revocation

L’événement `delete_uat_revocation` se produit lorsqu’un jeton Web JSON (JWT) est supprimé de la liste bloquée.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>jti</td><td>chaîne</td><td>ID du JWT supprimé de la liste bloquée</td></tr></tbody></table>

## get\_sites

L’événement `get_sites` se produit lorsqu’une liste de sites sous un locataire est demandée.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td colspan="3">Cet événement utilise uniquement les attributs courants. Pour plus d’informations, consultez la section <a href="#common-attributes">Attributs courants</a> dans cette rubrique.</td></tr></tbody></table>

## get\_users

L’événement `get_user` se produit lorsqu’une liste d’utilisateurs dans un locataire ou un site est demandée.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td colspan="3">Cet événement utilise uniquement les attributs courants. Pour plus d’informations, consultez la section <a href="#common-attributes">Attributs courants</a> dans cette rubrique.</td></tr></tbody></table>

## jwt\_login

L’événement `jwt_login` se produit lors de votre connexion à Tableau Cloud Manager (TCM) à l’aide d’un jeton Web JSON (JWT).

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>jti</td><td>chaîne</td><td>Revendication de l’ID du JWT. Utilisé pour effectuer le suivi du jeton lors de la connexion à TCM.</td></tr><tr><td>jwtType</td><td>chaîne</td><td>Type de JWT utilisé pour la demande de connexion</td></tr><tr><td>newSessionId</td><td>chaîne</td><td>Identifiant de la session créée par la demande de connexion. Cet attribut n’est pas inclus pour les tentatives de connexion ayant échoué.</td></tr></tbody></table>

## list\_personal\_access\_tokens

L’événement `list_personal_access_tokens` se produit lorsque tous les jetons d’accès personnel (PAT) valides dans Tableau Cloud Manager (TCM) sont demandés.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td colspan="3">Cet événement utilise uniquement les attributs courants. Pour plus d’informations, consultez la section <a href="#common-attributes">Attributs courants</a> dans cette rubrique.</td></tr></tbody></table>

## merge\_tenant

L’événement `merge_tenant` se produit lorsqu’un locataire Tableau Cloud Manager est fusionné dans un autre locataire. Cette consolidation permet aux administrateurs de nuage de gérer tous les sites sous un seul locataire et de bénéficier d’une gouvernance unifiée.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>sourceTenantId</td><td>chaîne</td><td>Identifiant du locataire source dans l’opération de fusion</td></tr><tr><td>sourceTenantName</td><td>chaîne</td><td>Nom du locataire source dans l’opération de fusion</td></tr><tr><td>sourceTenantUri</td><td>chaîne</td><td>Identifiant de ressource uniforme (URI) du locataire source dans l’opération de fusion</td></tr></tbody></table>

## migrate\_site

L’événement `migrate_site` se produit lorsqu’un site est migré vers un locataire.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td colspan="3">Cet événement utilise uniquement les attributs courants. Pour plus d’informations, consultez la section <a href="#common-attributes">Attributs courants</a> dans cette rubrique.</td></tr></tbody></table>

## personal\_access\_token\_login

L’événement `personal_access_token_login` se produit lorsqu’un jeton d’accès personnel (PAT) est utilisé pour se connecter à Tableau Cloud Manager.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>newSessionId</td><td>chaîne</td><td>Identifiant de la session créée par cette demande de connexion. Non inclus en cas d’échec de la connexion.</td></tr><tr><td>tokenId</td><td>chaîne</td><td>Identifiant du PAT utilisé pour la connexion</td></tr><tr><td>tokenName</td><td>chaîne</td><td>Nom du PAT</td></tr></tbody></table>

## reactivate\_site

L’événement `reactivate_site` se produit lorsqu’un site d’un locataire est réactivé.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td colspan="3">Cet événement utilise uniquement les attributs courants. Pour plus d’informations, consultez la section <a href="#common-attributes">Attributs courants</a> dans cette rubrique.</td></tr></tbody></table>

## revoke\_personal\_access\_token

L’événement `revoke_personal_access_token` se produit lorsqu’un jeton d’accès personnel (PAT) est révoqué dans Tableau Cloud Manager.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>tokenId</td><td>chaîne</td><td>Identifiant du PAT révoqué.</td></tr><tr><td>tokenName</td><td>chaîne</td><td>Nom du PAT</td></tr></tbody></table>

## revoke\_session

L’événement `revoke_session` se produit lorsqu’un utilisateur est déconnecté à cause d’une session révoquée, par exemple, un utilisateur qui se déconnecte explicitement ou une session qui expire.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td colspan="3">Cet événement utilise uniquement les attributs courants. Pour plus d’informations, consultez la section <a href="#common-attributes">Attributs courants</a> dans cette rubrique.</td></tr></tbody></table>

## site\_capacity\_change

L’événement `site_capacity_change` se produit lors de la modification de l’allocation de capacité d’un site spécifique. Chaque événement s’applique à un seul type de capacité. La modification de capacités multiples produit un événement distinct pour chacune d’elle.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>capacityName</td><td>string</td><td>Nom canonique du type de capacité qui a été modifié</td></tr><tr><td>newCapacityAmount</td><td>integer</td><td>Volume de la nouvelle capacité allouée au site</td></tr><tr><td>oldCapacityAmount</td><td>integer</td><td>Volume de la capacité précédente allouée au site</td></tr></tbody></table>

## site\_capacity\_default\_change

L’événement `site_capacity_default_change` se produit lorsqu’on modifie l’allocation de capacité par défaut du site au niveau du locataire. La valeur par défaut s’applique aux nouveaux sites ajoutés au locataire et ne modifie pas les sites existants. Comme la modification détermine la valeur par défaut du locataire plutôt que de modifier un site spécifique, les attributs `siteId`, `siteName` et `siteUri` ont une valeur Null.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>capacityName</td><td>string</td><td>Nom canonique du type de capacité qui a été modifié</td></tr><tr><td>newCapacityAmount</td><td>integer</td><td>Volume de la nouvelle capacité par défaut</td></tr><tr><td>oldCapacityAmount</td><td>integer</td><td>Volume de la capacité précédente par défaut</td></tr></tbody></table>

## site\_limits\_change

L’événement `site_limits_change` se produit en cas de modification des limites de capacité des licences au niveau du site pour les rôles sur le site (Creator, Explorer ou Viewer).

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>newCreatorCapacity</td><td>integer</td><td>Nouvelle valeur pour la limite du rôle sur le site Creator. Non incluse si la nouvelle limite est la limite du nuage par défaut.</td></tr><tr><td>newCreatorCapacityIsDefaultCloudLimit</td><td>bool</td><td>La nouvelle limite du rôle Creator était définie sur la limite du nuage par défaut</td></tr><tr><td>newExplorerCapacity</td><td>integer</td><td>Nouvelle valeur pour la limite du rôle sur le site Explorer. Non incluse si la nouvelle limite est la limite du nuage par défaut.</td></tr><tr><td>newExplorerCapacityIsDefaultCloudLimit</td><td>bool</td><td>La nouvelle limite du rôle Explorer est définie sur la limite du nuage par défaut</td></tr><tr><td>newViewerCapacity</td><td>integer</td><td>Nouvelle valeur pour la limite du rôle sur le site Viewer. Non incluse si la nouvelle limite est la limite du nuage par défaut.</td></tr><tr><td>newViewerCapacityIsDefaultCloudLimit</td><td>bool</td><td>La nouvelle limite du rôle Viewer est définie sur la limite du nuage par défaut</td></tr><tr><td>oldCreatorCapacity</td><td>integer</td><td>Valeur précédente pour la limite du rôle sur le site Creator. Non incluse si la limite précédente était la limite du nuage par défaut.</td></tr><tr><td>oldCreatorCapacityIsDefaultCloudLimit</td><td>bool</td><td>La limite précédente du rôle Creator était définie sur la limite du nuage par défaut</td></tr><tr><td>oldExplorerCapacity</td><td>integer</td><td>Valeur précédente pour la limite du rôle sur le site Explorer. Non incluse si la limite précédente était la limite du nuage par défaut.</td></tr><tr><td>oldExplorerCapacityIsDefaultCloudLimit</td><td>bool</td><td>La limite précédente du rôle Explorer était définie sur la limite du nuage par défaut</td></tr><tr><td>oldViewerCapacity</td><td>integer</td><td>Valeur précédente pour la limite du rôle sur le site Viewer. Non incluse si la limite précédente était la limite du nuage par défaut.</td></tr><tr><td>oldViewerCapacityIsDefaultCloudLimit</td><td>bool</td><td>La limite précédente du rôle Viewer était définie sur la limite du nuage par défaut</td></tr></tbody></table>

## suspend\_site

L’événement `suspend_site` se produit lorsqu’un site d’un locataire est suspendu.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>suspensionSource</td><td>chaîne</td><td>Source de la suspension du site</td></tr></tbody></table>

## tcm\_activity\_log\_access

L’événement `tcm_activity_log_access` se produit lorsque les données du fichier journal d’activité de Tableau Cloud Manager (TCM) sont accessibles.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>eventProcessedTimeEnd</td><td>chaîne</td><td>Heure de fin (basée sur l’horodatage de traitement des événements) des données consultées. Si elles ne sont pas incluses, supposez que toutes les données disponibles ont été consultées.</td></tr><tr><td>eventProcessedTimeStart</td><td>chaîne</td><td>Heure de début (basée sur l’horodatage de traitement des événements) des données consultées. Si elles ne sont pas incluses, supposez que toutes les données disponibles ont été consultées.</td></tr><tr><td>eventTypeAccessed</td><td>chaîne</td><td>Type d’événements consultés. Si elles ne sont pas incluses, supposez que toutes les données disponibles ont été consultées.</td></tr></tbody></table>

## track\_private\_connection\_usage

L’événement `track_private_connection_usage` surveille l’utilisation de la connexion privée par un locataire, en enregistrant des données toutes les heures.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>endpointId</td><td>chaîne</td><td>Identifiant du point de terminaison du nuage privé virtuel (VPC) de la connexion privée</td></tr><tr><td>endpointServiceName</td><td>chaîne</td><td>Nom du service de point de terminaison AWS de la connexion privée</td></tr><tr><td>endpointServiceRegion</td><td>chaîne</td><td>Zone géographique de service du point de terminaison AWS de la connexion privée</td></tr><tr><td>usageQuantity</td><td>long</td><td>La quantité de données transférées par le biais d’une connexion privée, en octets. Cette valeur reflète l’utilisation au cours de l’heure précédant l’entrée du fichier journal.</td></tr></tbody></table>

## update\_personal\_access\_token

L’événement `update_personal_access_token` se produit lorsqu’un jeton d’accès personnel (PAT) est mis à jour.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>expiresAt</td><td>chaîne</td><td>Horodatage de l’expiration du PAT</td></tr><tr><td>tokenId</td><td>chaîne</td><td>Identifiant du PAT créé. Non inclus en cas d’échec de la tentative de création.</td></tr><tr><td>tokenName</td><td>chaîne</td><td>Nom du PAT</td></tr></tbody></table>

## update\_private\_connection

L’événement `update_private_connection` se produit lorsqu’une connexion privée est mise à jour.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>newDescription</td><td>chaîne</td><td>Nouvelle description de la connexion privée</td></tr><tr><td>newSiteIds</td><td>chaîne</td><td>Liste de valeurs séparées par des virgules des nouveaux identifiants de site de la connexion privée.</td></tr><tr><td>oldDescription</td><td>chaîne</td><td>Description précédente de la connexion privée</td></tr><tr><td>oldSiteIds</td><td>chaîne</td><td>Liste de valeurs séparées par des virgules des précédents identifiants de site de la connexion privée.</td></tr><tr><td>privateConnectionId</td><td>chaîne</td><td>Identifiant de la connexion privée mise à jour</td></tr></tbody></table>

## update\_session

L’événement `update_session` se produit en cas de mise à jour de l’heure d’expiration d’une session.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>expiresAt</td><td>chaîne</td><td>Nouvelle heure d’expiration de la session</td></tr></tbody></table>

## update\_tenant

L’événement `update_tenant` se produit en cas de mise à jour du nom ou du statut du locataire.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>newStatus</td><td>chaîne</td><td>Statut du locataire après la mise à jour</td></tr><tr><td>newTenantName</td><td>chaîne</td><td>Nom du locataire après la mise à jour</td></tr><tr><td>newTenantOrg62Id</td><td>chaîne</td><td>Identifiant du locataire Org62 après la mise à jour</td></tr><tr><td>newTenantUri</td><td>chaîne</td><td>Identifiant de ressource uniforme (URI) du locataire après la mise à jour</td></tr><tr><td>oldStatus</td><td>chaîne</td><td>Statut du locataire avant la mise à jour</td></tr><tr><td>oldTenantOrg62Id</td><td>chaîne</td><td>Identifiant du locataire Org62 avant la mise à jour</td></tr></tbody></table>

## update\_user

L’événement `update_user` se produit lorsqu’un utilisateur existant dans le locataire est mis à jour.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>newEmail</td><td>chaîne</td><td>Nouveau courriel de l’utilisateur</td></tr><tr><td>newLanguage</td><td>chaîne</td><td>Nouveau code de langue de l’utilisateur</td></tr><tr><td>newLocale</td><td>chaîne</td><td>Nouveau code de paramètres régionaux de l’utilisateur</td></tr><tr><td>oldEmail</td><td>chaîne</td><td>Courriel précédent de l’utilisateur</td></tr><tr><td>oldLanguage</td><td>chaîne</td><td>Code de langue précédent de l’utilisateur</td></tr><tr><td>oldLocale</td><td>chaîne</td><td>Code de paramètres régionaux précédent de l’utilisateur</td></tr><tr><td>userId</td><td>chaîne</td><td>Identifiant unique de l’utilisateur ajouté</td></tr><tr><td>userName</td><td>chaîne</td><td>Nom d’utilisateur de l’utilisateur ajouté au locataire</td></tr></tbody></table>

## update\_user\_site\_role

L’événement `update_user_site_role` se produit lorsque l’accès d’un utilisateur à un site est mis à jour, soit en ajoutant, en modifiant ou en supprimant son rôle sur le site.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>email</td><td>chaîne</td><td>Courriel de l’utilisateur ajouté au locataire</td></tr><tr><td>newIdp</td><td>chaîne</td><td>Nouvelle méthode d’authentification attribuée à l’utilisateur du site, ou valeur Null si l’utilisateur est supprimé du site.</td></tr><tr><td>newRole</td><td>chaîne</td><td>Nouveau rôle de l’utilisateur sur le site, ou valeur Null si l’utilisateur est supprimé du site.</td></tr><tr><td>oldIdp</td><td>chaîne</td><td>Méthode d’authentification précédente attribuée à l’utilisateur du site, ou valeur Null si l’utilisateur n’avait pas auparavant de rôle sur le site.</td></tr><tr><td>oldRole</td><td>chaîne</td><td>Rôle précédent de l’utilisateur sur le site, ou valeur Null si l’utilisateur n’avait pas auparavant de rôle sur le site.</td></tr><tr><td>userId</td><td>chaîne</td><td>Identifiant unique de l’utilisateur</td></tr><tr><td>userName</td><td>chaîne</td><td>Nom d’utilisateur de l’utilisateur ajouté au site</td></tr></tbody></table>

## update\_user\_tenant\_role

L’événement `update_user_tenant_role` se produit lorsque l’accès d’un utilisateur à un locataire est mis à jour, soit en ajoutant, en modifiant ou en supprimant le rôle d’administrateur de nuage.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>email</td><td>chaîne</td><td>Courriel de l’utilisateur ajouté au locataire</td></tr><tr><td>newIdp</td><td>chaîne</td><td>Nouvelle méthode d’authentification attribuée à l’utilisateur du locataire, ou valeur Null si l’utilisateur est supprimé du locataire.</td></tr><tr><td>newRole</td><td>chaîne</td><td>Nouveau rôle de l’utilisateur sur le locataire, ou valeur Null si l’utilisateur est supprimé du locataire.</td></tr><tr><td>oldIdp</td><td>chaîne</td><td>Méthode d’authentification précédente attribuée à l’utilisateur du locataire, ou valeur Null si l’utilisateur n’avait pas auparavant de rôle sur le locataire.</td></tr><tr><td>oldRole</td><td>chaîne</td><td>Rôle précédent de l’utilisateur sur le locataire, ou valeur Null si l’utilisateur n’avait pas auparavant de rôle sur le locataire.</td></tr><tr><td>userId</td><td>chaîne</td><td>Identifiant unique de l’utilisateur</td></tr><tr><td>userName</td><td>chaîne</td><td>Nom d’utilisateur de l’utilisateur ajouté au locataire</td></tr></tbody></table>

## user\_login\_create\_session

L’événement `user_login_create_session` se produit lorsqu’un utilisateur se connecte à Tableau Cloud Manager (TCM) via la page de connexion ou une autre connexion interactive.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>expiresAt</td><td>chaîne</td><td>Horodatage de l’expiration de la session. Non inclus en cas d’échec de la tentative de création.</td></tr><tr><td>idpId</td><td>chaîne</td><td>Identifiant du fournisseur d’identité, indiquant comment l’utilisateur est authentifié.</td></tr><tr><td>idpName</td><td>chaîne</td><td>Nom du fournisseur d’identité, indiquant comment l’utilisateur est authentifié.</td></tr><tr><td>newSessionId</td><td>chaîne</td><td>Nouvel identifiant de la clé de session. Non inclus en cas d’échec de la tentative de création.</td></tr></tbody></table>

## validate\_uat\_jwt

L’événement `validate_uat_jwt` se produit lors de la validation d’un jeton Web JSON (JWT).

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>configId</td><td>chaîne</td><td>ID de configuration du JWT utilisé pour la validation</td></tr><tr><td>jti</td><td>chaîne</td><td>Revendication de l’ID du JWT. Utilisé pour effectuer le suivi du jeton lors de la connexion.</td></tr><tr><td>jwtIssuer</td><td>chaîne</td><td>Revendication de l’émetteur (iss) du JWT</td></tr><tr><td>resourceId</td><td>chaîne</td><td>ID de la ressource transmise au point de terminaison de validation. Soit tenantId, soit siteId.</td></tr><tr><td>scope</td><td>chaîne</td><td>Revendication de la portée du JWT utilisé pour l’autorisation</td></tr><tr><td>tokenExpirationTime</td><td>chaîne</td><td>Valeur de revendication du délai d’expiration (exp) du JWT</td></tr><tr><td>username</td><td>chaîne</td><td>Nom d’utilisateur inclus dans le JWT</td></tr></tbody></table>