---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f701dafd966a8882e6cc762687fee3931f3b0c71f1b1ca64aa508f2963549e17
title: StandardObjectNameShare
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-associated-objects-share.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4ccc228e9fb7338673667e31aac61b2b26b1ec1d3e0a810316d0dc3d91945ab4
products:
  - Consumer Goods
---

# *StandardObjectName*Share

*StandardObjectName*Share is the model for all share objects associated with standard objects. These objects represent a sharing entry on the standard object.

The object name is variable and uses *StandardObjectName*Share syntax. For example, AccountBrandShare is a sharing entry on an account brand. We list the available associated share objects at the end of this topic. For specific version information, see the standard object documentation.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules

For specific special access rules, if any, see the documentation for the standard object. For example, for AccountBrandShare, see the special access rules for AccountBrand.

## Fields

### AccessLevel

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The level of access allowed. Values are:

    -   `All` (owner)
    -   `Edit` (read/write)
    -   `Read` (read only)

### ParentId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: ID of the parent record.

### RowCause

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: Reason that the sharing entry exists.

### UserOrGroupId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: ID of the user or group that has been given access to the object.

## Objects That Follow This Model

These objects follow the standard pattern for associated feed objects.

-   AssessmentIndicatorDefinitionShare
-   AssessmentTaskShare
-   AssessmentTaskDefinitionShare
-   AssortmentShare
-   OtherComponentTask
-   PromotionShare
-   RetailLocationGroupShare
-   RetailStoreShare
-   RetailStoreKpiShare
-   StoreProductShare
-   VisitShare

