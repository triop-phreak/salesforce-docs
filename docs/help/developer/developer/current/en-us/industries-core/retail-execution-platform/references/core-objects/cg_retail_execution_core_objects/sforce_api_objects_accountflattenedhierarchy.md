---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0337717e48438c44c0bb8d8180b6ee72baedb444c4532e4e9ca17c7c931dce3c
title: AccountFlattenedHierarchy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_accountflattenedhierarchy.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_accountflattenedhierarchy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ecadbb5b16e35f992713f67ed1fb18ff654698054159fa041064fef094c71a69
products:
  - Consumer Goods
---
# AccountFlattenedHierarchy

Each row represents a flattened map of a complex account hierarchy, linking a child account directly to all its parent levels. This record enables faster data roll-ups for reporting and customer segmentation.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The reference to the account of the hierarchy node.

This is a relationship field.

**Relationship Name:** Account

**Relationship Type:** Lookup

**Refers To:** Account

### AccountLevel01Id

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The reference to the account level hierarchy.

This is a relationship field.

**Relationship Name:** AccountLevel01

**Relationship Type:** Lookup

**Refers To:** Account

### AccountLevel02Id

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The reference to the account level hierarchy.

This is a relationship field.

**Relationship Name:** AccountLevel02

**Relationship Type:** Lookup

**Refers To:** Account

### AccountLevel03Id

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The reference to the account level hierarchy.

This is a relationship field.

**Relationship Name:** AccountLevel03

**Relationship Type:** Lookup

**Refers To:** Account

### AccountLevel04Id

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The reference to the account level hierarchy.

This is a relationship field.

**Relationship Name:** AccountLevel04

**Relationship Type:** Lookup

**Refers To:** Account

### AccountLevel05Id

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The reference to the account level hierarchy.

This is a relationship field.

**Relationship Name:** AccountLevel05

**Relationship Type:** Lookup

**Refers To:** Account

### AccountLevel06Id

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The reference to the account level hierarchy.

This is a relationship field.

**Relationship Name:** AccountLevel06

**Relationship Type:** Lookup

**Refers To:** Account

### AccountLevel07Id

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The reference to the account level hierarchy.

This is a relationship field.

**Relationship Name:** AccountLevel07

**Relationship Type:** Lookup

**Refers To:** Account

### AccountLevel08Id

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The reference to the account level hierarchy.

This is a relationship field.

**Relationship Name:** AccountLevel08

**Relationship Type:** Lookup

**Refers To:** Account

### AccountLevel09Id

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The reference to the account level hierarchy.

This is a relationship field.

**Relationship Name:** AccountLevel09

**Relationship Type:** Lookup

**Refers To:** Account

### AccountLevel10Id

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The reference to the account level hierarchy.

This is a relationship field.

**Relationship Name:** AccountLevel10

**Relationship Type:** Lookup

**Refers To:** Account

### AccountLevel11Id

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The reference to the account level hierarchy.

This is a relationship field.

**Relationship Name:** AccountLevel11

**Relationship Type:** Lookup

**Refers To:** Account

### AccountLevel12Id

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The reference to the account level hierarchy.

This is a relationship field.

**Relationship Name:** AccountLevel12

**Relationship Type:** Lookup

**Refers To:** Account

### AccountLevel13Id

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The reference to the account level hierarchy.

This is a relationship field.

**Relationship Name:** AccountLevel13

**Relationship Type:** Lookup

**Refers To:** Account

### AccountLevel14Id

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The reference to the account level hierarchy.

This is a relationship field.

**Relationship Name:** AccountLevel14

**Relationship Type:** Lookup

**Refers To:** Account

### AccountLevel15Id

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The reference to the account level hierarchy.

This is a relationship field.

**Relationship Name:** AccountLevel15

**Relationship Type:** Lookup

**Refers To:** Account

### ExecutionRefIdentifier

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Unique identifier for upsert operations from external systems.

### InternalOrganizationUnitId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The business unit of the account hierarchy.

This is a relationship field.

**Relationship Name:** InternalOrganizationUnit

**Relationship Type:** Lookup

**Refers To:** InternalOrganizationUnit

### IsPromotionRole

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the account has a promotion role. This field is used for segmentation and filtering flattened hierarchy records.

### IsStoreRole

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the account record has the Store role. This field is used for segmentation and filtering flattened hierarchy records.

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

### NodeLevel

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The reference to the node level in the hierarchy.

### OwnerId

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** ID of the record owner.

This is a polymorphic relationship field.

**Relationship Name:** Owner

**Relationship Type:** Lookup

**Refers To:** Group, User

### Source

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The source object of the hierarchy.

Possible values are:

-   `Account`
-   `AccountAccountRelation`

### UsageType

**Type:** picklist

**Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

**Description:** Specifies the business process of the record.

Possible values are:

-   `Retail`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[AccountFlattenedHierarchyHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.

-   **[AccountFlattenedHierarchyOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_ownersharingrule.htm)**

    Sharing rules are available for the object.

-   **[AccountFlattenedHierarchyShare](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_share.htm)**

    Sharing is available for the object.
