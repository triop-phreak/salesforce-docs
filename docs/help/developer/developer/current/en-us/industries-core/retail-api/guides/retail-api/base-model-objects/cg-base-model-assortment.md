---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8163678235faa4465e097d7b72a21992a59b1745cae668c5a81013a1b11aa925
title: Assortment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/base-model-objects/cg-base-model-assortment.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/cg-base-model-assortment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4b6828dadad77bb3ea443358f111dae53c19408408b56a4902c434828d401905
products:
  - Consumer Goods
---

# Assortment

Represents a list of products that are eligible for sale in a store. This object is available in API version 47.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`

## Fields

### Description

**Type:** textarea

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** User-defined description of an assortment of products.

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

**Description:** User-defined name of an assortment of products.

### OwnerId

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** ID of the assortment owner.

This is a polymorphic relationship field.

**Relationship Name:** Owner

**Relationship Type:** Lookup

**Refers To:** Group, User
