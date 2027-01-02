---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4efcbdc43ada4d77482502cc723adabcd470689cb30368a980d75490cf360ca0
title: Contract-based Orders
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/placeorder-rest-api/guides/api-placeorder/sforce-placeorder-rest-api-contractorder.md
canonical_url: https://developer.salesforce.com/docs/revenue/placeorder-rest-api/guide/sforce-placeorder-rest-api-contractorder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e2fc21c7cf28dc565c743a0de2074725e8380972cc5670746dd03b597be693eb
products:
  - Revenue Cloud
---

# Contract-based Orders

With this resource, you can add one or more new orders to an existing contract, as well as order products and custom object records for each order, or you can retrieve data for a specific contract.

## Syntax

If available, GET method retrieves the contract’s child orders and order products, as well as custom objects under the contract and orders.

**URI**


```nolang
/services/data/API_VERSION/commerce/sale/CONTRACT_ID
```

Where `API_VERSION` and `CONTRACT_ID` are variables.

For retrieving filtered data:


```nolang
/services/data/API_VERSION/commerce/sale/CONTRACT_ID?contract.orders.FIELD_NAME=VALUE
```

Where `API_VERSION`, `CONTRACT_ID`, `FIELD_NAME` and `VALUE` are variables.

**Available since release**

30.0

**Formats**

JSON

**HTTP methods**

PATCH, GET

## Request body

|Property|Type|Description|Since Version|
|--------|----|-----------|-------------|
|`attributes`|[Attributes](#attributes)|Type of the contract.|30.0|
|`Id`|String|Unique contract identifier.|30.0|
|`Orders`|[Orders](#order-records)[]|Child orders of the contract.|30.0|

### Attributes

|Property|Type|Description|Since Version|
|--------|----|-----------|-------------|
|`type`|String|Format of the resource.|30.0|

### Order Records

|Property|Type|Description|Since Version|
|--------|----|-----------|-------------|
|`attributes`|[Attributes](#attributes)|Type of the order record.|30.0|
|`Status`|String|Status of the order.|30.0|
|`contractId`|String|Unique record identifier for the parent contract.|30.0|
|`pricebook2Id`|String|Unique record identifier for the associated price book.|30.0|
|`OrderItems`|[Order Products](#order-products)[]|Child order products of the order.|30.0|
|`CUSTOM_OBJECT__r`|[Custom Objects](#custom-objects)[]|Child custom object records of the order.|30.0|

### Order Products

|Property|Type|Description|Since Version|
|--------|----|-----------|-------------|
|`attributes`|[Attributes](#attributes)|Type and URL of the order product.|30.0|
|`PricebookEntryId`|String|Unique record identifier for the associated price book entry.|30.0|
|`quantity`|Number|Number of units of the order product.|30.0|
|`UnitPrice`|Currency|The unit price for the order product.|30.0|

### Custom Objects

|Property|Type|Description|Since Version|
|--------|----|-----------|-------------|
|`attributes`|[Attributes](#attributes)|Type and URL of the custom object.|30.0|
|`Id`|String|Unique custom object identifier.|30.0|

## Request parameters

-   You can use parameters for all standard and custom fields on contracts, orders, order products, and any custom objects directly related to these objects.
-   The parameters must be fully qualified. For example: `OBJECT_NAME.RELATIONSHIP_NAME.FIELD_NAME=VALUE`.

    -   Object name must be all lower-case.
    -   Relationship name must match what is defined on the object and is case-sensitive.
    -   Field name isn’t case sensitive.
    -   If the value is a string, it must be encased in single quotation marks. If the value is a number, it must not be encased. If the value is a date, it should be in the `YYYY-MM-DD` format.
-   You can use multiple parameter fields, separated by "&", to make more detailed filters. For example:

    
    ```nolang
    /services/data/v30.0/commerce/sale/CONTRACT_ID?contract.status='Activated'
    &contract.Orders.status='Draft'&contract.Orders.OrderItems.unitprice=300
    ```

    Where `CONTRACT_ID` is a variable.


The following aren’t supported:

-   Arrays of values. For example: `contract.orders.Status='Activated','Draft'`.
-   Operators: `>`, `>=`, `<` and `<=`
-   The `OR` condition

|Parameters|Description|Since Version|
|----------|-----------|-------------|
|`contract`|The object name of the record being filtered. In this resource, this is always `contract`.|30.0|
|`orders`|The relationship name of the field that the order’s data will be filtered by. In this resource, this is always `orders`.|30.0|
|field name|The field whose value to filter by. For example, if you want to only retrieve orders with a status category, the field name is `StatusCode`.|30.0|
|value|The value to filter by. For example, if you want to only retrieve orders with a status category of Activated, the value is `Activated`.|30.0|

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

## Examples

-   [Add Orders to an Existing Contract](https://developer.salesforce.com/docs/revenue/placeorder-rest-api/guide/sforce-placeorder-rest-api-contract-patch.md)
-   [Get Details About a Contract](https://developer.salesforce.com/docs/revenue/placeorder-rest-api/guide/sforce-placeorder-rest-api-get-details.md)
-   [Filter Details About a Contract](https://developer.salesforce.com/docs/revenue/placeorder-rest-api/guide/sforce-placeorder-rest-api-filter-details.md)

