---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 18444664a1767a2814b329efc38ad8f82fb961a7558bd0a19ef881216ff41082
title: OauthTokenExchangeHandler
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-oauthtokenexchangehandler.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-oauthtokenexchangehandler.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d084b2e87dc15ee4714d89931dc77ee90da6db91c8e102dd0057702e90fdf28d
products:
  - Salesforce Platform
---
# OauthTokenExchangeHandler

Represents a token exchange handler. The token exchange handler also consists of an Apex class. During the OAuth 2.0 token exchange flow, the token exchange handler is used to validate tokens from an external identity provider and to map users to Salesforce.

## Version

Introduced in API version 60.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### Description

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** A description for your token exchange handler.

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The API name for the handler.

### IsContactCreationAllowed

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 65.0
- **Description:** For internal use only.

### IsEnabled

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the handler is enabled for the token exchange flow.

The default value is `false`.
- **Default value:** false

### IsUserCreationAllowed

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the handler can set up new users. During the token exchange flow, the Apex handler maps users from the identity provider to Salesforce. If the `IsUserCreationAllowed` field is `true`, the `canCreateUser` boolean in the `getUserForTokenSubject` method is `true`, and the user doesn’t exist in Salesforce, the handler sets up a new User object, which Salesforce automatically inserts to finish creating the user.

The default value is `false`.
- **Default value:** false

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Indicates the language used in the org where the token exchange handler was created.
- **Possible values:**
  - **da** — da — Danish
  - **de** — de — German
  - **en_US** — en_US — English
  - **es** — es — Spanish
  - **es_MX** — es_MX — Spanish (Mexico)
  - **fi** — fi — Finnish
  - **fr** — fr — French
  - **it** — it — Italian
  - **ja** — ja — Japanese
  - **ko** — ko — Korean
  - **nl_NL** — nl_NL — Dutch
  - **no** — no — Norwegian
  - **pt_BR** — pt_BR — Portuguese (Brazil)
  - **ru** — ru — Russian
  - **sv** — sv — Swedish
  - **th** — th — Thai
  - **zh_CN** — zh_CN — Chinese (Simplified)
  - **zh_TW** — zh_TW — Chinese (Traditional)

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The label of the token exchange handler record.

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The namespace prefix that is associated with this object. Each Developer Edition org that creates a managed package has a unique namespace prefix. Limit: 15 characters. You can refer to a component in a managed package by using the `namespacePrefix__componentName` notation. The namespace prefix can have one of the following values.

- In Developer Edition orgs, `NamespacePrefix` is set to the namespace prefix of the org for all objects that support it, unless an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field’s value is the namespace prefix of the Developer Edition org of the package developer.
- In orgs that are not Developer Edition orgs, `NamespacePrefix `is set only for objects that are part of an installed managed package. All other objects have no namespace prefix.

### SupportedTokenTypesAccessToken

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** Indicates whether the handler supports opaque access tokens from the identity provider.

### SupportedTokenTypesIdToken

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** Indicates whether the handler supports OpenID Connect ID tokens from the identity provider.

### SupportedTokenTypesJwt

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** Indicates whether the handler supports tokens from the identity provider that are in JWT format, such as JWT-based access tokens.

### SupportedTokenTypesRefreshToken

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** Indicates whether the handler supports OAuth 2.0 refresh tokens from the identity provider.

### SupportedTokenTypesSaml2

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** Indicates whether the handler supports SAML 2.0 assertions from the identity provider.

### TokenHandlerApexId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The Apex class associated with the token exchange handler. The class contains methods to validate the token and map users to Salesforce. It must extend the `Oauth2TokenExchangeHandler` Apex class.

This field is a relationship field.
- **Relationship name:** TokenHandlerApex
- **Relationship type:** relationship
- **Refers to:** [ApexClass](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apexclass.html)

