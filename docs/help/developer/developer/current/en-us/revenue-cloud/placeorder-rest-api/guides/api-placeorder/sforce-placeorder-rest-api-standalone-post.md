---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 201e2f65edee67275c1cb39a9546f911bc3860c36fd85736764cfe22f47d1eb0
title: Create Order
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/placeorder-rest-api/guides/api-placeorder/sforce-placeorder-rest-api-standalone-post.md
canonical_url: https://developer.salesforce.com/docs/revenue/placeorder-rest-api/guide/sforce-placeorder-rest-api-standalone-post.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 39fecd32aff595bf53fd5339b79c77fcfd41fa9a1b0929bf187b2035bd6085e2
products:
  - Revenue Cloud
---

# Create Order

With this resource, you can create a new order with order products and custom objects.

## Syntax

If you don’t want to add the order to a contract, you can add it directly to an account. You can only create one new order per call. The request body must have either an account or a contract as its parent record, and it must have a reference to a price book.

**URI**


```nolang
/services/data/API_VERSION/commerce/sale/order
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
|`attributes`|[Attributes](#attributes)|Type and URL of the new order.|30.0|
|`OrderItems`|[Order Products](#order-products)[]|Child order products of the new order.|30.0|
|`CUSTOM_OBJECT__r`|[Custom Objects](#custom-objects)[]|Child custom object records of the new order.|30.0|

### Attributes

|Property|Type|Description|Since Version|
|--------|----|-----------|-------------|
|`type`|String|Format of the resource.|30.0|
|`url`|String|Resource URL.|30.0|

### Order Products

|Property|Type|Description|Since Version|
|--------|----|-----------|-------------|
|`attributes`|[Attributes](#attributes)|Type and URL of the order product.|30.0|
|`PricebookEntryId`|String|Unique record identifier for the associated price book entry.|30.0|
|`quantity`|Number|Number of units of the order product.|30.0|
|`UnitPrice`|Currency|The unit price for the order product.|30.0|
|`Id`|String|Unique order product identifier.|30.0|

### Custom Objects

|Property|Type|Description|Since Version|
|--------|----|-----------|-------------|
|`attributes`|[Attributes](#attributes)|Type and URL of the custom object.|30.0|
|`Id`|String|Unique custom object identifier.|30.0|

## Request parameters

None

## Response Body

|Property|Type|Description|
|--------|----|-----------|
|`totalSize`|Number|Total number of records retrieved.|
|`done`|Boolean|When `true`, the operation was successful.|
|`records`|[Records](#records)[]|Attributes and ID of contract record.|

### Records

|Property|Type|Description|
|--------|----|-----------|
|`attributes`|[Attributes](#attributes)|Type and URL of the record.|
|`Id`|String|Unique contract identifier.|

### Attributes

|Property|Type|Description|
|--------|----|-----------|
|`type`|String|Format of the resource.|
|`url`|String|Resource URL.|

## Example

See [Add an Order to an Existing Account](https://developer.salesforce.com/docs/revenue/placeorder-rest-api/guide/sforce-placeorder-rest-api-place-order-account.md).

