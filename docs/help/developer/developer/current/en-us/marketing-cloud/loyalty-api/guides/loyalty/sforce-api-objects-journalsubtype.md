---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1146913e5a8a525ea37596c592b293878393683216b689af734678e94529a38a
title: JournalSubType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/sforce-api-objects-journalsubtype.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-journalsubtype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 10dd896114a77bcc45359821582e3ac8731581e9ac88291509c98d5934f3c535
products:
  - Loyalty Management
---

# JournalSubType

Represents the subcategory of transaction journal. This object is available in API version 51.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

**See Also**

- [_Salesforce Help_: Prerequisites for Managing Member Transactions](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_journal_prerequisities.htm)

## Fields

### Description

**Type:** textarea

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The description of journal subtype.

### JournalTypeId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** ID of the Journal Type.

This is a relationship field.

**Relationship Name:** JournalType

**Relationship Type:** Lookup

**Refers To:** JournalType

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user referenced this record.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user viewed this record.

### Name

**Type:** string

**Properties:** Create, Filter, Group, idLookup, Sort, Update

**Description:** The name of the journal subtype.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[JournalSubTypeChangeEvent](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-associated-objects-change-event.md) (API Version 62.0):** Change events are available for the object.

**[JournalSubTypeHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm):** History is available for tracked fields of the object.
