---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a3bb71569da19fe17f02dd61e034ab89f3a25a8368d1be34e57f46a2b6fed6b5
title: InternalOrgUnitCommChannel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/referral-marketing/guides/referral-marketing/standard-objects/sforce-api-objects-internalorgunitcommchannel.md
canonical_url: https://developer.salesforce.com/docs/marketing/referral-marketing/guide/sforce-api-objects-internalorgunitcommchannel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5bb6b1a59404115a1e77a9e056d4219c60da91576a5ee62532a7004bc5d74dc1
products:
  - Marketing
---

# InternalOrgUnitCommChannel

Represents the communication channel for the internal organization unit. This object is available in API version 63.0 and later. This object is available only for B2C referral programs.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

## Fields

### `ChannelIdentifier`

**Type:** string

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The unique identifier of the communication channel.

### `CommunicationChannelTypeId`

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** Specifies the ID of the communication channel type.

This field is a relationship field.

**Relationship Name:** CommunicationChannelType

**Refers To:** CommunicationChannelType

### `InternalOrganizationUnitId`

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** The ID of the parent internal organization unit that's associated with the communication channel.

This field is a relationship field.

**Relationship Name:** InternalOrganizationUnit

**Relationship Type:** Master-detail

**Refers To:** InternalOrganizationUnit (the master object)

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

**Description:** The name of the internal organization unit communication channel.

