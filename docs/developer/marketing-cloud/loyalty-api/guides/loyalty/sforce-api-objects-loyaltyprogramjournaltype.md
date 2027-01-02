---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b72e44505458983f11711bbfc5da27f3a0a44d4643742d1ee3889d1c933e65be
title: LoyaltyProgramJournalType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/sforce-api-objects-loyaltyprogramjournaltype.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-loyaltyprogramjournaltype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b5a23706f266cad4d924906fb4efa0f9bec0c4d40771f191a9c5db267ff7665c
products:
  - Loyalty Management
---

# LoyaltyProgramJournalType

Represents an activity that resets points validity for currencies with an activity-based expiration model. This object is available in API version 67.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### JournalSubTypeId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The ID of the journal subtype associated with the record.

This field is a relationship field.

**Relationship Name:** JournalSubType

**Refers To:** JournalSubType

### JournalTypeId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The ID of the journal type associated with the record.

This field is a relationship field.

**Relationship Name:** JournalType

**Refers To:** JournalType

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user referenced this record.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user viewed this record.

### LoyaltyProgramId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** The ID of the parent loyalty program.

This field is a relationship field.

**Relationship Name:** LoyaltyProgram

**Relationship Type:** Master-detail

**Refers To:** LoyaltyProgram (the master object)

### Name

**Type:** string

**Properties:** Create, Filter, Group, idLookup, Sort, Update

**Description:** The name of the loyalty program journal type.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[LoyaltyProgramJournalTypeChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_associated_objects_change_event.htm):** Change events are available for the object.

**[LoyaltyProgramJournalTypeHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm):** History is available for tracked fields of the object.

