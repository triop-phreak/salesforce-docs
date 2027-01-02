---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7212b34d5b9c64199c1ece7545af5eff49a403c3eccd780f6d3695e6dd6413b3
title: CommunicationChannelTemplate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/referral-marketing/guides/referral-marketing/standard-objects/sforce-api-objects-communicationchanneltemplate.md
canonical_url: https://developer.salesforce.com/docs/marketing/referral-marketing/guide/sforce-api-objects-communicationchanneltemplate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5b8d509a9c0716174e63eef2fccc30ab68ecb354f1205aed950258463f94f168
products:
  - Marketing
---

# CommunicationChannelTemplate

Represents the template for different communication channels. This object is available in API version 63.0 and later. This object is available only for B2C referral programs.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### `CommunicationChannelTypeId`

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** Specifies the ID of communication channel type.

This field is a relationship field.

**Relationship Name:** CommunicationChannelType

**Refers To:** CommunicationChannelType

### `ContentIdentifier`

**Type:** string

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The unique identifier of the content that is used in a service, such as a Marketing Cloud service.

### `IsActive`

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the template is active (true) or not (false).

The default value is `false`.

### `LastReferencedDate`

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### `LastViewedDate`

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The timestamp when the current user last viewed this record or list view.

If this value is null, and \<parmname>LastReferenceDate\</parmname> is not null, the user accessed this record or list view indirectly.

### `Name`

**Type:** string

**Properties:** Create, Filter, Group, idLookup, Sort, Update

**Description:** The name of the communication channel template.

### `OwnerId`

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** ID of the owner of the communication channel template.

This field is a polymorphic relationship field.

**Relationship Name:** Owner

**Refers To:** Group, User

### `TemplateContent`

**Type:** textarea

**Properties:** Create, Update

**Description:** The content of the communication channel template.

