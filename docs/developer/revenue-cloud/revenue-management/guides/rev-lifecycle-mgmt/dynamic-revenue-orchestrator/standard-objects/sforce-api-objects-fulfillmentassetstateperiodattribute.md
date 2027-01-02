---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c090bcc954de0102733913d6396d2cdb733f1d76fc3ceed666aa7c1bf660abdb
title: FulfmtAssetStatePeriodAttr
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/dynamic-revenue-orchestrator/standard-objects/sforce-api-objects-fulfillmentassetstateperiodattribute.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-fulfillmentassetstateperiodattribute.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 19956c23d7ed6ce35a0ab344a03b54b35dc10d62466d3411bc4e67cef0ca1277
products:
  - Revenue Cloud
---

# FulfmtAssetStatePeriodAttr

Represents the key-value pair of a fulfillment asset attribute applicable during a specific asset state period. This object is available in API version 67.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules

## Fields

### AttributeDefinitionId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Represents the definition of the fulfillment asset state period attribute.

This field is a relationship field.

-   **Relationship Name**: AttributeDefinition
-   **Refers To**: AttributeDefinition

### AttributeName

-   **Type**: string
-   **Properties**: Filter, Group, idLookup, Nillable, Sort
-   **Description**: Represents the name of the fulfillment asset state period attribute.

### AttributePicklistValueId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Represents the reference identifier of the selected picklist value.

This field is a relationship field.

-   **Relationship Name**: AttributePicklistValue
-   **Refers To**: AttributePicklistValue

### AttributeValue

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Represents the value of the fulfillment asset state period attribute.

### ExternalId

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Represents the external ID of the fulfillment asset state period attribute.

### FulfillmentAssetStatePeriodId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Represents the fulfillment asset period applicable to the object.

This field is a relationship field.

-   **Relationship Name**: FulfillmentAssetStatePeriod
-   **Relationship Type**: Master-detail
-   **Refers To**: FulfillmentAssetStatePeriod (the master object)

