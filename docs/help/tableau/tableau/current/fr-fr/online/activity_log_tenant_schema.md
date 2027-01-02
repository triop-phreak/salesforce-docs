---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1a2791d5e2545849ad482491e3131a317c4fe0b8b4f800e92bd332f561428bd3
title: Référence des types d’événements de locataire dans le journal d’activité
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/activity_log_tenant_schema.md
canonical_url: https://help.tableau.com/current/online/fr-fr/activity_log_tenant_schema.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a9429cc64cffe54292fc38e37e901caa3752769b2778124563d82b558bc7b0a6
description: Reference of Activity Log tenant event types and attributes for auditing activity in Tableau Cloud.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Référence des types d’événements de locataire dans le journal d’activité

Cette rubrique décrit les types et les attributs des événements de locataire dans le journal d’activité. Pour des informations sur les événements de site, consultez [Référence des types d’événements de site dans le journal d’activité](https://help.tableau.com/current/online/fr-fr/activity_log_schema.htm).

## Détails du type d’événement

Le contenu suivant décrit les types et les attributs des événements de locataire dans le journal d’activité. Utilisez la liste alphabétique des types d’événements sur la droite, ou la commande **ctrl/cmd-f** pour accéder directement aux mots-clés que vous avez en tête.

**Remarque :** les horodatages des événements sont enregistrés au format ISO 8601 UTC.

## Attributs communs

Le tableau contient des attributs communs pour tous les types d’événements de locataire dans le journal d’activité. Pour les attributs spécifiques à un événement, consultez les tables d’événements individuelles dans cette rubrique.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>eventId</td><td>chaîne</td><td>Identifiant unique de l’événement</td></tr><tr><td>eventOutcome</td><td>chaîne</td><td>Représente le résultat final de l’opération. Voici les valeurs possibles&nbsp;:<ul><li><b>success&nbsp;:</b> l’opération tentée s’est correctement déroulée.</li><li><b>unauthorized&nbsp;:</b> l’utilisateur initiateur n’était pas autorisé à effectuer l’opération.</li><li><b>client_error&nbsp;:</b> l’opération a échoué en raison d’une cause imputable au client/appelant, par exemple des paramètres de demande d’API non valides, un délai d’expiration de la connexion client ou une limitation.</li><li><b>internal_error&nbsp;:</b> l’opération a échoué en raison d’une erreur interne inattendue.</li></ul></td></tr><tr><td>eventOutcomeReason</td><td>chaîne</td><td>Fournit des détails supplémentaires sur le résultat de l’événement</td></tr><tr><td>eventProcessedTime</td><td>chaîne</td><td>Horodatage du moment où l’événement était disponible dans le journal d’activité. Pour voir l’horodatage du moment où l’événement s’est produit, utilisez l’attribut <code>eventTime</code>.</td></tr><tr><td>eventTime</td><td>chaîne</td><td>Horodatage de l’événement</td></tr><tr><td>eventType</td><td>chaîne</td><td>Type d’événement</td></tr><tr><td>eventVersion</td><td>chaîne</td><td>Version de schéma de l’événement</td></tr><tr><td>initiatingSessionId</td><td>chaîne</td><td>Identifiant de la session de l’utilisateur qui a initié l’opération</td></tr><tr><td>initiatingUrl</td><td>chaîne</td><td>URL associée à la demande qui a initié l’opération, telle que l’URL d’un point de terminaison d’API REST qui a été invoqué.</td></tr><tr><td>initiatingUserAgent</td><td>chaîne</td><td>En-tête HTTP de l’agent utilisateur associé à la requête qui a initié l’opération</td></tr><tr><td>initiatingUserDisplayName</td><td>chaîne</td><td>Nom d’affichage de l’utilisateur qui a initié l’opération</td></tr><tr><td>initiatingUserEmail</td><td>chaîne</td><td>Adresse e-mail de l’utilisateur qui a initié l’opération</td></tr><tr><td>initiatingUserId</td><td>chaîne</td><td>Identifiant de l’utilisateur qui a initié l’opération</td></tr><tr><td>initiatingUserIpAddress</td><td>chaîne</td><td>Adresse IP du client distant de la demande qui a initié l’opération. Une adresse IPv4 ou IPv6 valide.</td></tr><tr><td>initiatingUserRole</td><td>chaîne</td><td>Rôle ou niveau de privilège qui a permis à l’utilisateur initiateur d’effectuer l’opération</td></tr><tr><td>podUri</td><td>chaîne</td><td>Identifiant de ressource uniforme (URI) du pod où l’opération a eu lieu</td></tr><tr><td>siteId</td><td>chaîne</td><td>Identifiant du site où l’opération a eu lieu</td></tr><tr><td>siteName</td><td>chaîne</td><td>Nom du site où l’opération a eu lieu</td></tr><tr><td>siteUri</td><td>chaîne</td><td>Identifiant de ressource uniforme (URI) du site où l’opération a eu lieu</td></tr><tr><td>tenantId</td><td>chaîne</td><td>Identifiant du locataire où l’opération a eu lieu</td></tr><tr><td>tenantName</td><td>chaîne</td><td>Nom du locataire où l’opération a eu lieu</td></tr><tr><td>tenantUri</td><td>chaîne</td><td>Identifiant de ressource uniforme (URI) du locataire où l’opération a eu lieu</td></tr><tr><td>traceUuid</td><td>chaîne</td><td>UUID généré automatiquement. Identique pour tous les événements d’un lot, tels que plusieurs autorisations modifiées par une seule action de l’utilisateur.</td></tr></tbody></table>

## batch\_revoke\_personal\_access\_token

L’événement `batch_revoke_personal_access_token` se produit lorsqu’un locataire est suspendu ou supprimé, ou qu’un utilisateur est supprimé.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>patUserId</td><td>chaîne</td><td>Identifiant de l’utilisateur dont les PAT ont été révoqués. Non inclus si les PAT ont été révoqués pour l’ensemble du locataire.</td></tr></tbody></table>

## batch\_revoke\_session

L’événement `batch_revoke_sessions` se produit lorsque toutes les sessions associées à un locataire ou à un utilisateur sont révoquées.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>sessionUserId</td><td>chaîne</td><td>Identifiant de l’utilisateur dont les sessions ont été révoquées. Non inclus si les séances ont été révoquées pour l’ensemble du locataire.</td></tr></tbody></table>

## create\_or\_update\_oidc\_config

L’événement `create_or_update_oidc_config` se produit en cas de changement des configurations OIDC.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>isSecretUpdated</td><td>booléen</td><td>Indique si le secret a été mis à jour. La valeur réelle du secret n’est pas enregistrée. Cet attribut aide les administrateurs à suivre les changements dans leur organisation, tels que ceux affectant les fonctionnalités du système ou garantissant que les rotations secrètes planifiées sont effectuées correctement.</td></tr><tr><td>newSettingsValue</td><td>chaîne</td><td>Nouveaux paramètres de configuration OIDC</td></tr><tr><td>oldSettingsValue</td><td>chaîne</td><td>Précédents paramètres de configuration OIDC</td></tr><tr><td>resourceId</td><td>chaîne</td><td>Identifiant de ressource d’une configuration OIDC</td></tr></tbody></table>

## create\_or\_update\_saml\_config

L’événement `create_or_update_saml_config` se produit en cas de changement des configurations SAML.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>newSettingsValue</td><td>chaîne</td><td>Nouveaux paramètres de configuration SAML</td></tr><tr><td>oldSettingsValue</td><td>chaîne</td><td>Précédents paramètres de configuration SAML</td></tr><tr><td>resourceId</td><td>chaîne</td><td>Identifiant de ressource d’une configuration SAML</td></tr></tbody></table>

## create\_or\_update\_uat\_configuration

L’événement `create_or_update_uat_configuration` se produit lorsque des modifications sont apportées à la configuration du jeton Web JSON (JWT) du jeton d’accès unifié (UAT). Cet événement est utilisé pour suivre les modifications de sécurité, de conformité et de résolution des problèmes.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>configId</td><td>chaîne</td><td>Identifiant unique (UUID) de la configuration UAT JWT</td></tr><tr><td>isSecretUpdated</td><td>booléen</td><td>Indique si le secret a été mis à jour. La valeur réelle du secret n’est pas enregistrée. Cet attribut aide les administrateurs à suivre les modifications apportées aux valeurs de clé publique ou de jwks_uri.</td></tr><tr><td>issuer</td><td>chaîne</td><td>Valeur de la réclamation de l’émetteur JWT. Utilisé pour identifier l’IdP affecté par le changement de configuration.</td></tr><tr><td>newSettingsValue</td><td>chaîne</td><td>Nouveaux paramètres de configuration UAT JWT. Les valeurs sont sérialisées JSON et excluent les clés sensibles, telles que publicKey et publicKeyActive.</td></tr><tr><td>oldSettingsValue</td><td>chaîne</td><td>Précédents paramètres de configuration UAT JWT. Les valeurs sont sérialisées JSON et excluent les clés sensibles, telles que publicKey et publicKeyActive.</td></tr></tbody></table>

## create\_personal\_access\_token

L’événement `create_personal_access_token` se produit lorsqu’un jeton d’accès personnel (PAT) est généré.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>expiresAt</td><td>chaîne</td><td>Horodatage d’expiration du jeton d’accès personnel. Non inclus si la tentative de création a échoué.</td></tr><tr><td>tokenId</td><td>chaîne</td><td>Identifiant du jeton d’accès personnel créé. Non inclus si la tentative de création a échoué.</td></tr><tr><td>tokenName</td><td>chaîne</td><td>Nom du jeton d’accès personnel</td></tr></tbody></table>

## create\_private\_connection

L’événement `create_private_connection` se produit lorsqu’une connexion privée est créée.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>description</td><td>chaîne</td><td>Description de la connexion privée</td></tr><tr><td>endpointServiceName</td><td>chaîne</td><td>Nom du service de point de terminaison AWS de la connexion privée</td></tr><tr><td>name</td><td>chaîne</td><td>Nom de la connexion privée</td></tr><tr><td>privateConnectionId</td><td>chaîne</td><td>Identifiant de la connexion privée créée</td></tr><tr><td>region</td><td>chaîne</td><td>Région AWS où la connexion privée est créée</td></tr></tbody></table>

## create\_site

L’événement `create_site` se produit lorsqu’un site est créé dans un locataire.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td colspan="3">Cet événement utilise uniquement les attributs communs. Pour plus d’informations, consultez la section <a href="#common-attributes">Attributs communs</a> dans cette rubrique.</td></tr></tbody></table>

## create\_tenant

L’événement `create_tenant` se produit lorsqu’un locataire est créé.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td colspan="3">Cet événement utilise uniquement les attributs communs. Pour plus d’informations, consultez la section <a href="#common-attributes">Attributs communs</a> dans cette rubrique.</td></tr></tbody></table>

## create\_user

L’événement `create_user` se produit lorsqu’un nouvel utilisateur est créé dans un locataire.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>email</td><td>chaîne</td><td>E-mail de l’utilisateur ajouté au locataire</td></tr><tr><td>language</td><td>chaîne</td><td>Code de la langue de l’utilisateur ajouté au locataire</td></tr><tr><td>locale</td><td>chaîne</td><td>Code des paramètres régionaux de l’utilisateur ajouté au locataire</td></tr><tr><td>userId</td><td>chaîne</td><td>Identificateur unique de l’utilisateur ajouté au locataire</td></tr><tr><td>userName</td><td>chaîne</td><td>Nom d’utilisateur de l’utilisateur ajouté au locataire</td></tr></tbody></table>

## create\_uat\_revocation

L’événement `create_uat_revocation` se produit lorsqu’un jeton Web JSON (JWT) est ajouté à la liste de blocage. Cet événement est utilisé pour suivre les modifications en matière de sécurité, de conformité et de contrôle d’accès.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>revokedJwtRecords</td><td>chaîne</td><td>Tableau JSON d’enregistrements JWT ajoutés à la liste de blocage. Chaque enregistrement contient « jti&nbsp;» (ID JWT) et «&nbsp;exp&nbsp;» (horodatage d’expiration en secondes d’époque Unix).</td></tr></tbody></table>

## delete\_oidc\_config

L’événement `delete_oidc_config` se produit lorsque la configuration OIDC est supprimée.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>idpConfigurationId</td><td>chaîne</td><td>Identifiant de la configuration IdP</td></tr><tr><td>idpConfigurationName</td><td>chaîne</td><td>Nom de la configuration IdP</td></tr><tr><td>resourceId</td><td>chaîne</td><td>Identifiant de la ressource de la configuration OIDC</td></tr></tbody></table>

## delete\_private\_connection

L’événement `delete_private_connection` se produit lorsqu’une connexion privée est supprimée dans un locataire.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>privateConnectionId</td><td>chaîne</td><td>Identifiant de la connexion privée supprimée</td></tr></tbody></table>

## delete\_saml\_config

L’événement `delete_saml_config` se produit lorsque la configuration SAML est supprimée.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>idpConfigurationId</td><td>chaîne</td><td>Identifiant de la configuration IdP</td></tr><tr><td>idpConfigurationName</td><td>chaîne</td><td>Nom de la configuration IdP</td></tr><tr><td>resourceId</td><td>chaîne</td><td>Identifiant de ressource de la configuration SAML</td></tr></tbody></table>

## delete\_site

L’événement `delete_site` se produit lorsqu’un site est supprimé d’un locataire.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td colspan="3">Cet événement utilise uniquement les attributs communs. Pour plus d’informations, consultez la section <a href="#common-attributes">Attributs communs</a> dans cette rubrique.</td></tr></tbody></table>

## delete\_tenant

L’événement `delete_tenant` se produit lorsqu’un locataire est supprimé.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td colspan="3">Cet événement utilise uniquement les attributs communs. Pour plus d’informations, consultez la section <a href="#common-attributes">Attributs communs</a> dans cette rubrique.</td></tr></tbody></table>

## delete\_user

L’événement `delete_user` se produit lorsqu’un utilisateur est supprimé d’un locataire.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>email</td><td>chaîne</td><td>Adresse e-mail de l’utilisateur supprimé</td></tr><tr><td>userId</td><td>chaîne</td><td>Identifiant de l’utilisateur supprimé</td></tr><tr><td>userName</td><td>chaîne</td><td>Nom d’utilisateur de l’utilisateur supprimé</td></tr></tbody></table>

## delete\_uat\_configuration

L’événement `delete_uat_configuration` se produit lorsqu’une configuration de jeton Web JSON (JWT) est supprimée pour un fournisseur d’identité (IdP). Cet événement est utilisé pour suivre les modifications de sécurité, de conformité et de surveillance des accès.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>configId</td><td>chaîne</td><td>Identifiant unique (UUID) de la configuration UAT JWT supprimée</td></tr><tr><td>issuer</td><td>chaîne</td><td>Valeur de revendication de l’émetteur JWT de la configuration supprimée. Utilisé pour identifier le fournisseur d’identités affecté.</td></tr></tbody></table>

## delete\_uat\_revocation

L’événement `delete_uat_revocation` se produit lorsqu’un jeton Web JSON (JWT) est supprimé de la liste de blocage.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>jti (en anglais seulement)</td><td>chaîne</td><td>ID JWT supprimé de la liste de blocage</td></tr></tbody></table>

## get\_sites

L’événement `get_sites` se produit lorsqu’une liste de sites sous un locataire est demandée.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td colspan="3">Cet événement utilise uniquement les attributs communs. Pour plus d’informations, consultez la section <a href="#common-attributes">Attributs communs</a> dans cette rubrique.</td></tr></tbody></table>

## get\_users

L’événement `get_user` se produit lorsqu’une liste d’utilisateurs au sein d’un locataire ou d’un site est demandée.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td colspan="3">Cet événement utilise uniquement les attributs communs. Pour plus d’informations, consultez la section <a href="#common-attributes">Attributs communs</a> dans cette rubrique.</td></tr></tbody></table>

## jwt\_login

L’événement `jwt_login` se produit lorsque vous vous connectez à Tableau Cloud Manager (TCM) à l’aide d’un jeton Web JSON (JWT).

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>jti (en anglais seulement)</td><td>chaîne</td><td>Revendication d’ID du JWT. Utilisé pour suivre le jeton lors de la connexion à TCM.</td></tr><tr><td>jwtType</td><td>chaîne</td><td>Type de JWT utilisé pour la demande de connexion</td></tr><tr><td>newSessionId</td><td>chaîne</td><td>ID de la session créée par la demande de connexion. Cet attribut n’est pas inclus pour les tentatives de connexion infructueuses.</td></tr></tbody></table>

## list\_personal\_access\_tokens

L’événement `list_personal_access_tokens` se produit lorsque tous les jetons d’accès personnels (PAT) valides dans Tableau Cloud Manager (TCM) sont demandés.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td colspan="3">Cet événement utilise uniquement les attributs communs. Pour plus d’informations, consultez la section <a href="#common-attributes">Attributs communs</a> dans cette rubrique.</td></tr></tbody></table>

## merge\_tenant

L’événement `merge_tenant` se produit lorsqu’un locataire Tableau Cloud Manager est fusionné avec un autre locataire. Cette consolidation permet aux administrateurs cloud de gérer tous les sites sous un seul locataire et de bénéficier d’une gouvernance unifiée.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>sourceTenantId</td><td>chaîne</td><td>Identifiant du locataire source dans l’opération de fusion</td></tr><tr><td>sourceTenantName</td><td>chaîne</td><td>Nom du locataire source dans l’opération de fusion</td></tr><tr><td>sourceTenantUri</td><td>chaîne</td><td>Identifiant de ressource uniforme (URI) du locataire source dans l’opération de fusion</td></tr></tbody></table>

## migrate\_site

L’événement `migrate_site` se produit lorsqu’un site est migré vers un locataire.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td colspan="3">Cet événement utilise uniquement les attributs communs. Pour plus d’informations, consultez la section <a href="#common-attributes">Attributs communs</a> dans cette rubrique.</td></tr></tbody></table>

## personal\_access\_token\_login

L’événement `personal_access_token_login` se produit lorsqu’un jeton d’accès personnel (PAT) est utilisé pour la connexion à Tableau Cloud Manager.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>newSessionId</td><td>chaîne</td><td>Identifiant de la session créée par cette demande de connexion. Non inclus si la connexion a échoué.</td></tr><tr><td>tokenId</td><td>chaîne</td><td>Identifiant du jeton d’accès personnel utilisé pour la connexion</td></tr><tr><td>tokenName</td><td>chaîne</td><td>Nom du jeton d’accès personnel</td></tr></tbody></table>

## reactivate\_site

L’événement `reactivate_site` se produit lorsqu’un site d’un locataire est réactivé.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td colspan="3">Cet événement utilise uniquement les attributs communs. Pour plus d’informations, consultez la section <a href="#common-attributes">Attributs communs</a> dans cette rubrique.</td></tr></tbody></table>

## revoke\_personal\_access\_token

L’événement `revoke_personal_access_token` se produit lorsqu’un jeton d’accès personnel (PAT) est révoqué dans Tableau Cloud Manager.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>tokenId</td><td>chaîne</td><td>Identifiant du jeton d’accès personnel révoqué</td></tr><tr><td>tokenName</td><td>chaîne</td><td>Nom du jeton d’accès personnel</td></tr></tbody></table>

## revoke\_session

L’événement `revoke_session` se produit lorsqu’un utilisateur est déconnecté en raison d’une session révoquée, par exemple un utilisateur se déconnectant explicitement ou l’expiration de la session.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td colspan="3">Cet événement utilise uniquement les attributs communs. Pour plus d’informations, consultez la section <a href="#common-attributes">Attributs communs</a> dans cette rubrique.</td></tr></tbody></table>

## site\_capacity\_change

L’événement `site_capacity_change` se produit lorsque l’allocation de capacité pour un site spécifique est modifiée. Chaque événement s’applique à un seul type de capacité. La modification de plusieurs capacités produit un événement distinct pour chacune.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>capacityName</td><td>chaîne</td><td>Nom canonique du type de capacité qui a été modifié</td></tr><tr><td>newCapacityAmount</td><td>entier</td><td>Nouvelle quantité de capacité allouée au site</td></tr><tr><td>oldCapacityAmount</td><td>entier</td><td>Quantité de capacité précédente allouée au site</td></tr></tbody></table>

## site\_capacity\_default\_change

L’événement `site_capacity_default_change` se produit lorsque l’allocation de capacité du site par défaut est modifiée au niveau du locataire. La valeur par défaut s’applique aux nouveaux sites ajoutés au locataire et ne modifie pas les sites existants. Étant donné que la modification définit le locataire par défaut au lieu de modifier un site spécifique, les attributs `siteId`, `siteName` et `siteUri` ont une valeur null.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>capacityName</td><td>chaîne</td><td>Nom canonique du type de capacité qui a été modifié</td></tr><tr><td>newCapacityAmount</td><td>entier</td><td>Nouvelle quantité de capacité par défaut</td></tr><tr><td>oldCapacityAmount</td><td>entier</td><td>Précédente quantité de capacité par défaut</td></tr></tbody></table>

## site\_limits\_change

L’événement `site_limits_change` se produit lorsque les limites de capacité de licence au niveau du site pour les rôles sur le site (Creator, Explorer ou Viewer) sont modifiées.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>newCreatorCapacity</td><td>entier</td><td>Nouvelle valeur pour la limite du rôle sur le site Creator. Non incluse si la nouvelle limite est la limite cloud par défaut.</td></tr><tr><td>newCreatorCapacityIsDefaultCloudLimit</td><td>booléen</td><td>La nouvelle limite du rôle Creator a été définie sur la limite cloud par défaut</td></tr><tr><td>newExplorerCapacity</td><td>entier</td><td>Nouvelle valeur pour la limite du rôle sur le site Explorer. Non incluse si la nouvelle limite est la limite cloud par défaut.</td></tr><tr><td>newExplorerCapacityIsDefaultCloudLimit</td><td>booléen</td><td>La nouvelle limite du rôle Explorer est définie sur la limite cloud par défaut</td></tr><tr><td>newViewerCapacity</td><td>entier</td><td>Nouvelle valeur pour la limite du rôle sur le site Viewer. Non incluse si la nouvelle limite est la limite cloud par défaut.</td></tr><tr><td>newViewerCapacityIsDefaultCloudLimit</td><td>booléen</td><td>La nouvelle limite du rôle Viewer est définie sur la limite cloud par défaut</td></tr><tr><td>oldCreatorCapacity</td><td>entier</td><td>Valeur précédente pour la limite du rôle sur le site Creator. Non incluse si la limite précédente était la limite cloud par défaut.</td></tr><tr><td>oldCreatorCapacityIsDefaultCloudLimit</td><td>booléen</td><td>La limite précédente du rôle Creator était définie sur la limite cloud par défaut</td></tr><tr><td>oldExplorerCapacity</td><td>entier</td><td>Valeur précédente pour la limite du rôle sur le site Explorer. Non incluse si la limite précédente était la limite cloud par défaut.</td></tr><tr><td>oldExplorerCapacityIsDefaultCloudLimit</td><td>booléen</td><td>La limite précédente du rôle ’Explorer était définie sur la limite cloud par défaut</td></tr><tr><td>oldViewerCapacity</td><td>entier</td><td>Valeur précédente pour la limite du rôle sur le site Viewer. Non incluse si la limite précédente était la limite cloud par défaut.</td></tr><tr><td>oldViewerCapacityIsDefaultCloudLimit</td><td>booléen</td><td>La limite précédente du rôle Viewer était définie sur la limite de cloud par défaut</td></tr></tbody></table>

## suspend\_site

L’événement `suspend_site` se produit lorsqu’un site d’un locataire est suspendu.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>suspensionSource</td><td>chaîne</td><td>Source de la suspension du site</td></tr></tbody></table>

## tcm\_activity\_log\_access

L’événement `tcm_activity_log_access` se produit lors de l’accès aux données du journal d’activité de Tableau Cloud Manager (TCM).

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>eventProcessedTimeEnd</td><td>chaîne</td><td>Heure de fin (basée sur l’horodatage traité des événements) des données consultées. Si le paramètre n’est pas inclus, supposez que toutes les données disponibles ont été consultées.</td></tr><tr><td>eventProcessedTimeStart</td><td>chaîne</td><td>Heure de début (basée sur l’horodatage traité des événements) des données consultées. Si le paramètre n’est pas inclus, supposez que toutes les données disponibles ont été consultées.</td></tr><tr><td>eventTypeAccessed</td><td>chaîne</td><td>Type d’événements consultés. Si le paramètre n’est pas inclus, supposez que toutes les données disponibles ont été consultées.</td></tr></tbody></table>

## track\_private\_connection\_usage

L’événement `track_private_connection_usage` surveille l’utilisation de la connexion privée dans un locataire, en enregistrant des données toutes les heures.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>endpointId</td><td>chaîne</td><td>ID du point de terminaison du cloud privé virtuel (VPC) de la connexion privée</td></tr><tr><td>endpointServiceName</td><td>chaîne</td><td>Nom du service de point de terminaison AWS de la connexion privée</td></tr><tr><td>endpointServiceRegion</td><td>chaîne</td><td>Région de service du point de terminaison AWS de la connexion privée</td></tr><tr><td>usageQuantity</td><td>long</td><td>Quantité de données transférées par le biais d’une connexion privée, en octets. Cette valeur reflète l’utilisation pour l’heure précédant l’entrée de journal.</td></tr></tbody></table>

## update\_personal\_access\_token

L’événement `update_personal_access_token` se produit lorsqu’un jeton d’accès personnel (PAT) est mis à jour.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>expiresAt</td><td>chaîne</td><td>Horodatage d’expiration du jeton d’accès personnel</td></tr><tr><td>tokenId</td><td>chaîne</td><td>Identifiant du jeton d’accès personnel créé. Non inclus si la tentative de création a échoué.</td></tr><tr><td>tokenName</td><td>chaîne</td><td>Nom du jeton d’accès personnel</td></tr></tbody></table>

## update\_private\_connection

L’événement `update_private_connection` se produit lorsqu’une connexion privée est mise à jour.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>newDescription</td><td>chaîne</td><td>Nouvelle description de la connexion privée</td></tr><tr><td>newSiteIds</td><td>chaîne</td><td>Liste de valeurs séparées par des virgules des nouveaux ID de site de connexion privée.</td></tr><tr><td>oldDescription</td><td>chaîne</td><td>Description précédente de la connexion privée</td></tr><tr><td>oldSiteIds</td><td>chaîne</td><td>Liste de valeurs séparées par des virgules des ID de site de connexion privée précédents.</td></tr><tr><td>privateConnectionId</td><td>chaîne</td><td>Identifiant de la connexion privée mise à jour</td></tr></tbody></table>

## update\_session

L’événement `update_session` se produit lorsque l’heure d’expiration d’une session est mise à jour.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>expiresAt</td><td>chaîne</td><td>Nouvelle heure d’expiration de la session</td></tr></tbody></table>

## update\_tenant

L’événement `update_tenant` se produit lorsque le nom du locataire ou son statut est mis à jour.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>newStatus</td><td>chaîne</td><td>Statut du locataire après la mise à jour</td></tr><tr><td>newTenantName</td><td>chaîne</td><td>Nom du locataire après la mise à jour</td></tr><tr><td>newTenantOrg62Id</td><td>chaîne</td><td>Identifiant du locataire Org62 après la mise à jour</td></tr><tr><td>newTenantUri</td><td>chaîne</td><td>Identifiant de ressource uniforme (URI) du locataire après la mise à jour</td></tr><tr><td>oldStatus</td><td>chaîne</td><td>Statut du locataire avant la mise à jour</td></tr><tr><td>oldTenantOrg62Id</td><td>chaîne</td><td>Identifiant du locataire Org62 avant la mise à jour</td></tr></tbody></table>

## update\_user

L’événement `update_user` se produit lorsqu’un utilisateur existant d’un locataire est mis à jour.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>newEmail</td><td>chaîne</td><td>Nouvel e-mail de l’utilisateur</td></tr><tr><td>newLanguage</td><td>chaîne</td><td>Nouveau code de langue de l’utilisateur</td></tr><tr><td>newLocale</td><td>chaîne</td><td>Nouveau code local de l’utilisateur</td></tr><tr><td>oldEmail</td><td>chaîne</td><td>Précédent e-mail de l’utilisateur</td></tr><tr><td>oldLanguage</td><td>chaîne</td><td>Code de la précédente langue de l’utilisateur</td></tr><tr><td>oldLocale</td><td>chaîne</td><td>Code des précédents paramètres régionaux de l’utilisateur</td></tr><tr><td>userId</td><td>chaîne</td><td>Identifiant unique de l’utilisateur ajouté</td></tr><tr><td>userName</td><td>chaîne</td><td>Nom d’utilisateur de l’utilisateur ajouté au locataire</td></tr></tbody></table>

## update\_user\_site\_role

L’événement `update_user_site_role` se produit lorsque l’accès d’un utilisateur à un site est mis à jour, en ajoutant, en modifiant ou en supprimant son rôle sur le site.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>email</td><td>chaîne</td><td>E-mail de l’utilisateur ajouté au locataire</td></tr><tr><td>newIdp</td><td>chaîne</td><td>Nouvelle méthode d’authentification attribuée à l’utilisateur du site, ou null si l’utilisateur est supprimé du site.</td></tr><tr><td>newRole</td><td>chaîne</td><td>Nouveau rôle de l’utilisateur sur le site, ou nul si l’utilisateur est en cours de suppression du site.</td></tr><tr><td>oldIdp</td><td>chaîne</td><td>Précédente méthode d’authentification attribuée à l’utilisateur du site, ou null si l’utilisateur n’avait pas de rôle sur le site auparavant.</td></tr><tr><td>oldRole</td><td>chaîne</td><td>Précédent rôle de l’utilisateur sur le site, ou nul si l’utilisateur n’avait pas de rôle sur le site auparavant.</td></tr><tr><td>userId</td><td>chaîne</td><td>Identificateur unique de l’utilisateur</td></tr><tr><td>userName</td><td>chaîne</td><td>Nom d’utilisateur de l’utilisateur ajouté au site</td></tr></tbody></table>

## update\_user\_tenant\_role

L’événement `update_user_tenant_role` se produit lorsque l’accès d’un utilisateur à un locataire est mis à jour, en ajoutant, en modifiant ou en supprimant le rôle Administrateur Cloud.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>email</td><td>chaîne</td><td>E-mail de l’utilisateur ajouté au locataire</td></tr><tr><td>newIdp</td><td>chaîne</td><td>Nouvelle méthode d’authentification attribuée à l’utilisateur du locataire, ou null si l’utilisateur est supprimé du locataire.</td></tr><tr><td>newRole</td><td>chaîne</td><td>Nouveau rôle de l’utilisateur sur le locataire, ou null si l’utilisateur est supprimé du locataire.</td></tr><tr><td>oldIdp</td><td>chaîne</td><td>Précédente méthode d’authentification attribuée à l’utilisateur du locataire, ou null si l’utilisateur n’avait pas de rôle sur le locataire auparavant.</td></tr><tr><td>oldRole</td><td>chaîne</td><td>Précédent rôle de l’utilisateur sur le locataire, ou nul si l’utilisateur n’avait pas de rôle sur le locataire auparavant.</td></tr><tr><td>userId</td><td>chaîne</td><td>Identificateur unique de l’utilisateur</td></tr><tr><td>userName</td><td>chaîne</td><td>Nom d’utilisateur de l’utilisateur ajouté au locataire</td></tr></tbody></table>

## user\_login\_create\_session

L’événement `user_login_create_session` se produit lorsqu’un utilisateur se connecte à Tableau Cloud Manager (TCM) via la page de connexion ou une autre connexion interactive.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>expiresAt</td><td>chaîne</td><td>Horodatage d’expiration de la session. Non inclus si la tentative de création a échoué.</td></tr><tr><td>idpId</td><td>chaîne</td><td>Identifiant de l’IdP, indiquant comment l’utilisateur est authentifié.</td></tr><tr><td>idpName</td><td>chaîne</td><td>Nom de l’IdP, indiquant comment l’utilisateur est authentifié.</td></tr><tr><td>newSessionId</td><td>chaîne</td><td>Nouvel identifiant de la clé de session. Non inclus si la tentative de création a échoué.</td></tr></tbody></table>

## validate\_uat\_jwt

L’événement `validate_uat_jwt` se produit lors de la validation d’un jeton Web JSON (JWT).

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nom d’attribut</th><th>Type</th><th>Description</th></tr><tr><td>configId</td><td>chaîne</td><td>ID de configuration JWT utilisé pour la validation</td></tr><tr><td>jti (en anglais seulement)</td><td>chaîne</td><td>Revendication d’ID du JWT. Utilisé pour suivre le jeton lors de la connexion.</td></tr><tr><td>jwtIssuer</td><td>chaîne</td><td>Réclamation de l’émetteur du JWT (iss)</td></tr><tr><td>resourceId</td><td>chaîne</td><td>ID de la ressource transmise au point de terminaison de validation. Soit tenantId, soit siteId.</td></tr><tr><td>scope</td><td>chaîne</td><td>Revendication relative à la portée JWT utilisée pour l’autorisation</td></tr><tr><td>tokenExpirationTime</td><td>chaîne</td><td>Valeur de revendication du délai d’expiration JWT (exp)</td></tr><tr><td>username</td><td>chaîne</td><td>Nom d’utilisateur inclus dans le JWT</td></tr></tbody></table>