---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b350b52de816f3f526541714840a4a50506276cefe75fa22ee701e080e30ac80
title: ContactPointOttSvc
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-contactpointottsvc.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contactpointottsvc.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 889d3a5f5dd660b5603a4074002d0b0d2c3ee59b0be41da35bb7b99ec6aa3f64
products:
  - Salesforce Platform
---

# ContactPointOttSvc

Represents a contact point for an over-the-top (OTT) messaging service, such as WhatsApp.

## Version

Introduced in API version 68.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ActiveFromDateTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date and time the contact point OTT service becomes active.

### ActiveToDateTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date and time the contact point OTT service stops being active.

### BestTimeToContactEndTime

- **Type:** time
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The end of the best time window to contact the contact point OTT service.

### BestTimeToContactStartTime

- **Type:** time
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The start of the best time window to contact the contact point OTT service.

### BestTimeToContactTimeZone

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Time zone used to determine the best time to contact the contact point OTT service.

### BusinessPortfolioIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The Meta Business Manager ID (BMID) for WhatsApp. Also called the Meta Business Portfolio.

### ChannelSenderCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### Country

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The country where the contact point OTT service is located.

### EngagementChannelTypeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the associated engagement channel type record.

This is a relationship field.
- **Relationship name:** EngagementChannelType
- **Relationship type:** relationship
- **Refers to:** [EngagementChannelType](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-engagementchanneltype.html)

### IsPrimary

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Whether the contact point OTT service is the primary contact. The default value is `false`.
- **Default value:** false

### IsUndeliverable

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Whether the contact point OTT service is undeliverable. The default value is `false`.
- **Default value:** false

### IsVerified

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Whether the contact point OTT service is verified. The default value is `false`.
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Nillable, Sort
- **Description:** The name of the contact point OTT service record.

### ParentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the parent record.

This is a polymorphic relationship field.
- **Relationship name:** Parent
- **Relationship type:** polymorphic
- **Refers to:** [Individual](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-individual.html), [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html), [Lead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.html), [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html)

### PhoneNumber

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The phone number of the contact point OTT service.

### PreferenceRank

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The rank of this contact point OTT service among the preferred methods of contact.

### ProfileFirstCreatedDateTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date and time when the contact point OTT service profile was first created.

### ProfileLastUpdatedDateTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date and time when the contact point OTT service profile was last updated.

### ProfileOccurrenceCount

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The number of profile occurrences for the contact point OTT service record.

### UsageType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The usage type for the contact point OTT service.
- **Possible values:**
  - **Home** — Home
  - **Inactive** — Inactive
  - **Temporary** — Temporary
  - **Work** — Work

### UserIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The identifier that the messaging platform assigns to this contact point OTT service account.

### UserName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Unique identifier for the user’s account.

