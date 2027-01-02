---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d0dbcd84332e4754aee6983ac75726b814b139a3f194d6a771fb617c0fe191b4
title: Order
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/placeorder-rest-api/guides/api-placeorder/sforce-placeorder-rest-api-standalone.md
canonical_url: https://developer.salesforce.com/docs/revenue/placeorder-rest-api/guide/sforce-placeorder-rest-api-standalone.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ff10099b011a25f775928ab0a3dce9e44f697138c6c192fba62a2888d4c738ef
products:
  - Revenue Cloud
---

# Order

Use this resource to add one or more new order products and custom object records to an existing order or to retrieve data for a specific order.

## Syntax

You can only PATCH one order at a time.

If available, GET method retrieves the orders’ child order products and custom objects under the order or order products.

**URI**


```nolang
/services/data/API_VERSION/commerce/sale/order/ORDER_ID
```

Where `API_VERSION` and `ORDER_ID` are variables.

For retrieving filtered data:


```nolang
/services/data/API_VERSION/commerce/sale/order/ORDER_ID?order.orderItems.FIELD_NAME=VALUE
```

Where `API_VERSION`, `ORDER_ID`, `FIELD_NAME` and `VALUE` are variables.

**Available since release**

30.0

**Formats**

JSON

**HTTP methods**

POST

## Request body

|Property|Type|Description|Since Version|
|--------|----|-----------|-------------|
|`attributes`|[Attributes](#attributes)|Type and URL of the order.|30.0|
|`OrderItems`|[Order Products](#order-products)|Child order products of the new order.|30.0|
|`CUSTOM_OBJECT__r`|[Custom Object](#custom-objects)|Child custom object records of the new order.|30.0|

### Attributes

|Property|Type|Description|Since Version|
|--------|----|-----------|-------------|
|`type`|String|Format of the resource.|30.0|

### Order Products

|Property|Type|Description|Since Version|
|--------|----|-----------|-------------|
|`attributes`|[Attributes](#attributes)|Type and URL of the order product.|30.0|
|`PricebookEntryId`|String|Unique record identifier for the associated price book entry.|30.0|
|`quantity`|Number|Number of units of the order product.|30.0|
|`UnitPrice`|Currency|The unit price for the order product.|30.0|
|`orderId`|String|Unique record identifier for the parent order.|30.0|
|`Id`|String|Unique order product identifier.|30.0|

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


The following aren’t supported.

-   Arrays of values. For example: `order.orderItems.effectiveDate=2013–01–01,2013–01–02`.
-   Operators: `>`, `>=`, `<` and `<=`
-   The `OR` condition

|Parameters|Description|
|----------|-----------|
|`order`|The object name of the record being filtered. In this resource, this is always `order`.|
|`orderItems`|The relationship name of the field that the order’s data will be filtered by. In this resource, this is always `orderItems`.|
|field name|The field whose value to filter by. For example, if you want to only retrieve order products with a certain start date, the field name is `effectivedate`.|
|value|The value to filter by. For example, if you want to only retrieve order products that started on January 1, 2013, the value is `2013–01–01`.|

## Response Body

|Property|Type|Description|
|--------|----|-----------|
|`totalSize`|Number|Total number of records listed.|
|`records`|[Records](#records)[]|Attributes and IDs of the new records.|

### Records

|Property|Type|Description|
|--------|----|-----------|
|`attributes`|[Attributes](#attributes)|Type and URL for the record.|
|`Id`|String|Unique record identifier.|

### Attributes

|Property|Type|Description|
|--------|----|-----------|
|`type`|String|Format of the resource.|
|`url`|URI|Resource URL.|

## Examples

-   [Add Order Products to an Existing Order](https://developer.salesforce.com/docs/revenue/placeorder-rest-api/guide/sforce-placeorder-rest-api-add-orderprod.md)
-   [Get Details About an Order](https://developer.salesforce.com/docs/revenue/placeorder-rest-api/guide/sforce-placeorder-rest-api-get-details-order.md)
-   [Filter Details About an Order](https://developer.salesforce.com/docs/revenue/placeorder-rest-api/guide/sforce-placeorder-rest-api-filter-details-order.md)

