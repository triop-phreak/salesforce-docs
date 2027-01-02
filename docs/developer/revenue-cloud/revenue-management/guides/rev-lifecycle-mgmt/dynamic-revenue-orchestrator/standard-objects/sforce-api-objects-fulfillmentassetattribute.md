---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7db0aadcc8199c87949acc3cc9f1a97831153af9ae3267eea7ee8fba8551408e
title: FulfillmentAssetAttribute
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/dynamic-revenue-orchestrator/standard-objects/sforce-api-objects-fulfillmentassetattribute.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-fulfillmentassetattribute.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 86e4d6f4d2ab6337a1d1b42cd12e7fd99fc336bc70d91bf5fc65ff34040475c1
products:
  - Revenue Cloud
---

# FulfillmentAssetAttribute

Represents an attribute of a fulfillment asset. This object is available in API version 61.0 and later.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `query()`, `update()`, `upsert()`

## Fields

### AttributeDefinitionId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The attribute definition in the catalog.

This field is a relationship field.

-   **Relationship Name**: AttributeDefinition
-   **Relationship Type**: Lookup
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
-   **Relationship Type**: Lookup
-   **Refers To**: AttributePicklistValue

### AttributeValue

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The value of the attribute.

### ExternalId

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: For internal use only.

### FulfillmentAssetId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The identifier of the fulfillment asset.

This field is a relationship field.

-   **Relationship Name**: FulfillmentAsset
-   **Relationship Type**: Master-detail
-   **Refers To**: FulfillmentAsset (the master object)

