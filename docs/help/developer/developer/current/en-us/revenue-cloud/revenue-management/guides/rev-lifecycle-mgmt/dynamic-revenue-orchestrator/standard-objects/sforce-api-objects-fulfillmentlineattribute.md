---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: be9df1758e114f7801e06cf3b4ad25e0bffea7d5b1a748b7a65040baa2f0879b
title: FulfillmentLineAttribute
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/dynamic-revenue-orchestrator/standard-objects/sforce-api-objects-fulfillmentlineattribute.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-fulfillmentlineattribute.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b8ca1ca5d7fcd535a7682f2e76cd3ecc713c9bdee4f7a62b24753472a9e869b6
products:
  - Revenue Cloud
---

# FulfillmentLineAttribute

Represents an attribute of a fulfillment order line. This object is available in API version 61.0 and later.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `query()`, `update()`, `upsert()`

## Fields

### AttributeDefinitionId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: A unique identifier for the attribute definition in the catalog.

This field is a relationship field.

-   **Relationship Name**: AttributeDefinition
-   **Refers To**: AttributeDefinition

### AttributeName

-   **Type**: string
-   **Properties**: Filter, Group, idLookup, Nillable, Sort
-   **Description**: The name of the attribute.

### AttributePicklistValueId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: For internal use only.

This field is a relationship field.

-   **Relationship Name**: AttributePicklistValue
-   **Refers To**: AttributePicklistValue

### AttributeValue

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The value of the attribute.

### ExternalId

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID that uniquely identifies the relationship in an external data source.

### FulfillmentOrderLineItemId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: A unique identifier for the fulfillment order line item.

This field is a relationship field.

-   **Relationship Name**: FulfillmentOrderLineItem
-   **Relationship Type**: Master-detail
-   **Refers To**: FulfillmentOrderLineItem (the master object)

