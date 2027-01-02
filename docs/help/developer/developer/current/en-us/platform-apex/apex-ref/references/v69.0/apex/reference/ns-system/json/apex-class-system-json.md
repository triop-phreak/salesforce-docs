---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4afe410161dda2e92694b2abf38e2fe54f93952438e68cf67295861afa3f765a
title: JSON Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-system/json/apex-class-system-json.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-system-json.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f7c6035dc579baa09248ad2f0b8db1f3fe598289cd5b2c8be2c2b3532fbd7396
products:
  - Salesforce Platform
---

# JSON Class

Contains methods for serializing Apex objects into JSON format and deserializing JSON content that was serialized using the `serialize` method in this class.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

## Usage

Use the methods in the `System.JSON` class to perform round-trip JSON serialization and deserialization of Apex objects.

**See Also**  


-   [*Apex Developer Guide*: Roundtrip Serialization and Deserialization](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-json-json.html)

## JSON Methods

The following are methods for `JSON`. All methods are static.

-   **[createGenerator(prettyPrint)](#creategeneratorprettyprint)**  


    Returns a new JSON generator.

-   **[createParser(jsonString)](#createparserjsonstring)**  


    Returns a new JSON parser.

-   **[deserialize(jsonString, apexType)](#deserializejsonstring-apextype)**  


    Deserializes the specified JSON string into an Apex object of the specified type.

-   **[deserializeStrict(jsonString, apexType)](#deserializestrictjsonstring-apextype)**  


    Deserializes the specified JSON string into an Apex object of the specified type.

-   **[deserializeUntyped(jsonString)](#deserializeuntypedjsonstring)**  


    Deserializes the specified JSON string into collections of primitive data types.

-   **[serialize(objectToSerialize)](#serializeobjecttoserialize)**  


    Serializes Apex objects into JSON content.

-   **[serialize(objectToSerialize, suppressApexObjectNulls)](#serializeobjecttoserialize-suppressapexobjectnulls)**  


    Suppresses `null` values when serializing Apex objects into JSON content.

-   **[serializePretty(objectToSerialize)](#serializeprettyobjecttoserialize)**  


    Serializes Apex objects into JSON content and generates indented content using the pretty-print format.

-   **[serializePretty(objectToSerialize, suppressApexObjectNulls)](#serializeprettyobjecttoserialize-suppressapexobjectnulls)**  


    Suppresses `null` values when serializing Apex objects into JSON content and generates indented content using the pretty-print format.


### createGenerator(prettyPrint)

Returns a new JSON generator.

#### Signature

`public static System.JSONGenerator createGenerator(Boolean prettyPrint)`



#### Parameters

-   **_prettyPrint_**: Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class) Determines whether the JSON generator creates JSON content in pretty-print format with the content indented. Set to `true` to create indented content.

#### Return Value

Type: [System.JSONGenerator](https://developer.salesforce.com/docs/platform/apex-ref/references/jsongenerator/apex-class-system-jsongenerator.md#jsongenerator-class)

### createParser(jsonString)

Returns a new JSON parser.

#### Signature

`public static System.JSONParser createParser(String jsonString)`



#### Parameters

-   **_jsonString_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class) The JSON content to parse.

#### Return Value

Type: [System.JSONParser](https://developer.salesforce.com/docs/platform/apex-ref/references/jsonparser/apex-class-system-jsonparser.md#jsonparser-class)

### deserialize(jsonString, apexType)

Deserializes the specified JSON string into an Apex object of the specified type.

#### Signature

`public static Object deserialize(String jsonString, System.Type apexType)`



#### Parameters

-   **_jsonString_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class) The JSON content to deserialize.
-   **_apexType_**: Type: [System.Type](https://developer.salesforce.com/docs/platform/apex-ref/references/type/apex-methods-system-type.md#type-class) The Apex type of the object that this method creates after deserializing the JSON content.

#### Return Value

Type: Object

#### Usage

If the JSON content contains attributes not present in the `System.Type` argument, such as a missing field or object, deserialization fails in some circumstances. When deserializing JSON content into a custom object or an sObject using Salesforce API version 34.0 or earlier, this method throws a runtime exception when passed extraneous attributes. When deserializing JSON content into an Apex class in any API version, or into an object in API version 35.0 or later, no exception is thrown. When no exception is thrown, this method ignores extraneous attributes and parses the rest of the JSON content.

#### Example

The following example deserializes a `Decimal` value.


```apex
Decimal n = (Decimal)JSON.deserialize(
               '100.1', Decimal.class);
Assert.areEqual(n, 100.1);
```

### deserializeStrict(jsonString, apexType)

Deserializes the specified JSON string into an Apex object of the specified type.

#### Signature

`public static Object deserializeStrict(String jsonString, System.Type apexType)`



#### Parameters

-   **_jsonString_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class) The JSON content to deserialize.
-   **_apexType_**: Type: [System.Type](https://developer.salesforce.com/docs/platform/apex-ref/references/type/apex-methods-system-type.md#type-class) The Apex type of the object that this method creates after deserializing the JSON content.

#### Return Value

Type: Object

#### Usage

All attributes in the JSON string must be present in the specified type. If the JSON content contains attributes not present in the `System.Type` argument, such as a missing field or object, deserialization fails in some circumstances. When deserializing JSON content with extraneous attributes into an Apex class, this method throws an exception in all API versions. However, no exception is thrown when you use this method to deserialize JSON content into a custom object or an sObject.

#### Example

The following example defines the `Car` class, a user-defined type.


```apex
public with sharing class Car {
    public String make;
    public String year;
}
```

The `parse` method in this class deserializes a JSON string into a `Car` object and verifies the deserialized values.


```apex
public with sharing class CarJsonParser {
    public void parse() {
        Car c = (Car)JSON.deserializeStrict(
            '{"make":"SFDC","year":"2020"}',
            Car.class);
        Assert.areEqual('SFDC', c.make);
        Assert.areEqual('2020', c.year);
    }
}
```

### deserializeUntyped(jsonString)

Deserializes the specified JSON string into collections of primitive data types.

#### Signature

`public static Object deserializeUntyped(String jsonString)`



#### Parameters

-   **_jsonString_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class) The JSON content to deserialize.

#### Return Value

Type: Object

#### Example

The following example deserializes a JSON representation of an appliance object into a map that contains primitive data types and further collections of primitive types. It then verifies the deserialized values.


```apex
String jsonInput = '{\n' +
    ' "description" :"An appliance",\n' +
    ' "accessories" : [ "powerCord", ' + 
      '{ "right":"door handle1", ' + 
        '"left":"door handle2" } ],\n' +
    ' "dimensions" : ' + 
      '{ "height" : 5.5 , ' + 
        '"width" : 3.0 , ' + 
        '"depth" : 2.2 },\n' +
    ' "type" : null,\n' +
    ' "inventory" : 2000,\n' +
    ' "price" : 1023.45,\n' +
    ' "isShipped" : true,\n' +
    ' "modelNumber" : "123"\n' +
    '}';
    
Map<String, Object> m = 
   (Map<String, Object>)
      JSON.deserializeUntyped(jsonInput);

Assert.areEqual(
   'An appliance', m.get('description'));
        
List<Object> a = 
   (List<Object>)m.get('accessories');
Assert.areEqual('powerCord', a[0]);        
Map<String, Object> a2 = 
   (Map<String, Object>)a[1];
Assert.areEqual(
   'door handle1', a2.get('right'));
Assert.areEqual(
   'door handle2', a2.get('left'));

Map<String, Object> dim = 
   (Map<String, Object>)m.get('dimensions');
Assert.areEqual(
   5.5, dim.get('height'));
Assert.areEqual(
   3.0, dim.get('width'));
Assert.areEqual(
   2.2, dim.get('depth'));
        
Assert.isNull(m.get('type'));
Assert.areEqual(
   2000, m.get('inventory'));
Assert.areEqual(
   1023.45, m.get('price'));
Assert.isTrue((Boolean)m.get('isShipped'));
Assert.areEqual(
   '123', m.get('modelNumber'));
```

### serialize(objectToSerialize)

Serializes Apex objects into JSON content.

#### Signature

`public static String serialize(Object objectToSerialize)`



#### Parameters

-   **_objectToSerialize_**: Type: Object The Apex object to serialize.

#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Example

The following example serializes a new `Datetime` value.


```apex
Datetime dt = Datetime.newInstance(
               Date.newInstance(
                  2011, 3, 22),
               Time.newInstance(
                  1, 15, 18, 0)); 
    String str = JSON.serialize(dt); 
    Assert.areEqual(
       '"2011-03-22T08:15:18.000Z"',
       str); 
```

### serialize(objectToSerialize, suppressApexObjectNulls)

Suppresses `null` values when serializing Apex objects into JSON content.

#### Signature

`public static String serialize(Object objectToSerialize, Boolean suppressApexObjectNulls)`



#### Parameters

-   **_objectToSerialize_**: Type: Object The Apex object to serialize.
-   **_suppressApexObjectNulls_**: Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class) If true, remove `null` values before serializing the JSON object.

    **note:** This parameter doesn’t apply to sObjects retrieved via SOQL.


#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Usage

This method allows you to specify whether to suppress `null` values when serializing Apex objects into JSON content.



### serializePretty(objectToSerialize)

Serializes Apex objects into JSON content and generates indented content using the pretty-print format.

#### Signature

`public static String serializePretty(Object objectToSerialize)`



#### Parameters

-   **_objectToSerialize_**: Type: Object The Apex object to serialize.

#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

### serializePretty(objectToSerialize, suppressApexObjectNulls)

Suppresses `null` values when serializing Apex objects into JSON content and generates indented content using the pretty-print format.

#### Signature

`public static String serializePretty(Object objectToSerialize, Boolean suppressApexObjectNulls)`



#### Parameters

-   **_objectToSerialize_**: Type: Object The Apex object to serialize.
-   **_suppressApexObjectNulls_**: Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class) If true, remove `null` values before serializing the JSON object.

    **note:** This parameter doesn’t apply to sObjects retrieved via SOQL.


#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

