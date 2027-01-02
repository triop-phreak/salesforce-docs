---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 67a9a6c317449f66387b155323247d8563999f76ad1bb684a5f024710cc21ad3
title: Double Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-system/double/apex-methods-system-double.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-double.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 17a0d2a6dd35592c964cd5474fe99c49bd9e28609aa2fdd596ae65393f232a80
products:
  - Salesforce Platform
---

# Double Class

Contains methods for the Double primitive data type.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

## Usage

For more information on Double, see [Double Data Type](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-primitives.html).

## Double Methods

The following are methods for `Double`.

-   **[format()](#format)**  


    Returns the String value for this Double using the locale of the context user

-   **[intValue()](#intvalue)**  


    Returns the Integer value of this Double by casting it to an Integer.

-   **[longValue()](#longvalue)**  


    Returns the Long value of this Double.

-   **[round()](#round)**  


    Returns the closest Long to this Double value.

-   **[valueOf(stringToDouble)](#valueofstringtodouble)**  


    Returns a Double that contains the value of the specified String. As in Java, the String is interpreted as representing a signed decimal.

-   **[valueOf(fieldValue)](#valueoffieldvalue)**  


    Converts the specified object to a Double value. Use this method to convert a history tracking field value or an object that represents a Double value.


### format()

Returns the String value for this Double using the locale of the context user

#### Signature

`public String format()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Example


```apex
Double myDouble = 1261992;
Assert.areEqual('1,261,992', myDouble.format());
```

### intValue()

Returns the Integer value of this Double by casting it to an Integer.

#### Signature

`public Integer intValue()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

#### Example


```apex
Double DD1 = double.valueOf('3.14159');
Integer value = DD1.intValue();
Assert.areEqual(3, value);
```

### longValue()

Returns the Long value of this Double.

#### Signature

`public Long longValue()`



#### Return Value

Type: [Long](https://developer.salesforce.com/docs/platform/apex-ref/references/long/apex-methods-system-long.md#long-class)

#### Example


```apex
Double myDouble = 421994;
Long value = myDouble.longValue();
Assert.areEqual(421994, value);
```

### round()

Returns the closest Long to this Double value.

#### Signature

`public Long round()`



#### Return Value

Type: [Long](https://developer.salesforce.com/docs/platform/apex-ref/references/long/apex-methods-system-long.md#long-class)

#### Example


```apex
Double D1 = 4.5;
Long L1 = D1.round();
Assert.areEqual(5, L1);

Double D2= 4.2;
Long L2= D2.round();
Assert.areEqual(4, L2);

Double D3= -4.7;
Long L3= D3.round();
Assert.areEqual(-5, L3);
```

### valueOf(stringToDouble)

Returns a Double that contains the value of the specified String. As in Java, the String is interpreted as representing a signed decimal.

#### Signature

`public static Double valueOf(String stringToDouble)`



#### Parameters

-   **_stringToDouble_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: [Double](#double-class)

#### Example


```apex
Double DD1 = double.valueOf('3.14159');
```

### valueOf(fieldValue)

Converts the specified object to a Double value. Use this method to convert a history tracking field value or an object that represents a Double value.

#### Signature

`public static Double valueOf(Object fieldValue)`



#### Parameters

-   **_fieldValue_**:

    Type: Object


#### Return Value

Type: [Double](#double-class)

#### Usage

Use this method with the `OldValue` or `NewValue` fields of history sObjects, such as `AccountHistory`, when the field type corresponds to a Double type, like a number field.

#### Example


```apex
List<AccountHistory> ahlist = 
  [SELECT Field,OldValue,NewValue
   FROM AccountHistory WITH USER_MODE];
for(AccountHistory ah : ahlist) {
  System.debug('Field: ' + ah.Field);
  if (ah.field == 'NumberOfEmployees') {
    Double oldValue = 
      Double.valueOf(ah.OldValue);
    Double newValue = 
      Double.valueOf(ah.NewValue);
  }
}

```

