---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: df9198509ccb87b5ebd22a83d1cb0a666d419266585e5ac24da53bf2c2d772fc
title: Action.AdditionalAttribute Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-invocable/action-additionalattribute/apex-class-invocable-action-additionalattribute.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-invocable-action-additionalattribute.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4286c983f84eb8aed52b1510576244e29df88c76ab374b7f29123fceca4d8bab
products:
  - Salesforce Platform
---

# Action.AdditionalAttribute Class

Contains methods to get metadata about attributes associated with invocable action parameters.

## Namespace

[Invocable](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-invocable.md)

## Usage

Additional attributes extend invocable action parameters with custom metadata beyond the standard parameter properties. Use the `AdditionalAttribute` class to access this extensibility metadata when working with invocable actions.

For type-safe access to collection values, use the typed getter methods such as `getValueAsStringList()`, `getValueAsIntegerList()`, `getValueAsDoubleList()`, or `getValueAsBooleanList()`. These methods return `null` when the requested data type doesn't match the attribute's actual data type. Check `getDataType()` and `getIsCollection()` before calling typed getters to ensure you use the appropriate method.

## Example


```apex
Invocable.Action action = Invocable.Action.createStandardAction('otherActionName');
List<Invocable.Action.DescribeResult> results = action.getDescribe();

for (Invocable.Action.DescribeResult result : results) {
    for (Invocable.Action.InputParameter input : result.getInputs()) {
        List<Invocable.Action.AdditionalAttribute> attrs = input.getAdditionalAttributes();
        if (attrs != null) {
            for (Invocable.Action.AdditionalAttribute attr : attrs) {
                System.debug('Attribute: ' + attr.getName());
                System.debug('Data Type: ' + attr.getDataType());

                // Handle collection vs single value
                if (attr.getIsCollection()) {
                    if (attr.getDataType() == 'STRING') {
                        List<String> stringValues = attr.getValueAsStringList();
                        System.debug('String Values: ' + stringValues);
                    }
                } else {
                    System.debug('Value: ' + attr.getValue());
                }
            }
        }
    }
}

```

-   **[Action.AdditionalAttribute Methods](#actionadditionalattribute-methods)**  


## Action.AdditionalAttribute Methods

The following are methods for `Action.AdditionalAttribute`.

-   **[getApexClass()](#getapexclass)**  


    Gets the Apex class name of an additional attribute for an invocable action parameter.

-   **[getDataType()](#getdatatype)**  


    Gets the data type of an additional attribute for an invocable action parameter.

-   **[getIsCollection()](#getiscollection)**  


    Indicates whether an additional attribute for an invocable action parameter contains a collection of values.

-   **[getName()](#getname)**  


    Gets the name of an additional attribute for an invocable action parameter.

-   **[getValue()](#getvalue)**  


    Gets the value for an additional attribute for an invocable action parameter.

-   **[getValueAsBooleanList()](#getvalueasbooleanlist)**  


    Returns a value as a list of Booleans when `isCollection` is `true` and `dataType` is BOOLEAN.

-   **[getValueAsDateList()](#getvalueasdatelist)**  


    Returns a value as a list of dates when `isCollection` is `true` and `dataType` is DATE.

-   **[getValueAsDoubleList()](#getvalueasdoublelist)**  


    Returns a value as a list of doubles when `isCollection` is `true` and `dataType` is DOUBLE.

-   **[getValueAsIntegerList()](#getvalueasintegerlist)**  


    Returns a value as a list of integers when `isCollection` is `true` and `dataType` is INTEGER.

-   **[getValueAsList()](#getvalueaslist)**  


    Returns a value as a list when `isCollection` is `true`. The list elements have the type specified by the `dataType` property.

-   **[getValueAsLongList()](#getvalueaslonglist)**  


    Returns a value as a list of longs when `isCollection` is `true` and `dataType` is LONG.

-   **[getValueAsStringList()](#getvalueasstringlist)**  


    Returns a value as a list of strings when `isCollection` is `true` and `dataType` is STRING.


### `getApexClass()`

Gets the Apex class name of an additional attribute for an invocable action parameter.

#### Signature

`public String getApexClass()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

Apex class name of the additional attribute for the invocable action parameter.

### `getDataType()`

Gets the data type of an additional attribute for an invocable action parameter.

#### Signature

`public String getDataType()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

Data type of the additional attribute for the invocable action parameter. For example: STRING, INTEGER, BOOLEAN, DOUBLE, LONG, DATE.

### `getIsCollection()`

Indicates whether an additional attribute for an invocable action parameter contains a collection of values.

#### Signature

`public Boolean getIsCollection()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

This method returns `true` if the additional attribute for the invocable action parameter is a collection.

### `getName()`

Gets the name of an additional attribute for an invocable action parameter.

#### Signature

`public String getName()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

Name of the additional attribute for the invocable action parameter.

### `getValue()`

Gets the value for an additional attribute for an invocable action parameter.

#### Signature

`public Object getValue()`



#### Return Value

Type: Object

Value of the additional attribute for the invocable action parameter. Cast to the appropriate type based on the `dataType` and `isCollection`.

### `getValueAsBooleanList()`

Returns a value as a list of Booleans when `isCollection` is `true` and `dataType` is BOOLEAN.

#### Signature

`public List<Boolean> getValueAsBooleanList()`



#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)>

List of Boolean values, or null if not a Boolean collection.

### `getValueAsDateList()`

Returns a value as a list of dates when `isCollection` is `true` and `dataType` is DATE.

#### Signature

`public List<Date> getValueAsDateList()`



#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Date](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/date/apex-methods-system-date.md#date-class)>

List of date values, or null if not a date collection.

### `getValueAsDoubleList()`

Returns a value as a list of doubles when `isCollection` is `true` and `dataType` is DOUBLE.

#### Signature

`public List<Double> getValueAsDoubleList()`



#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class)>

List of double values, or null if not a double collection.

### `getValueAsIntegerList()`

Returns a value as a list of integers when `isCollection` is `true` and `dataType` is INTEGER.

#### Signature

`public List<Integer> getValueAsIntegerList()`



#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)>

List of integer values, or null if not an integer collection.

### `getValueAsList()`

Returns a value as a list when `isCollection` is `true`. The list elements have the type specified by the `dataType` property.

#### Signature

`public List<ANY> getValueAsList()`



#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<Object>

List of values type according to `dataType`, or null if not a collection.

### `getValueAsLongList()`

Returns a value as a list of longs when `isCollection` is `true` and `dataType` is LONG.

#### Signature

`public List<Long> getValueAsLongList()`



#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Long](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/long/apex-methods-system-long.md#long-class)>

List of long values, or null if not a long collection.

### `getValueAsStringList()`

Returns a value as a list of strings when `isCollection` is `true` and `dataType` is STRING.

#### Signature

`public List<String> getValueAsStringList()`



#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)>

List of string values, or null if not a string collection.

