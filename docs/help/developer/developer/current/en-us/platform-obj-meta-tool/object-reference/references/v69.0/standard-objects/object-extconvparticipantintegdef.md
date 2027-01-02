---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cb00251eb539a02b14104487bcd56d1bdf9248fe46c60a3b0bcb386274af0872
title: ExtConvParticipantIntegDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-extconvparticipantintegdef.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-extconvparticipantintegdef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7fe3dee3f0bc2fffcb5179bf0e5899ff68d768e061362461de58fd94aea7e598
products:
  - Salesforce Platform
---
# ExtConvParticipantIntegDef

Represents the integration configuration for external conversation participants, used for communication between Salesforce and external messaging platforms.

## Version

Introduced in API version 63.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### AccountKey

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Encrypted JSON format key for secure storage of authentication credentials for external bot API calls.

### BotProvider

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Bot provider for integration of authentication and request and response logic.

Possible value:
- **Possible values:**
  - **Custom** — Custom

### ChannelMode

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Possible values:**
  - **Messaging** — Messaging (default)
  - **Voice** — Voice
- **Default value:** Messaging

### ClientIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** API client ID of the bot provider.

### ConnectedAppOauthLink

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### ConversationVendorInfoId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** ConversationVendorInfo
- **Relationship type:** relationship
- **Refers to:** [ConversationVendorInfo](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-conversationvendorinfo.html)

### CustomEventPayloadField

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

### CustomEventTypeField

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

### CustomPlatformEvent

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Unique name of the object in the API.

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Language of the master label.

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Label for the `ExtConvParticipantIntegDef` object.

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** If it's part of a managed package, the namespace of the package that contains integration definition for the external conversation participant.

### ProjectIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Identifier of the project in the provider framework to scope API calls and resource access.

### Status

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Status of the integration.

The default value is `Active`.
- **Possible values:**
  - **Active** — Active (default)
  - **Deleted** — Deleted
  - **Inactive** — Inactive
- **Default value:** Active

