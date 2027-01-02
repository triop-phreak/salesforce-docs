---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7e72d141655fa521973a107c7530aa4322c055ca5ad5ac93d3f3605e0a78251d
title: Class PropertyComparator
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.util.PropertyComparator.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.PropertyComparator.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4bfe1b2512f02455f0d17ee4e81cdff0e868caf77d6513167a6e4826b8c9f878
products:
  - B2C Commerce
---

# Class PropertyComparator

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.util.PropertyComparator](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.PropertyComparator.md)

This comparator can be used for the List sort() methods and for the SortSet
and SortedMap classes. The comparator can be used to make a comparison based
on a property of the contained objects. The Comparison is done based on the
natural order of the values. It is guaranteed to work for Numbers, Strings,
Dates, Money and Quantity values.



## Constructor Summary

| Constructor | Description |
| --- | --- |
| [PropertyComparator](#propertycomparatorstring-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Constructs the comparator from the variable length argument list. |
| [PropertyComparator](#propertycomparatorstring-boolean)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)) | Constructs the comparator. |
| [PropertyComparator](#propertycomparatorstring-boolean-boolean)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md), [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)) | Constructs the comparator. |

## Method Summary

| Method | Description |
| --- | --- |
| [compare](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.PropertyComparator.md#compareobject-object)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Compares its two arguments for order. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constructor Details

### PropertyComparator(String, String...)
- PropertyComparator(property: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), otherProperties: [String...](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))
  - : Constructs the comparator from the variable length argument list. The
      parameters are property names that are to be used for the comparison.
      When comparing two objects, the comparator first compares them by the
      first property. If the two objects have equal values for the first
      property, the comparator then compares them by the second property,
      etc, until one object is determined to be less than the other or they are
      equal. Each parameter must be either a simple name like "totalSum" or can
      be a reference to a custom attribute like "custom.mytotal". Each
      parameter may also be prefixed with an optional '+' or '-' character to
      indicate that the objects should be sorted ascending or descending
      respectively by that property. If not specified for a given property then
      '+' (ascending sort) is assumed.
      
      For example: new PropertyComparator("+prop1", "-prop2", "prop3")
      constructs a Comparator which sorts by prop1 ascending, prop2 descending,
      and finally prop3 ascending.
      
      The comparator created with this constructor treats null values as
      greater than any other value.


    **Parameters:**
    - property - The property name to compare by first.
    - otherProperties - Additional property names to sort by if two             objects have the same values for the first property.


---

### PropertyComparator(String, Boolean)
- PropertyComparator(propertyName: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), sortOrder: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md))
  - : Constructs the comparator. The specified parameter is the name of the
      property that is used for the comparison. The parameter must be either a
      simple name like "totalSum" or can be a reference to a custom attribute
      like "custom.mytotal".
      
      The comparator created with this constructor is setup with ascending or
      descending sort order depending on value of sortOrder and null values
      being greater than any other value.


    **Parameters:**
    - propertyName - the name of the property that is used for the             comparison.
    - sortOrder - the sort order to use where true means ascending and             false means descending.


---

### PropertyComparator(String, Boolean, Boolean)
- PropertyComparator(propertyName: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), sortOrder: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md), nullGreater: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md))
  - : Constructs the comparator. The specified parameter is the name of the
      property that is used for the comparison. The parameter must be either a
      simple name like "totalSum" or can be a reference to a custom attribute
      like "custom.mytotal".


    **Parameters:**
    - propertyName - the name of the property that is used for the             comparison.
    - sortOrder - the sort order to use where true means ascending and             false means descending.
    - nullGreater - true means null is greater than any other value


---

## Method Details

### compare(Object, Object)
- compare(arg1: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), arg2: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Compares its two arguments for order. Returns a negative integer, zero,
      or a positive integer as the first argument is less than, equal to, or
      greater than the second. By default a null value is treated always
      greater than any other value. In the constructor of a PropertyComparator
      this default behavior can be changed.


    **Parameters:**
    - arg1 - the first object to compare.
    - arg2 - the second object to compare.

    **Returns:**
    - a negative integer, zero, or a positive integer as the first
              argument is less than, equal to, or greater than the second.



---


