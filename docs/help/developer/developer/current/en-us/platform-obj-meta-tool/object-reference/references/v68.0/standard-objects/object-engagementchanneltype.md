---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dfe5ac55fde1db4a7fda0f5e954f7e76cee29dc866bbaf0bc6b399961af05365
title: EngagementChannelType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-engagementchanneltype.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-engagementchanneltype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2b389799f90d23ad30ad871924c6d268dbace31987e6ebd2ae5e4160e1d734c3
products:
  - Salesforce Platform
---
# EngagementChannelType

Represents a channel through which a customer can be reached for communication.

## Version

Introduced in API version 48.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ChannelTypeCode

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 68.0

### ContactPointType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The contact point type of the channel.
- **Possible values:**
  - **Email** — Email
  - **InPerson** — InPerson — In Person
  - **MailingAddress** — MailingAddress — Mailing Address
  - **Phone** — Phone
  - **Social** — Social
  - **Video** — Video
  - **Web** — Web

### IsActive

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 56.0

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Required. Name of the communication subscription consent record.

### UnifiedSchedulingUsageType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 66.0

### UsageType

- **Type:** multipicklist
- **Properties:** Create, Filter, Nillable, Update
- **Introduced:** API version 56.0

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [EngagementChannelTypeChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 61.0.

- [EngagementChannelTypeFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [EngagementChannelTypeHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [EngagementChannelTypeOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [EngagementChannelTypeShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

