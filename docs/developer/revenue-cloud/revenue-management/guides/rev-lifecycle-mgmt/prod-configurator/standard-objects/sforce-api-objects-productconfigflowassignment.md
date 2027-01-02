---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0d2d3e8a10a8f35368d17296c7923f06a1d33038bac58a3c05b653dff2b5b47b
title: ProductConfigFlowAssignment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/standard-objects/sforce-api-objects-productconfigflowassignment.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-productconfigflowassignment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f69bc07f7f7004b1e1f3e92343aff2f6adbbc6bed3512d3645fcabfbedc1fb90
products:
  - Revenue Cloud
---

# ProductConfigFlowAssignment

A junction object that represents the many-to-many relationship between Product Configuration Flow, Product, and Product Classification. This object is available in API version 60.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### AssignmentType

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies whether the Product Configuration Flow is assigned to the primary product or classification, or to dynamic components added within a bundle.

Valid values are `DynamicAdditionFlow` or `PrimaryConfiguratorFlow`.

The default value is `PrimaryConfiguratorFlow`. Available in API version 65.0 and later.

### ProductClassificationId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The product classification associated with the Product Configuration Flow.

This field is a relationship field.

-   **Relationship Name**: ProductClassification
-   **Relationship Type**: Lookup
-   **Refers To**: ProductClassification

### ProductConfigurationFlowId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The Product Configuration Flow associated with the Product Classification or Product.

This field is a relationship field.

-   **Relationship Name**: ProductConfigurationFlow
-   **Relationship Type**: Lookup
-   **Refers To**: ProductConfigurationFlow

### ProductId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The product associated with the Product Configuration Flow.

This field is a relationship field.

-   **Relationship Name**: Product
-   **Relationship Type**: Lookup
-   **Refers To**: Product2

