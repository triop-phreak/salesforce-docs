---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e51dd2255135673b7f5a3d5f10b541d821f9274947ed0b34ff58ea711b00f9a7
title: IdpEventLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-idpeventlog.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-idpeventlog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eb7f8118fb9bf5a6edd211ebbc1e3608ecd90a8079dde969222506c571c0e4e7
products:
  - Salesforce Platform
---
# IdpEventLog

Represents the Identity Provider Event Log. This log records both problems and successes with inbound SAML or OpenID Connect authentication requests from another app provider. It also records outbound SAML responses when Salesforce is acting as an identity provider.

## Version

Introduced in API version 39.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Fields

### AppId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the app provider seeking authentication.
- **Relationship name:** App
- **Relationship type:** relationship
- **Refers to:** [ConnectedApplication](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-connectedapplication.html)

### AuthSessionId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the authentication session.
- **Relationship name:** AuthSession
- **Relationship type:** relationship
- **Refers to:** [AuthSession](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-authsession.html)

### ErrorCode

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The error code for the authentication issue.
- **Possible values:**
  - **AppAccessDenied** — AppAccessDenied — Error: App access denied
  - **AppBlocked** — AppBlocked — Error: App blocked
  - **ClientUnapproved** — ClientUnapproved — Error: Invalid grant
  - **CodeExpired** — CodeExpired — Error: Expired authorization code
  - **ForceAuthNLogout** — ForceAuthNLogout — User logged out due to forced authentication request
  - **InternalError** — InternalError — Error: Internal Error
  - **InvalidAuthnRequest** — InvalidAuthnRequest — Error: Unable to parse AuthnRequest from service provider
  - **InvalidClientCredentials** — InvalidClientCredentials — Error: Invalid client credentials
  - **InvalidCode** — InvalidCode — Error: Invalid authorization code
  - **InvalidDeviceId** — InvalidDeviceId — Error: Invalid device ID
  - **InvalidIdpEndpoint** — InvalidIdpEndpoint — Error: Invalid Identity Provider Endpoint URL
  - **InvalidIssuer** — InvalidIssuer — Error: Invalid Issuer
  - **InvalidScope** — InvalidScope — Error: Invalid scope(s)
  - **InvalidSessionLevel** — InvalidSessionLevel — Error: Invalid session level
  - **InvalidSettings** — InvalidSettings — Error: IdP certificate is invalid or does not exist
  - **InvalidSignature** — InvalidSignature — Error: Invalid Signature
  - **InvalidSp** — InvalidSp — Error: Misconfigured or invalid service provider
  - **InvalidSpokeSp** — InvalidSpokeSp — Error: Invalid spoke SP settings
  - **InvalidUserCredentials** — InvalidUserCredentials — Error: Invalid user credentials
  - **NoAccess** — NoAccess — Error: User does not have access to this service provider
  - **NoCustomAttrValue** — NoCustomAttrValue — Error: User does not have a value for the subject custom attribute
  - **NoCustomField** — NoCustomField — Error: Custom field not found
  - **NoSpokeId** — NoSpokeId — Error: No Spoke ID found
  - **NoSubdomain** — NoSubdomain — Error: No My Domain deployed in the org
  - **NoUserFedId** — NoUserFedId — Error: User does not have a Federation Identifier selected
  - **OauthError** — OauthError — OAuth Error
  - **Success** — Success
  - **UnableToResolve** — UnableToResolve — Error: Unable to resolve request into a Service Provider
  - **UnknownError** — UnknownError — Unknown Error

### IdentityUsed

- **Type:** string
- **Properties:** Filter, Nillable, Sort
- **Description:** The identity (username) of the user being authenticated.

### InitiatedBy

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The code describing how the authentication request was initiated.
- **Possible values:**
  - **IdP** — IdP — IdP-Initiated SAML
  - **OauthAuthorize** — OauthAuthorize — OAuth Authorization
  - **OauthTokenExchange** — OauthTokenExchange — OAuth Token Exchange
  - **SP** — SP — SP-Initiated SAML

### OauthConsumerId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** OauthConsumer
- **Relationship type:** relationship
- **Refers to:** OauthConsumer

### OptionsHasLogoutUrl

- **Type:** boolean
- **Properties:** Filter
- **Description:** Whether a logout URL has been assigned to the app. This URL is where users are redirected when they log out.

### SamlEntityUrl

- **Type:** string
- **Properties:** Filter, Sort
- **Description:** The authentication URL of the SAML provider.

### ServiceProviderId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** ServiceProvider
- **Relationship type:** relationship
- **Refers to:** ServiceProvider

### SsoType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The type of SSO. Options are:

- 0–SAML
- 1–OpenID Connect

### Timestamp

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The date and time on which the event occurred.

### UserId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the user seeking authentication.
- **Relationship name:** User
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

