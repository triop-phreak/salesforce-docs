---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 016b00041f555380df91707b5d3dfa99db21ed2297ce3d4d358408bea4174e11
title: ProviderMessagingSession
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-providermessagingsession.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-providermessagingsession.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b7e3c935b5aa392db2377f3f805e34b7beb0c2b6276f449f5a4a2770a09a615f
products:
  - Life Sciences
---

# ProviderMessagingSession

Represents additional details about a messaging session, such as the sender's territory, the product discussed, and the healthcare professional's account. A messaging session is a continuous WhatsApp or SMS conversation between a sales rep and a healthcare professional. This object extends the core MessagingSession object. This object is available in API version 69.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The healthcare professional account that took part in the related messaging session.

  This field is a relationship field.

- **Relationship Name**: Account
- **Refers To**: Account

### ChannelType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The channel that the related messaging session took place on, such as WhatsApp or SMS.
- **Possible values**:

  

### EndTime

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, UpdateHow the related messaging session was started, such as by the healthcare professional, by a triggered outbound message, or by an agent.
- **Description**: The date and time when the related messaging session ended. This value is blank while the session is active.

### EngagementChannelTypeId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The engagement channel type used to communicate with the healthcare professional in the related messaging session.

  This field is a relationship field.

- **Relationship Name**: EngagementChannelType
- **Refers To**: EngagementChannelType

### IsInbound

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the related messaging session was started by the healthcare professional (true) or sent by a triggered message or an agent (false).

### LifeSciMarketableProductId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The Life Sciences marketable product referenced in the related messaging session. If more than one message references a product, the first one is recorded. This value is blank if no message references a product.

  This field is a relationship field.

- **Relationship Name**: LifeSciMarketableProduct
- **Refers To**: LifeSciMarketableProduct

### MessagingSessionId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The messaging session that this record tracks. Each messaging session can have only one provider messaging session record.

  This field is a relationship field.

- **Relationship Name**: MessagingSession
- **Refers To**: MessagingSession

### Name

- **Type**: string
- **Properties**: Defaulted on create, Filter, idLookup, Sort
- **Description**: The auto-generated name of the provider messaging session record.

### Origin

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: How the related messaging session was started, such as by the healthcare professional, by a triggered outbound message, or by an agent.
- **Possible values**:

  - `InboundInitiated`
  - `TriggeredOutbound`
  - `AgentInitiated`

### SenderTerritoryId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The sales rep's territory for the related messaging session.

  This field is a relationship field.

- **Relationship Name**: SenderTerritory
- **Refers To**: Territory2

### SessionOwnerId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The user who sent messages in the related messaging session, typically a sales rep.

  This field is a relationship field.

- **Relationship Name**: SessionOwner
- **Refers To**: User

### StartTime

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The date and time when the related messaging session started.

### Status

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The current status of the related messaging session, such as Active or Ended.
- **Possible values**:

  - `Active`
  - `Ended`
