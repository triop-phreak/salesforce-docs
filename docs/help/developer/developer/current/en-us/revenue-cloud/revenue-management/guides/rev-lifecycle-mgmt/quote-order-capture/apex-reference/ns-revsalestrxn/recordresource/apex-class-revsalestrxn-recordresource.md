---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6a906fd1d8f3e2005582705cd6d95d596c093d1e1ce63d99ef92c87467b96bf1
title: RecordResource Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/apex-reference/ns-revsalestrxn/recordresource/apex-class-revsalestrxn-recordresource.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-class-revsalestrxn-recordresource.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e7c043d29cfdc21d0c3edb231a31a5cf94ba1da65316e72ff37274d01f65df73
products:
  - Revenue Cloud
---

# RecordResource Class

Contains constructors and properties to create a record object from the field values of a sales transaction.

## Namespace

[RevSalesTrxn](https://developer.salesforce.com/docs/revenue/revenue-management/apex-namespace-revsalestrxn.md)

## Example

```apex
RevSalesTrxn.RecordResource quoteRecord = new RevSalesTrxn.RecordResource(Quote.getSobjectType(),'POST');
```

-   **[RecordResource Constructors](#recordresource-constructors)**  

    Learn more about the available constructors with the RecordResource class.

-   **[RecordResource Properties](#recordresource-properties)**  

    Learn more about the available properties with the RecordResource class.

## RecordResource Constructors

Learn more about the available constructors with the RecordResource class.

The `RecordResource` class has these constructors.

-   **[RecordResource(type, method, groupAction, criteria)](#recordresourcetype-method-groupaction-criteria)**  

    Creates an instance of the RecordResource class to assign values to the fields of a sales transaction by using the sObject type, API method, and sales transaction ID properties. Additionally, you can group order or quote line items based on a criteria by using the groupAction and criteria properties.

-   **[RecordResource(type, method, id)](#recordresourcetype-method-id)**  

    Creates an instance of the RecordResource class to assign values to the fields of a sales transaction by using the sObject type, API method, and sales transaction ID properties.

-   **[RecordResource(type, method)](#recordresourcetype-method)**  

    Creates an instance of the RecordResource class to assign the values to the fields of a sales transaction by using the sObject type and API method properties.

### `RecordResource(type, method, groupAction, criteria)`

Creates an instance of the RecordResource class to assign values to the fields of a sales transaction by using the sObject type, API method, and sales transaction ID properties. Additionally, you can group order or quote line items based on a criteria by using the groupAction and criteria properties.

#### Signature

`public RecordResource(Schema.SObjectType type, String method, String groupAction, Map<String,ANY> criteria)`


#### Parameters

**_type_**

Type: [Schema.SObjectType](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Schema_SObjectType.htm)

Object that’s returned from the field describe result using the `getReferenceTo()` method or from the sObject describe result using the `getSObjectType() `method.

**_method_**

Type: String

Method for the API request, such as POST, PATCH, or DELETE.

**_groupAction_**

Type: String

Action to group order or quote line items. Valid values are:

-   `GroupBy`
-   `Group`
-   `Ungroup`
-   `GroupAll`
-   `DeleteGroup`

**_criteria_**

Type: Map\<String,ANY>

Criteria to group order or quote line items. For example, group order or quote line items based on a monthly billing frequency.

### `RecordResource(type, method, id)`

Creates an instance of the RecordResource class to assign values to the fields of a sales transaction by using the sObject type, API method, and sales transaction ID properties.

#### Signature

`public RecordResource(Schema.SObjectType type, String method, Id id)`


#### Parameters

**_type_**

Type: [Schema.SObjectType](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Schema_SObjectType.htm)

Object that’s returned from the field describe result using the `getReferenceTo()` method or from the sObject describe result using the `getSObjectType() `method.

**_method_**

Type: String

Method for the API request, such as POST, PATCH, or DELETE.

**_id_**

Type: Id

ID of the sales transaction, such as a quote or an order.

### `RecordResource(type, method)`

Creates an instance of the RecordResource class to assign the values to the fields of a sales transaction by using the sObject type and API method properties.

#### Signature

`public RecordResource(Schema.SObjectType type, String method)`


#### Parameters

**_type_**

Type: [Schema.SObjectType](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Schema_SObjectType.htm)

Object that’s returned from the field describe result using the `getReferenceTo()` method or from the sObject describe result using the `getSObjectType()`method.

**_method_**

Type: String

Method for the API request, such as POST, PATCH, or DELETE.

## RecordResource Properties

Learn more about the available properties with the RecordResource class.

The `RecordResource` class includes these properties.

-   **[criteria](#criteria)**  

    Set the criteria property to group order or quote line items. For example, group order or quote line items based on a monthly billing frequency.

-   **[fieldValues](#fieldvalues)**  

    Set the fieldValues property to assign values to the fields to update the sales transaction.

-   **[groupAction](#groupaction)**  

    Set the groupAction property to group order or quote line items.

-   **[id](#id)**  

    Set the id property to assign the ID of the sales transaction record.

-   **[method](#method)**  

    Set the method property to specify the API request method, such as POST, PATCH, or DELETE.

-   **[type](#type)**  

    Set the type property to assign the object type that’s returned from the field describe result by using the getReferenceTo() method or from the sObject describe result by using the getSObjectType() method.

### `criteria`

Set the criteria property to group order or quote line items. For example, group order or quote line items based on a monthly billing frequency.

#### Signature

`public Map<String,ANY> criteria {get; set;}`


#### Property Value

Type: Map\<String,ANY>

### `fieldValues`

Set the fieldValues property to assign values to the fields to update the sales transaction.

#### Signature

`public Map<String,ANY> fieldValues {get; set;}`


#### Property Value

Type: ListMap\<String,ANY>

### `groupAction`

Set the groupAction property to group order or quote line items.

You can group order or quote line items based on location, work types, or departments, if groups are enabled for your org. Groups provide a visualization of the products to view large quotes.

#### Signature

`public String groupAction {get; set;}`


#### Property Value

Type: String

Valid values are:

-   `GroupBy`
-   `Group`
-   `Ungroup`
-   `GroupAll`
-   `DeleteGroup`

### `id`

Set the id property to assign the ID of the sales transaction record.

#### Signature

`public String id {get; set;}`


#### Property Value

Type: String

### `method`

Set the method property to specify the API request method, such as POST, PATCH, or DELETE.

#### Signature

`public String method {get; set;}`


#### Property Value

Type: String

### `type`

Set the type property to assign the object type that’s returned from the field describe result by using the getReferenceTo() method or from the sObject describe result by using the getSObjectType() method.

#### Signature

`public Schema.SObjectType type {get; set;}`


#### Property Value

Type: [Schema.SObjectType](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Schema_SObjectType.htm)
