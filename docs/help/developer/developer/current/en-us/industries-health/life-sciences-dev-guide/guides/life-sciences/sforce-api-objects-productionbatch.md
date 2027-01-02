---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bafb3c800fe788f187b36e80685f416dd6d4ea8c0885d3e02dc5657cdbc39cdf
title: ProductionBatch
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-productionbatch.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-productionbatch.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5b6c25895c0ae49e2946826db5260e3f85759440d94147c609eb79847038ec2c
products:
  - Life Sciences
---

# ProductionBatch

Represents the batch of homogeneous products manufactured in the same production line. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### BatchCreatedDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date and time when the production batch is created.

### CreationLocationId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the location where the batch is created. This field is a relationship field.
-   **Relationship Name**: CreationLocation
-   **Refers To**: Location

### Description

-   **Type**: textarea
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The description of the production batch.

### ExpirationDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date and time when the batch expires and is no longer usable.

### InitialQuantity

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The initial quantity of products in the production batch.

### IsActive

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the production batch is active (`true`) or not (`false`).
-   **Default value**: `false`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view.

### ManufacturingDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The manufactured date and time for the production batch.

### ManufacturingLocationId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the manufacturing location of the production batch. This field is a relationship field.
-   **Relationship Name**: ManufacturingLocation
-   **Refers To**: Location

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the production batch.

### OriginType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the type of origin of the batch.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the owner or creator of this object. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### ProductId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The product associated with the production batch. This field is a relationship field.
-   **Relationship Name**: Product
-   **Refers To**: Product2

### QuantityUnitOfMeasure

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the unit of measure for the products of the production batch.

### UniqueIdentificationNumber

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: The unique identification number of the production batch. This field is unique within your organization.

