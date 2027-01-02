---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eb901ced1c18e953bd988c142266cd87d4bcb3e9bde0611515bbb460b34da66b
title: Assortment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_assortment.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_assortment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5487ec339d3f08f52ebce53c054fd76c349880fe68b4a587bd0a2f163588fe65
products:
  - Consumer Goods
---
# Assortment

Represents a list of products that are eligible for sale in a store.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AssortmentSpecId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Reference to the Assortment Spec

This is a relationship field.

**Relationship Name:** AssortmentSpec

**Relationship Type:** Lookup

**Refers To:** AssortmentSpec

### Description

**Type:** textarea

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** User-defined description of an assortment of products.

### EndDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Date when the record deactivates automatically.

### IsClosedAssortment

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates if the assortment is closed, meaning only products within this list are typically allowed in an order.

### IsSyncPending

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the sync process is pending or not.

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

### ProcessingServiceVersion

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The version number assigned by the off-platform processing engine for the account product list.

### ShouldSkipVersionUpdate

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** A flag used to bypass the versioning logic during a record update. By default, the value is stored as false.

### StartDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Date when the record becomes available.

### Type

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies the type of assortment.

Possible values are:

-   `AuthorizationList`
-   `CustomerSellingAssortment`
-   `LocationAuthorizationList`
-   `OrderSpecification`
-   `PlanningAssortment`
-   `VisitSpecification`

### UsageType

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Usage Type of this record.

### Version

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The current version number for the authorization list.

### VisitSpecId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The visit specification that uses the assortment.

This is a relationship field.

**Relationship Name:** VisitSpec

**Relationship Type:** Lookup

**Refers To:** VisitSpec

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[AssortmentHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.

-   **[AssortmentOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_ownersharingrule.htm)**

    Sharing rules are available for the object.

-   **[AssortmentShare](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_share.htm)**

    Sharing is available for the object.
