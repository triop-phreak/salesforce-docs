---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2683bde0fb0509199d320d653aad852d5b735bad7447713067899fbec23862b5
title: UUID Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-system/uuid/apex-class-system-uuid.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-system-uuid.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5d73f42ca2c1fcf821441e9d27b07352c2e2d645986be3676fa0bbe070df3de2
products:
  - Salesforce Platform
---

# UUID Class

Contains methods to randomly generate a version 4 universally unique identifier (UUID), compare UUIDs, and convert UUID instance to a string.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

## Usage

The UUID is generated using a cryptographically strong pseudo-random number generator and is represented as 32 hexadecimal values.

-   **[UUID Methods](#uuid-methods)**  


## UUID Methods

The following are methods for `UUID`.

-   **[equals(obj)](#equalsobj)**  


    Compares a UUID instance with the specified object and returns true if both are equal. Otherwise, returns false.

-   **[fromString(str)](#fromstringstr)**  


    Converts a 32 character hexadecimal string representation of a UUID to a UUID instance.

-   **[hashCode()](#hashcode)**  


    Returns the hashcode corresponding to the UUID instance.

-   **[randomUUID()](#randomuuid)**  


    A static method that randomly generates a version 4 UUID.

-   **[toString()](#tostring)**  


    Returns the string representation of the UUID instance.


### `equals(obj)`

Compares a UUID instance with the specified object and returns true if both are equal. Otherwise, returns false.

#### Signature

`public Boolean equals(Object obj)`



#### Parameters

-   **_obj_**: Type: Object The UUID object to be compared.

#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

#### Example


```apex

// UUIDs are equal when all the characters in the UUID are the same
String uuidStr = '707b2538-98bb-41e7-95e3-1d77bf42b102';
UUID fromStr = UUID.fromString(uuidStr);
UUID fromStr2 = UUID.fromString(uuidStr);
Assert.isTrue(fromStr.equals(fromStr2));

// A UUID is never equal to a String or any non-UUID object
Assert.isFalse(fromStr.equals(uuidStr)); 

```

### `fromString(str)`

Converts a 32 character hexadecimal string representation of a UUID to a UUID instance.

#### Signature

`public static System.UUID fromString(String str)`



#### Parameters

-   **_str_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: System.UUID

#### Example


```apex
String uuidStr = '707b2538-98bb-41e7-95e3-1d77bf42b102';
UUID fromStr = UUID.fromString(uuidStr);

UUID.fromString(null); // Throws NullPointerException

UUID.fromString('not a uuid'); // Throws IllegalArgumentException

```

### `hashCode()`

Returns the hashcode corresponding to the UUID instance.

#### Signature

`public Integer hashCode()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

### `randomUUID()`

A static method that randomly generates a version 4 UUID.

#### Signature

`public static System.UUID randomUUID()`



#### Return Value

Type: System.UUID

A 32 hexadecimal value of the UUID generated.

#### Example


```apex
UUID randomUUID = UUID.randomUUID();
System.debug(randomUUID); // Prints the UUID string that was randomly generated

```

### `toString()`

Returns the string representation of the UUID instance.

#### Signature

`public String toString()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

