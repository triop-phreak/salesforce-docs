---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ebba3c7e1e730afe2978b88c6b2268f10ebfaef9592ec1cf1377c28d4673191f
title: RecordResource Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/apex-reference/ns-placequote/recordresource/apex-class-placequote-recordresource.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-class-placequote-recordresource.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 80011dcb3968514f78a81c284cf551c6d453909af5f46130ad95377382b4a177
products:
  - Revenue Cloud
---

# RecordResource Class

Contains constructors and properties to create a record object from the field values of a quote.

## Namespace

[PlaceQuote](https://developer.salesforce.com/docs/revenue/revenue-management/apex-namespace-placequote.md)

## Example

```apex
PlaceQuote.RecordResource quoteLineRelationship1 = new PlaceQuote.RecordResource(QuoteLineRelationship.getSobjectType(),'POST');
```

See [PlaceQuoteRLMApexProcessor](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/apex_class_placequote_PlaceQuoteRLMApexProcessor.htm#apex_placequote_PlaceQuoteRLMApexProcessor_example_implementation) to refer to an example implementation.

-   **[RecordResource Constructors](#recordresource-constructors)**  


    Learn more about the available constructors with the `RecordResource` class.

-   **[RecordResource Properties](#recordresource-properties)**  


    Learn more about the available properties with the `RecordResource` class.


## RecordResource Constructors

Learn more about the available constructors with the `RecordResource` class.

The `RecordResource` class includes these constructors.

-   **[RecordResource(type, method, id)](#recordresourcetype-method-id)**  


    Creates an instance of the `RecordResource` class to assign values to the fields of a quote item by using the sObject type, API method, and quote ID properties.

-   **[RecordResource(type, method)](#recordresourcetype-method)**  


    Creates an instance of the `RecordResource` class to assign the values to the fields of a quote item by using the sObject type and API method properties.


### `RecordResource(type, method, id)`

Creates an instance of the `RecordResource` class to assign values to the fields of a quote item by using the sObject type, API method, and quote ID properties.

#### Signature

`public RecordResource(Schema.SObjectType type, String method, Id id)`



#### Parameters

**_type_**

Type: [Schema.SObjectType](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Schema_SObjectType.htm)

Object that’s returned from the field describe result using the `getReferenceTo()` method or from the sObject describe result using the `getSObjectType() `method.

**_method_**

Type: String

Method for the API request, such as POST or PATCH.

**_id_**

Type: Id

ID of the quote.

### `RecordResource(type, method)`

Creates an instance of the `RecordResource` class to assign the values to the fields of a quote item by using the sObject type and API method properties.

#### Signature

`public RecordResource(Schema.SObjectType type, String method)`



#### Parameters

**_type_**

Type: [Schema.SObjectType](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Schema_SObjectType.htm)

Object that’s returned from the field describe result using the `getReferenceTo()` method or from the sObject describe result using the `getSObjectType() `method.

**_method_**

Type: String

Method for the API request, such as POST or PATCH.

## RecordResource Properties

Learn more about the available properties with the `RecordResource` class.

The `RecordResource` class includes these properties.

-   **[fieldValues](#fieldvalues)**  


    Set the `fieldValues` property to assign values to the fields to update the quote record.

-   **[id](#id)**  


    Set the `id` property to assign the ID of the quote record.

-   **[method](#method)**  


    Set the `method` property to specify the API request method, such as POST or PATCH.

-   **[type](#type)**  


    Set the type property to assign the object type that’s returned from the field describe result by using the `getReferenceTo()` method or from the sObject describe result by using the `getSObjectType()` method.


### `fieldValues`

Set the `fieldValues` property to assign values to the fields to update the quote record.

#### Signature

`public Map<String,ANY> fieldValues {get; set;}`



#### Property Value

Type: List \<Map\<String,ANY>>

### `id`

Set the `id` property to assign the ID of the quote record.

#### Signature

`public String id {get; set;}`



#### Property Value

Type: String

### `method`

Set the `method` property to specify the API request method, such as POST or PATCH.

#### Signature

`public String method {get; set;}`



#### Property Value

Type: String

### `type`

Set the type property to assign the object type that’s returned from the field describe result by using the `getReferenceTo()` method or from the sObject describe result by using the `getSObjectType()` method.

#### Signature

`public Schema.SObjectType type {get; set;}`



#### Property Value

Type: [Schema.SObjectType](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Schema_SObjectType.htm)

