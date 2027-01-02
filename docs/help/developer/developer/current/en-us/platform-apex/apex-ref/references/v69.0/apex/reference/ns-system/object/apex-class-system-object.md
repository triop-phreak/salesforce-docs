---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c1850b22317c9a48c1b336a23ca017b855a8d61e01fd3f620957496d6b1e2b15
title: Object Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-system/object/apex-class-system-object.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-system-object.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7110083389263af55dbb2b31a03f38ca132119b4a17881b2dc56e2531fc117b7
products:
  - Salesforce Platform
---

# Object Class

Contains methods that are implemented by all Apex types.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

## Usage

All Apex classes have the Object class as the base class, and therefore implement all the Object class methods.

-   **[Object Methods](#object-methods)**  


## Object Methods

The following are methods for `Object`.

-   **[equals(obj)](#equalsobj)**  


    Compares an object to the specified object and returns true if both are equal. Otherwise, returns false.

-   **[hashCode()](#hashcode)**  


    Returns a hash code for the object.

-   **[toString()](#tostring)**  


    Returns a string that represents the object. The string includes the class name of which the object is an instance, the at (@) character, and the unsigned hexadecimal representation of the object’s hash code value.


### `equals(obj)`

Compares an object to the specified object and returns true if both are equal. Otherwise, returns false.

#### Signature

`public Boolean equals(Object obj)`

#### Parameters

-   **_obj_**: Type: Object The object with which to compare.

#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

#### Usage

If x, y, and z are non-null instances of a class, the `equals` method must be:

-   Reflexive: `x.equals(x)`
-   Symmetric: `x.equals(y)` returns `true` if and only if `y.equals(x)` returns `true`
-   Transitive: If `x.equals(y)` returns `true` and `y.equals(z)` returns `true`, then `x.equals(z)` returns `true`
-   Consistent: Multiple invocations of `x.equals(y)` consistently return `true` or consistently return `false`, provided the objects used in comparison are not modified.
-   For any non-null reference value x, `x.equals(null)` returns `false`

Use the `equals` method in your class to simplify comparision of objects. You can use the `==` operator to compare objects, or the `equals` method. For example:


```apex
// obj1 and obj2 are instances of MyClass
if (obj1 == obj2) {
    // Do something
}

if (obj1.equals(obj2)) {
    // Do something
}
```

### `hashCode()`

Returns a hash code for the object.

#### Signature

`public Integer hashCode()`

#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

#### Usage

-   If the `hashCode` method is invoked on the same object more than once during execution of an Apex request, it must return the same value.

    -   The hash code value is same provided no information used in equals comparisons on the object is modified.
    -   The hash code value need not remain consistent from one Apex execution request to another execution of the same application.
-   If two objects are equal, based on the `equals` method, `hashCode` must return the same value.
-   If two objects are unequal, based on the result of the `equals` method, it is not required that `hashCode` return distinct values.

### `toString()`

Returns a string that represents the object. The string includes the class name of which the object is an instance, the at (@) character, and the unsigned hexadecimal representation of the object’s hash code value.

#### Signature

`public String toString()`

#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Versioned Behavior Changes

In API version 57.0 and later, the `toString()` method only includes member variables of Apex objects that are visible in the current namespace. Non-global properties are suppressed from output when you invoke `toString()` on managed Apex types. To keep the non-global state of the object visible in debug output, you can explicitly override the `toString()` method.

