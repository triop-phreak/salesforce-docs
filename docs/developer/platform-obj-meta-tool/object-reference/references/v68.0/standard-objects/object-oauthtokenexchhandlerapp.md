---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d18dd5f9f0b9c5a52c1c66937541c51758a93c4122e95e3b42c5e739a8a33eac
title: OauthTokenExchHandlerApp
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-oauthtokenexchhandlerapp.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-oauthtokenexchhandlerapp.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7b4d474903a3a95b6e43e06aab72d19c4b5462433e0e03290193314290a07975
products:
  - Salesforce Platform
---
# OauthTokenExchHandlerApp

Represents the enablement settings for a specific Salesforce connected app or external client app that’s enabled for the token exchange handler. A handler can be enabled for multiple apps.

## Version

Introduced in API version 60.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### ApexExecutionUserId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the user who runs the Apex token exchange handler. We recommend that you use an integration user.

This field is a relationship field.
- **Relationship name:** ApexExecutionUser
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### ApplicationId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** Application
- **Relationship type:** relationship
- **Refers to:** Application

### ConnectedApplicationId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The connected app that’s being used to integrate with Salesforce.

This field is a relationship field.
- **Relationship name:** ConnectedApplication
- **Relationship type:** relationship
- **Refers to:** [ConnectedApplication](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-connectedapplication.html)

### ExternalClientApplicationId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** ExternalClientApplication
- **Relationship type:** relationship
- **Refers to:** [ExternalClientApplication](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-externalclientapplication.html)

### IsDefault

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the token exchange handler is the default handler for this app. During the token exchange flow, in the token request, you can optionally include a `token_handler` parameter with the name of a specific handler’s Apex class. If you don’t include this parameter, Salesforce defaults to the default handler.

The default value is `false`.
- **Default value:** false

### OauthConsumerId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Relationship name:** OauthConsumer
- **Relationship type:** relationship
- **Refers to:** OauthConsumer

### OauthTokenExchangeHandlerId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The `OauthTokenExchangeHandler` with which these enablement settings are associated.

This field is a relationship field.
- **Relationship name:** OauthTokenExchangeHandler
- **Relationship type:** relationship
- **Refers to:** [OauthTokenExchangeHandler](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-oauthtokenexchangehandler.html)

