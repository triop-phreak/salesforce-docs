---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 341415e8e1fd551e6be5cfe2b7ed20350d262aee7f3dce3473d21e741213042b
title: QuoteLineItemAttribute
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/standard-objects/sforce-api-objects-quotelineitemattribute.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-quotelineitemattribute.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c149f65e773669d6be48d5c3b5d236f9dd049248add74906d02475c771b2cab1
products:
  - Revenue Cloud
---

# QuoteLineItemAttribute

Represents a virtual object that stores an attribute specified for a quote line item. This object is available in API version 59.0 and later.

**note:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules

Revenue Management

## Fields

### AttributeDefinitionId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The ID of the attribute definition for this quote line item attribute.

This field is a relationship field.

-   **Relationship Name**: AttributeDefinition
-   **Refers To**: AttributeDefinition

### AttributeName

-   **Type**: string
-   **Properties**: Filter, Group, idLookup, Nillable, Sort
-   **Description**: The name of the quote line item attribute.

### AttributePicklistValueId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the attribute picklist value if the attribute is a picklist type.

This field is a relationship field.

-   **Relationship Name**: AttributePicklistValue
-   **Refers To**: AttributePicklistValue

### AttributeValue

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The value of the quote line item attribute. For example 5-TB storage.

You can use this field to filter records only if the DataType value in the related `AttributeDefinitionId` record is `Text`. If the DataType value is `Picklist`, use the value in the `AttributePicklistValueId` field for filtering. You can’t use this field to filter records if the DataType value is `Checkbox`, `Currency`, `Date`, `Datetime`, `Multipicklist`, `Number`, or `Percent`.

### ExternalId

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: An auto-generated ID of the attribute record saved in an external system, such as an HBase database.

### IsPriceImpacting

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: The pricing impacting the status of the attribute.

The default value is `false`.

### QuoteLineItemId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The associated parent quote line item.

This field is a relationship field.

-   **Relationship Name**: QuoteLineItem
-   **Relationship Type**: Master-detail
-   **Refers To**: QuoteLineItem (the master object)

## Usage

This object doesn’t support custom fields, validation rules, or triggers. In SOQL queries, you can filter records by using `Id` and `AttributeDefinition`. You can’t use `AttributeValue` in the `WHERE` clause.

