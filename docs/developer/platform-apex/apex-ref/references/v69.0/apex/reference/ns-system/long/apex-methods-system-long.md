---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 853314480a9c7e55f2fe5f2926170375f1e070fcf6598ae4c66f6068ce787eab
title: Long Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-system/long/apex-methods-system-long.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-long.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 649f64ac3794e9561860a9a1d884eb79d0c375dc4054153729076dff111325ec
products:
  - Salesforce Platform
---

# Long Class

Contains methods for the Long primitive data type.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

## Usage

For more information on Long, see [Long Data Type](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-primitives.html).

## Long Methods

The following are methods for `Long`.

-   **[format()](#format)**  


    Returns the String format for this Long using the locale of the context user.

-   **[intValue()](#intvalue)**  


    Returns the Integer value for this Long.

-   **[valueOf(stringToLong)](#valueofstringtolong)**  


    Returns a Long that contains the value of the specified String. As in Java, the string is interpreted as representing a signed decimal Long.


### format()

Returns the String format for this Long using the locale of the context user.

#### Signature

`public String format()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Example


```apex
Long myLong = 4271990;
Assert.areEqual('4,271,990', myLong.format());
```

### intValue()

Returns the Integer value for this Long.

#### Signature

`public Integer intValue()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

#### Example


```apex
Long myLong = 7191991;
Integer value = myLong.intValue();
Assert.areEqual(7191991, myLong.intValue());

```

### valueOf(stringToLong)

Returns a Long that contains the value of the specified String. As in Java, the string is interpreted as representing a signed decimal Long.

#### Signature

`public static Long valueOf(String stringToLong)`



#### Parameters

-   **_stringToLong_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: [Long](#long-class)

#### Example


```apex
Long L1 = long.valueOf('123456789');
```

