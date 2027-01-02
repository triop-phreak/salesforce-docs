---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 35dd5a5ce0d7d96c247c18f1e372c21abf8ecd7ea08dd079ec268cbb8d18c976
title: ProductConfigurationFlow
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/standard-objects/sforce-api-objects-productconfigurationflow.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-productconfigurationflow.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 377c621bcc1b1937ed96cee66d5c37ff9e0473e27eac79388e0c5d897523dca3
products:
  - Revenue Cloud
---

# ProductConfigurationFlow

Specifies the many-to-many relationship between Product Classification, Product, and Flow Definition objects. The flow definition is used to configure standalone and bundled products of a specific product classification along with the product attributes, quantities, and product selling models. This object is available in API version 60.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### FlowIdentifier

-   **Type**: String
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Stores the flow API name.

### IsDefault

-   **Type**: Boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates the default configurator flow.

The default value is `false`.

### IsRequestDetailEditable

-   **Type**: Boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether request attributes and products can be edited (`true`) or not (`false`). When enabled, users can modify the attributes and products in associated cases, incidents, or service requests after the request is created.

The default value is `false`.

### Status

-   **Type**: Picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Indicates the status of the product configuration flow. Possible values include Draft, Active, and Inactive

Possible values are `Active`, `Draft`, or `Inactive`

The default value is `Draft`.

