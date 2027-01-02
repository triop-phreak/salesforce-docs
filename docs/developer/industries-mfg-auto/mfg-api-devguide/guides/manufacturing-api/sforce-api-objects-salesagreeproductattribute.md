---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 62be2cb74f2f7e633a78b171929b5f23e71c15e761fc1f8f73dafc06f71cd021
title: SalesAgreeProductAttribute
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/sforce-api-objects-salesagreeproductattribute.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-salesagreeproductattribute.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 57358d4ed505a01431fa5a9945d416fa2c2410fa6a7cbbb12d291213c930ecee
products:
  - Manufacturing
---

# SalesAgreeProductAttribute

Represents a virtual object that stores the key-value pairs for attributes of sales agreement products. This object is available in API version 60.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `query()`, `update()`, `upsert()`

## Fields

### AttributeDefinitionId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The definition of the attribute that describes the sales agreement product.

    This field is a relationship field.

-   **Relationship Name**: AttributeDefinition
-   **Relationship Type**: Lookup
-   **Refers To**: AttributeDefinition

### AttributeDefinitionName

-   **Type**: string
-   **Properties**: Filter, Group, idLookup, Nillable, Sort
-   **Description**: The name of the sales agreement product attribute.

### AttributePicklistValueId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The value in the attribute picklist that describes the sales agreement product.

    This field is a relationship field.

-   **Relationship Name**: AttributePicklistValue
-   **Relationship Type**: Lookup
-   **Refers To**: AttributePicklistValue

### AttributeValue

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The value of the sales agreement product attribute.

### SalesAgreementProductId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The sales agreement product that the sales agreement product attribute describes.

    This field is a relationship field.

-   **Relationship Name**: SalesAgreementProduct
-   **Relationship Type**: Lookup
-   **Refers To**: SalesAgreementProduct

### UnitOfMeasure

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The unit of measure associated with the sales agreement product attribute.

    This field is a relationship field.

-   **Relationship Name**: UnitOfMeasure
-   **Relationship Type**: Lookup
-   **Refers To**: UnitOfMeasure

