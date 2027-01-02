---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d0d6f6e8a1a8fda3b029be5945861dc5e64e6a918a66e423ec8336bf9e68f43e
title: DistributionChannel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-distributionchannel.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-distributionchannel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f65aa7f1df362f38ac93a09240a0da38967c4607287e548cd9b3a55be612f323
products:
  - Life Sciences
---

# DistributionChannel

Represents a list of distribution channels, for example direct sales, wholesale, retail, and online, used to specify the fulfillment method for an order or sale. This object is available in API version 68.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ChannelSubtype

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the subtype of the distribution channel determined by whether the distribution is direct or indirect.

### ChannelType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Specifies the type of the distribution channel.
- **Possible values**:

  - `Direct`
  - `Indirect`

### Description

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: A detailed description of the sales distribution channel.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed this record. If this value is null, it's possible that this record was referenced (LastReferencedDate) and not viewed.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: Name of the sales distribution channel.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The ID of the user who owns this record.
- **Relationship Name**: Owner
- **Refers To**: Group, User

