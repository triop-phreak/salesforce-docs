---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cf2086803523ad74fe723d90df615c7ebec7a86aaadd1f704b62c3e684d25316
title: RecordResource Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/apex-reference/ns-commerceorders/recordresource/apex-class-commerceorders-recordresource.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-class-commerceorders-recordresource.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 725c9f60370fbf8fa264af67617db7467a44efdc742563e49b1430c7d7912dd8
products:
  - Revenue Cloud
---

# RecordResource Class

Contains constructors and properties to create a record object from field values of an order.

## Namespace

[CommerceOrders](https://developer.salesforce.com/docs/revenue/revenue-management/apex-namespace-commerceorders.md)

## Example

```apex
CommerceOrders.RecordResource orderRecord = new CommerceOrders.RecordResource(Order.getSobjectType(), 'POST');
orderRecord.fieldValues = orderFieldValues;
```


-   **[RecordResource Constructors](#recordresource-constructors)**  


    Learn more about the available constructors with the `RecordResource` class.

-   **[RecordResource Properties](#recordresource-properties)**  


    Learn more about the available properties with the `RecordResource` class.


## RecordResource Constructors

Learn more about the available constructors with the `RecordResource` class.

The `RecordResource` class includes these constructors.

-   **[RecordResource(type, method, id)](#recordresourcetype-method-id)**  


    Creates an instance of the `RecordResource` class to assign values to the fields of an order item by using the sObject type, API method, and order ID properties.

-   **[RecordResource(type, method)](#recordresourcetype-method)**  


    Creates an instance of the `RecordResource` class to assign the values to the fields of an order item by using the sObject type and API method properties.


### `RecordResource(type, method, id)`

Creates an instance of the `RecordResource` class to assign values to the fields of an order item by using the sObject type, API method, and order ID properties.

#### Signature

`public RecordResource(Schema.SObjectType type, String method, Id id)`



#### Parameters

**_type_**

Type: [Schema.SObjectType](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Schema_SObjectType.htm)

Object that’s returned from the field describe result using the `getReferenceTo()` method or from the sObject describe result using the `getSObjectType()` method.

**_method_**

Type: String

Method for the API request, such as POST or PATCH.

**_id_**

Type: Id

ID of the order.

### `RecordResource(type, method)`

Creates an instance of the `RecordResource` class to assign the values to the fields of an order item by using the sObject type and API method properties.

#### Signature

`public RecordResource(Schema.SObjectType type, String method)`



#### Parameters

**_type_**

Type: [Schema.SObjectType](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Schema_SObjectType.htm)

Object that’s returned from the field describe result using the `getReferenceTo()` method or from the sObject describe result using the `getSObjectType()` method.

**_method_**

Type: String

Method for the API request, such as POST or PATCH.

## RecordResource Properties

Learn more about the available properties with the `RecordResource` class.

The `RecordResource` class includes these properties.

-   **[fieldValues](#fieldvalues)**  


    Set the `fieldValues` property to assign values to the fields to update the order record.

-   **[id](#id)**  


    Set the `id` property to assign the ID of the order record.

-   **[method](#method)**  


    Set the `method` property to specify the API request method, such as POST or PATCH.

-   **[type](#type)**  


    Set the `type` property to assign the object type that’s returned from the field describe result using the `getReferenceTo()` method or from the sObject describe result using the `getSObjectType()` method.


### `fieldValues`

Set the `fieldValues` property to assign values to the fields to update the order record.

#### Signature

`public Map<String,ANY> fieldValues {get; set;}`



#### Property Value

Type: List\<Map\<String,ANY>>

### `id`

Set the `id` property to assign the ID of the order record.

#### Signature

`public String id {get; set;}`



#### Property Value

Type: String

### `method`

Set the `method` property to specify the API request method, such as POST or PATCH.

#### Signature

`public String method {get; set;}`



#### Property Value

Type: String

### `type`

Set the `type` property to assign the object type that’s returned from the field describe result using the `getReferenceTo()` method or from the sObject describe result using the `getSObjectType()` method.

#### Signature

`public Schema.SObjectType type {get; set;}`



#### Property Value

Type: [Schema.SObjectType](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Schema_SObjectType.htm)

