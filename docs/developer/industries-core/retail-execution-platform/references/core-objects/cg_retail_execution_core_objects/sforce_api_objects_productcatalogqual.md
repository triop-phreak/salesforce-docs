---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7bf6c7f4b63352f7ef5c11b8e23a89faf5944f541b27b0b80c1bfa5e60ec239a
title: ProductCatalogQual
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_productcatalogqual.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_productcatalogqual.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 77cb49f4d5b53192c8411df427c4a9f0d5048fb2df74a75692bd425199135d57
products:
  - Consumer Goods
---
# ProductCatalogQual

Each row of this object connects product catalogs to internal organization units to define which catalog applies in each market for order taking. This association ensures that sales teams access the correct catalog based on market requirements for order taking, accurate product selection, and consistent reporting.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### EffectiveFromDate

**Type:** date

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The date when the product catalog qualification becomes effective.

### EffectiveToDate

**Type:** date

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The date when the product catalog qualification expires.

### InternalOrganizationUnitId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The internal organization unit associated with the product catalog.

This is a relationship field.

**Relationship Name:** InternalOrganizationUnit

**Relationship Type:** Lookup

**Refers To:** InternalOrganizationUnit

### IsQualified

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the internal organization unit qualifies for the product catalog.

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

### OwnerId

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** ID of the record owner.

This is a polymorphic relationship field.

**Relationship Name:** Owner

**Relationship Type:** Lookup

**Refers To:** Group, User

### ProductCatalogId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The product catalog that is associated with the internal organization unit.

This is a relationship field.

**Relationship Name:** ProductCatalog

**Relationship Type:** Lookup

**Refers To:** ProductCatalog

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[ProductCatalogQualHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.

-   **[ProductCatalogQualOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_ownersharingrule.htm)**

    Sharing rules are available for the object.

-   **[ProductCatalogQualShare](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_share.htm)**

    Sharing is available for the object.
