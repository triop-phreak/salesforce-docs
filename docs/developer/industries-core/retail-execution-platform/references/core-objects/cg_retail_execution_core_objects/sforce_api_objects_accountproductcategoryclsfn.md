---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 99293a7be3404f2a73c821640bef769cf99b4334bfa7a99ac5c8b47917efe65c
title: AccountProductCategoryClsfn
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_accountproductcategoryclsfn.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_accountproductcategoryclsfn.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7fa0ec350bbb73262e08b54766e9834412dc4e828754ffa58a6c10bc81b3f58e
products:
  - Consumer Goods
---
# AccountProductCategoryClsfn

Each row records the specialized classification that is assigned to an Account for a single Product Category. This record provides information related to the store’s specific capacity and relevance for that category.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** Specifies the store for classification by product categories.

This is a relationship field.

**Relationship Name:** Account

**Relationship Type:** Lookup

**Refers To:** Account

### ClassificationId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The types of classifications to associate with a product category for an account.

This is a polymorphic relationship field.

**Relationship Name:** Classification

**Relationship Type:** Lookup

**Refers To:** RetailListingModule

### InternalOrganizationUnitId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The internal organization unit of the account product category classification.

This is a relationship field.

**Relationship Name:** InternalOrganizationUnit

**Relationship Type:** Lookup

**Refers To:** InternalOrganizationUnit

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

### ProductCategoryId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The types of product categories to associate with an account.

This is a relationship field.

**Relationship Name:** ProductCategory

**Relationship Type:** Lookup

**Refers To:** ProductCategory

### UsageType

**Type:** picklist

**Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

**Description:** Specifies the business process of the record.

Possible values are:

-   `Retail`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[AccountProductCategoryClsfnHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.

-   **[AccountProductCategoryClsfnOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_ownersharingrule.htm)**

    Sharing rules are available for the object.

-   **[AccountProductCategoryClsfnShare](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_share.htm)**

    Sharing is available for the object.
