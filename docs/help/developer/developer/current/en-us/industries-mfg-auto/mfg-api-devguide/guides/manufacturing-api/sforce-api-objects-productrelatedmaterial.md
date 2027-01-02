---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 02833f32e58e46b2d202ecdae406c02a0dadd412de0cfc8c8dd26091cdfeb953
title: ProductRelatedMaterial
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/sforce-api-objects-productrelatedmaterial.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-productrelatedmaterial.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 49e5adc6a70794dd9279bcf25c3b7b375e1d5756c801f5b12bff166e2af9bec0
products:
  - Manufacturing
---

# ProductRelatedMaterial

Represents information about the components of a product. This object is available in API version 55.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Description

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The description of the product component record.

### EffectiveEndDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date until when the product component is effective.

### EffectiveStartDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date from which the product component is effective.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferenceDate` is not null, the user accessed this record or list view indirectly.

### LeadTime

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The lead time required to manufacture the product component.

### LeadTimeUomId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The unit of measure for the lead time.

    This is a relationship field.

-   **Relationship Name**: LeadTimeUom
-   **Relationship Type**: Lookup
-   **Refers To**: UnitOfMeasure

### ManufacturingProgramId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The manufacturing program associated with the Product Related Material.

    This is a relationship field.

-   **Relationship Name**: ManufacturingProgram
-   **Relationship Type**: Lookup
-   **Refers To**: ManufacturingProgram

### MinimumEligibleQuantity

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The minimum quantity of the product component that’s required to accept the deal.

### MinimumEligibleQuantityUomId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The unit of measure for the minimum eligible quantity of the product component.

    This is a relationship field.

-   **Relationship Name**: MinimumEligibleQuantityUom
-   **Relationship Type**: Lookup
-   **Refers To**: UnitOfMeasure

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the product component record.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the owner of this object.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### ProductComponentId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The unique identifier for the product component.

    This is a relationship field.

-   **Relationship Name**: ProductComponent
-   **Relationship Type**: Lookup
-   **Refers To**: Product2

### ProductCpntPricebookId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The pricebook entry associated with the Product Related Material.

    This is a relationship field.

-   **Relationship Name**: ProductCpntPricebook
-   **Relationship Type**: Lookup
-   **Refers To**: Pricebook2

### ProductId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The product associated with the component.

    This is a relationship field.

-   **Relationship Name**: Product
-   **Relationship Type**: Lookup
-   **Refers To**: Product2

### QuantityPerProductUnit

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The number of units of the component required per unit of the product.

### QuantityUomId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The unit of measure for the component quantity.

    This is a relationship field.

-   **Relationship Name**: QuantityUom
-   **Relationship Type**: Lookup
-   **Refers To**: UnitOfMeasure

### UsageCategory

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the category of usage for the product component.

