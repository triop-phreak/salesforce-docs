---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3a4dfd577483a2c99f0ebfbb9027dc896f22bf135ad9f5a9e97547e5915138c8
title: Integer Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-system/integer/apex-methods-system-integer.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-integer.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5d99751ff04be999ecbc1cd6d4938c60f274c320847d296ed7ead691279d03ba
products:
  - Salesforce Platform
---

# Integer Class

Contains methods for the Integer primitive data type.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

## Usage

For more information on integers, see [Integer Data Type](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-primitives.html).

## Integer Methods

The following are methods for `Integer`.

-   **[format()](#format)**  


    Returns the integer as a string using the locale of the context user.

-   **[valueOf(stringToInteger)](#valueofstringtointeger)**  


    Returns an Integer that contains the value of the specified String. As in Java, the String is interpreted as representing a signed decimal integer.

-   **[valueOf(fieldValue)](#valueoffieldvalue)**  


    Converts the specified object to an Integer. Use this method to convert a history tracking field value or an object that represents an Integer value.


### format()

Returns the integer as a string using the locale of the context user.

#### Signature

`public String format()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Example


```apex
integer myInt = 22;
Assert.areEqual('22', myInt.format());

```

### valueOf(stringToInteger)

Returns an Integer that contains the value of the specified String. As in Java, the String is interpreted as representing a signed decimal integer.

#### Signature

`public static Integer valueOf(String stringToInteger)`



#### Parameters

-   **_stringToInteger_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: [Integer](#integer-class)

#### Examples


```apex
Integer myInt = Integer.valueOf('123');
```

A `TypeException` is returned if you attempt to convert a string to an invalid integer.


```apex
String n = 'NotAnInteger';
try {
    Integer myInt = Integer.valueOf(n);
} catch (TypeException ex) {
    System.debug(LoggingLevel.Error, ex.getMessage());
}
```

### valueOf(fieldValue)

Converts the specified object to an Integer. Use this method to convert a history tracking field value or an object that represents an Integer value.

#### Signature

`public static Integer valueOf(Object fieldValue)`



#### Parameters

-   **_fieldValue_**:

    Type: Object


#### Return Value

Type: [Integer](#integer-class)

#### Usage

Use this method with the `OldValue` or `NewValue` fields of history sObjects, such as `AccountHistory`, when the field type corresponds to an Integer type, like a number field.

Example:

#### Example


```apex
List<AccountHistory> ahlist = 
  [SELECT Field,OldValue,NewValue
   FROM AccountHistory WITH USER_MODE];
for(AccountHistory ah : ahlist) {
  System.debug('Field: ' + ah.Field);
  if (ah.field == 'NumberOfEmployees') {
    Integer oldValue = 
      Integer.valueOf(ah.OldValue);
    Integer newValue = 
      Integer.valueOf(ah.NewValue);
  }
}

```

