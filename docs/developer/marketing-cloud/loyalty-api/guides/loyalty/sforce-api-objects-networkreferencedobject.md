---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3414e582e11c08b28728b6bbde48540d81d5e8b108b0a2dc665b9f6864373ef2
title: NetworkReferencedObject
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/sforce-api-objects-networkreferencedobject.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-networkreferencedobject.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b5586308e44afd0a61d7e5957d33c71d4e9d4b52aad36a0521f032ccba80f315
products:
  - Loyalty Management
---

# NetworkReferencedObject

A junction object that associates the loyalty program with the Experience Cloud site. This object is available in API version 51.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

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

**Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort

**Description:** Unique identifier for the Network Referenced Object.

### NetworkId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** Required. The Id of the Experience Cloud site associated with the loyalty program.

This is a relationship field.

**Relationship Name:** Network

**Relationship Type:** Lookup

**Refers To:** Network

### ReferencedObjectId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** The object associated with the Experience Cloud site.

This is a polymorphic relationship field.

**Relationship Name:** ReferencedObject

**Relationship Type:** Lookup

**Refers To:** LoyaltyProgram

