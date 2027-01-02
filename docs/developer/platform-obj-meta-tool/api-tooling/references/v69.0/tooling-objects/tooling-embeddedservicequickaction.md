---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: edd30c458e163e0b713ffdb243c542ddb4e1c30ad88a6986ed4a813cf4463ce0
title: EmbeddedServiceQuickAction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-embeddedservicequickaction.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-embeddedservicequickaction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f590e5b640aa6d834a9ca8350ed47300814002e2b1af476537bf80af82b2b680
products:
  - Salesforce Platform
---
# EmbeddedServiceQuickAction

Returns a quick action that is associated with an EmbeddedServiceLiveAgent setup. The quick action includes the pre-chat form fields that the embedded chat window displays and shows the order in which the fields are displayed.

## Version

Introduced in API version 39.0.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE`, `GET`, `HEAD`, `PATCH`, `POST`, `Query`

## Fields

### EmbeddedServiceLiveAgentId

- **Type:** reference
- **Required:** No
- **Properties:** Create, Filter, Group, Sort
- **Description:** Reference to the embedded chat deployment.
- **Relationship name:** EmbeddedServiceLiveAgent
- **Relationship type:** masterdetail
- **Refers to:** [EmbeddedServiceLiveAgent](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-embeddedserviceliveagent.html)

### Order

- **Type:** int
- **Required:** No
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Order in which this quick action appears in the embedded chat pre-chat form.

### QuickActionDefinitionId

- **Type:** reference
- **Required:** No
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Reference to a quick action.
- **Relationship name:** QuickActionDefinition
- **Relationship type:** relationship
- **Refers to:** [QuickActionDefinition](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-quickactiondefinition.html)

### QuickActionType

- **Type:** picklist
- **Required:** No
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 43.0
- **Description:** Quick action type. One of the following values:

Available in API version 43.0 and later.
- **Possible values:**
  - **Prechat** — Prechat — Pre-chat
  - **OfflineCase** — OfflineCase — Offline support (Cases)

