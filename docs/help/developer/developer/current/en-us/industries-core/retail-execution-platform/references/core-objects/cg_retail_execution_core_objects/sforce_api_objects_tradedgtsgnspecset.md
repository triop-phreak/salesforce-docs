---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0223e2a61e0ca35c5ccedabde49b2f0dfb7a4c6a5dece5ac797df4a8c0e16d5d
title: TradeDgtSgnSpecSet
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_tradedgtsgnspecset.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_tradedgtsgnspecset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0f5fec352f1a8d078e139d56a9ab0cd4ee5a92e1b3deac650a9f1d464e8c7436
products:
  - Consumer Goods
---
# TradeDgtSgnSpecSet

The Trade Digital Signature Specification Set is an object designed to group multiple digital signature specifications together. This grouping is necessary because a single business process such as processing an order or making a delivery might require multiple distinct signatures. For example, requiring one signature from a delivery driver and another from a store receiver to establish proof of delivery.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Description

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The description of the digital signature set.

### FieldSet

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies the attribute set for trade digital signature specification.

Possible values are:

-   `SalesandDeliveryDocument`

### InternalOrganizationUnitId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** The Internal organization unit associated with the digital signature set

This is a relationship field.

**Relationship Name:** InternalOrganizationUnit

**Relationship Type:** Lookup

**Refers To:** InternalOrganizationUnit

### IsActive

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the signature specification set is active

### IsMobilityRelevant

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates if the digital signature set is relevant for mobile device synchronization or not.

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

### OwnerId

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** ID of the record owner.

This is a polymorphic relationship field.

**Relationship Name:** Owner

**Relationship Type:** Lookup

**Refers To:** Group, User

### ShouldCaptureGeolocation

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the user's geolocation must be captured for the digital signature.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[TradeDgtSgnSpecSetHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.

-   **[TradeDgtSgnSpecSetOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_ownersharingrule.htm)**

    Sharing rules are available for the object.

-   **[TradeDgtSgnSpecSetShare](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_share.htm)**

    Sharing is available for the object.
