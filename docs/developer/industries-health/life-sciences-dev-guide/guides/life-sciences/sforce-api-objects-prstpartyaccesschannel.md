---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 29d39365f99669680f31b41eafa9a9996a8bd698b808934a5760d1829f452b7a
title: PrstPartyAccessChannel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-prstpartyaccesschannel.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-prstpartyaccesschannel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fe86860fadde4a1a46e451a24b8b78a8b4f78f86b2424614b4002b94a9cff42e
products:
  - Life Sciences
---

# PrstPartyAccessChannel

Represents the channel through which a presentation was shared with a party, and tracks how the shared presentation was accessed, such as the last accessed date and the number of views. This object is available in API version 69.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccessCount

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The number of times the presentation was viewed.

### AccessReferenceRecordId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The email or messaging session record through which the presentation was shared.

  This field is a polymorphic relationship field.

- **Relationship Name**: AccessReferenceRecord
- **Refers To**: LifeScienceEmail, MessagingSession

### ChannelType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the channel through which the presentation was shared.
- **Possible values**:

  - `SMS`
  - `WhatsApp`
  - `Email`
  - `CopyLink`

### EngagementChannelTypeId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The engagement channel type used to reach the healthcare professional when the presentation was shared.

  This field is a relationship field.

- **Relationship Name**: EngagementChannelType
- **Refers To**: EngagementChannelType

### LastAccessedDate

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The date when the presentation was last accessed.

### PresentationPartyAccessId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The access-sharing details for the presentation that was shared through this channel.

  This field is a relationship field.

- **Relationship Name**: PresentationPartyAccess
- **Relationship Type**: Master-detail
- **Refers To**: PresentationPartyAccess (the master object)
