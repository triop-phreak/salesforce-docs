---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b4103cd296288bc773c0cba6a0c10d6017b6fcc9abe12e0e1c284f39530ea626
title: OrderItemAttribute
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/standard-objects/sforce-api-objects-orderitemattribute.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-orderitemattribute.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a52fc2e5850b182db7e8bd1f63384d2d3887505d8347fc5c93e6f3a977156ab6
products:
  - Revenue Cloud
---

# OrderItemAttribute

Represents a virtual object that stores an attribute specified for an order item.This object is available in API version 60.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules

This object is available in Enterprise, Unlimited, and Developer Editions of Revenue Cloud.

## Fields

### AttributeDefinitionId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The ID of the attribute definition for this order item attribute.

This field is a relationship field.

-   **Relationship Name**: AttributeDefinition
-   **Relationship Type**: Lookup
-   **Refers To**: AttributeDefinition

### AttributeName

-   **Type**: string
-   **Properties**: Filter, Group, idLookup, Nillable, Sort
-   **Description**: The name given to order item attribute.

### AttributePicklistValueId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the attribute picklist value if the attribute is a picklist type.

This field is a relationship field.

-   **Relationship Name**: AttributePicklistValue
-   **Relationship Type**: Lookup
-   **Refers To**: AttributePicklistValue

### AttributeValue

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Stores the value of the order item attribute. For example 5-TB storage.

You can use this field to filter records only if the DataType value in the related `AttributeDefinitionId` record is `Text`. If the DataType value is `Picklist`, use the value in the `AttributePicklistValueId` field for filtering. You can’t use this field to filter records if the DataType value is `Checkbox`, `Currency`, `Date`, `Datetime`, `Multipicklist`, `Number`, or `Percent`.

### ExternalId

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: An auto-generated ID of the attribute record saved in an external system (for example an HBase database).

### IsPriceImpacting

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: The pricing impacting the status of the attribute.

The default value is `false`.

### OrderItemId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The parent order item associated with the order item attribute.

This field is a relationship field.

-   **Relationship Name**: OrderItem
-   **Relationship Type**: Lookup
-   **Refers To**: OrderItem

