---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 22c784087ab2c46c887414d73d8ae60c5a4feb74c887c7668ad141308e485d48
title: ProductInternalOrgUnit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_productinternalorgunit.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_productinternalorgunit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1e77b3512fe836785eb83919206cbfb060f1bf3d2a884f2e5a80a13931a66804
products:
  - Consumer Goods
---
# ProductInternalOrgUnit

Each row represents the relationship between a product and an internal organization unit, defining market-specific strategies based on regional consumer behavior and buying patterns.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### DeliveryPhaseEndDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The delivery status change on the end date.

### DeliveryPhaseStartDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The delivery status change on the start date.

### FieldSalesEndDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The field sales status change on the end date.

### FieldSalesStartDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The field sales status change on the start date.

### InternalOrganizationUnitId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The Internal Organisation Unit associated with the product.

This is a relationship field.

**Relationship Name:** InternalOrganizationUnit

**Relationship Type:** Lookup

**Refers To:** InternalOrganizationUnit

### IsQualified

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the productIOU is qualified based on the qualification rules. For a productIOU to qualify, this field should be true.

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user referenced this record.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user viewed this record.

### LaunchPhaseEndDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The launch phase status change on the end date.

### LaunchPhaseStartDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The launch phase status change on the start date.

### LifecyclePhase

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The state of product's lifecycle.

Possible values are:

-   `Active`
-   `Check`
-   `Deleted`
-   `Passive`
-   `Paused`
-   `PhaseOut`
-   `Plan`
-   `Preparation`
-   `Remainders`
-   `Startup`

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

### PlanningEndDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The planning end date.

### PlanningStartDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The planning start date.

### ProductId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The product that is associated with the business unit.

This is a relationship field.

**Relationship Name:** Product

**Relationship Type:** Lookup

**Refers To:** Product2

### TaxClassification

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Specifies the tax rate category applicable to the product during pricing calculations. For example, Standard or Reduced.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[ProductInternalOrgUnitHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.

-   **[ProductInternalOrgUnitOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_ownersharingrule.htm)**

    Sharing rules are available for the object.

-   **[ProductInternalOrgUnitShare](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_share.htm)**

    Sharing is available for the object.
