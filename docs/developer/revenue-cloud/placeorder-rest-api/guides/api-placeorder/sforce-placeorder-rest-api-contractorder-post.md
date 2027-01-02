---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c851b61d7ba5b50638470cc6360d348f797a277b5e0b23799dca6d603d7601ed
title: Create Contract-based Orders
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/placeorder-rest-api/guides/api-placeorder/sforce-placeorder-rest-api-contractorder-post.md
canonical_url: https://developer.salesforce.com/docs/revenue/placeorder-rest-api/guide/sforce-placeorder-rest-api-contractorder-post.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 61c74fc3f607231fd76d7ab5aebc9a200e14c78023c0bdcced7fdac93e518fdd
products:
  - Revenue Cloud
---

# Create Contract-based Orders

With this resource, you can create a new contract with orders and order products, as well as custom object records on the contract or order level.

## Syntax

**URI**


```nolang
/services/data/API_VERSION/commerce/sale
```

Where `API_VERSION` is a variable.

**Available since release**

30.0

**Formats**

JSON

**HTTP methods**

POST

## Request body

|Property|Type|Description|Since Version|
|--------|----|-----------|-------------|
|`attributes`|[Attributes](#attributes)|Type and URL of the new contract.|30.0|
|`AccountId`|String|Unique record identifier for the parent account.|30.0|
|`Status`|String|Status of the contract.|30.0|
|`Orders`|[Orders](#orders)[]|Child orders of the new contract.|30.0|
|`CUSTOM_OBJECT__r`|[Custom Objects](#custom-object-records)[]|Child custom object records of the new contract.|30.0|

### Attributes

|Property|Type|Description|Since Version|
|--------|----|-----------|-------------|
|`type`|String|Format of the resource.|30.0|

### Orders

|Property|Type|Description|Since Version|
|--------|----|-----------|-------------|
|`attributes`|[Attributes](#attributes)|Type and URL of the new order record.|30.0|
|`Status`|String|Status of the order.|30.0|
|`Pricebook2Id`|String|Unique record identifier for the associated price book.|30.0|
|`OrderItems`|[Order Products](#order-products)[]|Child order products of the new order.|30.0|
|`CUSTOM_OBJECT__r`|[Custom Objects](#custom-object-records)[]|Child custom object records of the new order.|30.0|

### Custom Object Records

|Property|Type|Description|Since Version|
|--------|----|-----------|-------------|
|`attributes`|[Attributes](#attributes)|Type and URL of the custom object record.|30.0|
|`Id`|String|Unique record identifier.|30.0|

### Order Products

|Property|Type|Description|Since Version|
|--------|----|-----------|-------------|
|`attributes`|[Attributes](#attributes)|Type and URL of the order product record.|30.0|
|`PricebookEntryId`|String|Unique record identifier for the associated price book entry.|30.0|
|`quantity`|Number|Number of units of the order product.|30.0|
|`UnitPrice`|Currency|The unit price for the order product.|30.0|

## Request parameters

None

## Response Body

|Property|Type|Description|
|--------|----|-----------|
|`totalSize`|Number|Total number of records added.|
|`done`|Boolean|When `true`, the operation was successful.|
|`records`|[Records](#records)[]|Attributes and IDs of records.|

### Records

|Property|Type|Description|
|--------|----|-----------|
|`attributes`|[Attributes](#attributes)|Type and URL for the new record.|
|`Id`|String|Unique identifier for the new record.|

### Attributes

|Property|Type|Description|
|--------|----|-----------|
|`type`|String|Format of the resource.|
|`url`|String|Resource URL.|

## Example

See [Add a Contract and Orders to an Existing Account](https://developer.salesforce.com/docs/revenue/placeorder-rest-api/guide/sforce-placeorder-rest-api-place-orders-contract.md).

## Usage

You can only create one contract at a time. You can’t POST new orders onto an existing contract. For that, see the [Contract-based Orders](https://developer.salesforce.com/docs/revenue/placeorder-rest-api/guide/sforce-placeorder-rest-api-contractorder.md) resource.

