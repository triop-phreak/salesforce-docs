---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 36f17f3ccba630a2af9f22aba07f5dc56d667004ade6e7720e893ced0ff5b17a
title: Class HttpParameter
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.web.HttpParameter.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.HttpParameter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 55cfba10d98ced15e83af46a2473dddd26754eaa4e6139c99919fdf00f889c43
products:
  - B2C Commerce
---

# Class HttpParameter

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.web.HttpParameter](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.HttpParameter.md)

Represents an HTTP parameter.


## Property Summary

| Property | Description |
| --- | --- |
| [booleanValue](#booleanvalue): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Returns the value of the current HttpParameter attribute as a boolean. |
| [dateValue](#datevalue): [Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md) `(read-only)` | Returns the value of the current HttpParameter attribute as a date. |
| [doubleValue](#doublevalue): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the value of the current HttpParameter attribute as a number. |
| [empty](#empty): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Identifies if there is a value for the http parameter attribute  and whether the value is empty. |
| [intValue](#intvalue): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the value of the current HttpParameter attribute as int. |
| [rawValue](#rawvalue): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the raw value for this HttpParameter instance. |
| [rawValues](#rawvalues): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)` | Returns a Collection of all raw values for this HTTP parameter. |
| [stringValue](#stringvalue): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the value of the current HttpParameter attribute. |
| [stringValues](#stringvalues): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)` | Returns a Collection of all defined values for this HTTP parameter. |
| [submitted](#submitted): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Identifies if the parameter was submitted. |
| [value](#value): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the value of the current HttpParameter attribute. |
| [values](#values): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)` | Returns a Collection of all defined values for this current HTTP parameter. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| [containsStringValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.HttpParameter.md#containsstringvaluestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Identifies if the given value is part of the actual values. |
| [getBooleanValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.HttpParameter.md#getbooleanvalue)() | Returns the value of the current HttpParameter attribute as a boolean. |
| [getBooleanValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.HttpParameter.md#getbooleanvalueboolean)([Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)) | Returns the value of the current HttpParameter attribute as a boolean. |
| [getDateValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.HttpParameter.md#getdatevalue)() | Returns the value of the current HttpParameter attribute as a date. |
| [getDateValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.HttpParameter.md#getdatevaluedate)([Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md)) | Returns the value of the current HttpParameter attribute as a date. |
| [getDoubleValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.HttpParameter.md#getdoublevalue)() | Returns the value of the current HttpParameter attribute as a number. |
| [getDoubleValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.HttpParameter.md#getdoublevaluenumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Returns the value of the current HttpParameter attribute as a number. |
| [getIntValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.HttpParameter.md#getintvalue)() | Returns the value of the current HttpParameter attribute as int. |
| [getIntValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.HttpParameter.md#getintvaluenumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Returns the value of the current HttpParameter attribute as an integer. |
| [getRawValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.HttpParameter.md#getrawvalue)() | Returns the raw value for this HttpParameter instance. |
| [getRawValues](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.HttpParameter.md#getrawvalues)() | Returns a Collection of all raw values for this HTTP parameter. |
| [getStringValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.HttpParameter.md#getstringvalue)() | Returns the value of the current HttpParameter attribute. |
| [getStringValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.HttpParameter.md#getstringvaluestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Returns the value of the current HttpParameter attribute. |
| [getStringValues](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.HttpParameter.md#getstringvalues)() | Returns a Collection of all defined values for this HTTP parameter. |
| [getValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.HttpParameter.md#getvalue)() | Returns the value of the current HttpParameter attribute. |
| [getValues](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.HttpParameter.md#getvalues)() | Returns a Collection of all defined values for this current HTTP parameter. |
| [isChecked](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.HttpParameter.md#ischeckedstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Identifies if the given String is an actual value of this http parameter. |
| [isEmpty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.HttpParameter.md#isempty)() | Identifies if there is a value for the http parameter attribute  and whether the value is empty. |
| [isSubmitted](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.HttpParameter.md#issubmitted)() | Identifies if the parameter was submitted. |
| [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.HttpParameter.md#tostring)() | Returns the value of the current HttpParameter attribute. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### booleanValue
- booleanValue: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Returns the value of the current HttpParameter attribute as a boolean. If
      there is more than one value defined, only the first one is returned. For an
      undefined attribute it returns null.



---

### dateValue
- dateValue: [Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md) `(read-only)`
  - : Returns the value of the current HttpParameter attribute as a date. If
      there is more than one value defined, only the first one is returned. For
      an undefined attribute and if attribute is not a date it return null.



---

### doubleValue
- doubleValue: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the value of the current HttpParameter attribute as a number. If
      there is more than one value defined, only the first one is returned. For
      an undefined attribute it returns 0.0.



---

### empty
- empty: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Identifies if there is a value for the http parameter attribute
      and whether the value is empty.
      A value is treated as empty if it's not blank.



---

### intValue
- intValue: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the value of the current HttpParameter attribute as int. If there
      is more than one value defined, only the first one is returned. For an
      undefined attribute it returns null.



---

### rawValue
- rawValue: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the raw value for this HttpParameter instance.
      The raw value is the not trimmed String value of this HTTP parameter.
      If there is more than one value defined, only the first one is returned. For an
      undefined attribute the method returns a null.


    **See Also:**
    - [getStringValue()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.HttpParameter.md#getstringvalue)


---

### rawValues
- rawValues: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`
  - : Returns a Collection of all raw values for this HTTP parameter.
      The raw value is the not trimmed String value of this HTTP parameter.


    **See Also:**
    - [getStringValues()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.HttpParameter.md#getstringvalues)


---

### stringValue
- stringValue: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the value of the current HttpParameter attribute. If there is
      more than one value defined, only the first one is returned. For an
      undefined attribute the method returns a null.



---

### stringValues
- stringValues: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`
  - : Returns a Collection of all defined values for this HTTP parameter.


---

### submitted
- submitted: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Identifies if the parameter was submitted. This is equivalent to the
      check, whether the parameter has a value.



---

### value
- value: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the value of the current HttpParameter attribute. If there is
      more than one value defined, only the first one is returned. For an
      undefined attribute the method returns null.



---

### values
- values: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`
  - : Returns a Collection of all defined values for this current HTTP parameter.

    **See Also:**
    - [getStringValues()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.HttpParameter.md#getstringvalues)


---

## Method Details

### containsStringValue(String)
- containsStringValue(value: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Identifies if the given value is part of the actual values.

    **Parameters:**
    - value - the value to check.

    **Returns:**
    - true if the value is among the actual values, false otherwise.


---

### getBooleanValue()
- getBooleanValue(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns the value of the current HttpParameter attribute as a boolean. If
      there is more than one value defined, only the first one is returned. For an
      undefined attribute it returns null.


    **Returns:**
    - the actual value as a boolean or null of no value is available.


---

### getBooleanValue(Boolean)
- getBooleanValue(defaultValue: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns the value of the current HttpParameter attribute as a boolean. If there
      is more than one value defined, only the first one is returned. For an
      undefined attribute it returns the given default value.


    **Parameters:**
    - defaultValue - the default value to use.

    **Returns:**
    - the value of the parameter or the default value if empty.


---

### getDateValue()
- getDateValue(): [Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md)
  - : Returns the value of the current HttpParameter attribute as a date. If
      there is more than one value defined, only the first one is returned. For
      an undefined attribute and if attribute is not a date it return null.


    **Returns:**
    - the actual value as date or null if empty.


---

### getDateValue(Date)
- getDateValue(defaultValue: [Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md)): [Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md)
  - : Returns the value of the current HttpParameter attribute as a date. If
      there is more than one value defined, only the first one is returned. For
      an undefined attribute it returns the given default value and if
      the attributes is not a date it returns null.


    **Parameters:**
    - defaultValue - the default value to use.

    **Returns:**
    - the data value of the attribute or the default value if empty


---

### getDoubleValue()
- getDoubleValue(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the value of the current HttpParameter attribute as a number. If
      there is more than one value defined, only the first one is returned. For
      an undefined attribute it returns 0.0.


    **Returns:**
    - the actual value as double or null if the parameter has no value.


---

### getDoubleValue(Number)
- getDoubleValue(defaultValue: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the value of the current HttpParameter attribute as a number. If
      there is more than one value defined, only the first one is returned. For
      an undefined attribute it returns the given default value.


    **Parameters:**
    - defaultValue - the default value to use.

    **Returns:**
    - the actual value as double or the default value if empty.


---

### getIntValue()
- getIntValue(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the value of the current HttpParameter attribute as int. If there
      is more than one value defined, only the first one is returned. For an
      undefined attribute it returns null.


    **Returns:**
    - the actual value as an integer or null of no value is available.


---

### getIntValue(Number)
- getIntValue(defaultValue: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the value of the current HttpParameter attribute as an integer. If there
      is more than one value defined, only the first one is returned. For an
      undefined attribute it returns the given default value.


    **Parameters:**
    - defaultValue - the default value to use.

    **Returns:**
    - the value of the parameter or the default value if empty.


---

### getRawValue()
- getRawValue(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the raw value for this HttpParameter instance.
      The raw value is the not trimmed String value of this HTTP parameter.
      If there is more than one value defined, only the first one is returned. For an
      undefined attribute the method returns a null.


    **Returns:**
    - the actual value or null.

    **See Also:**
    - [getStringValue()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.HttpParameter.md#getstringvalue)


---

### getRawValues()
- getRawValues(): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns a Collection of all raw values for this HTTP parameter.
      The raw value is the not trimmed String value of this HTTP parameter.


    **Returns:**
    - the raw values as a Collection of String, might be empty

    **See Also:**
    - [getStringValues()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.HttpParameter.md#getstringvalues)


---

### getStringValue()
- getStringValue(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the value of the current HttpParameter attribute. If there is
      more than one value defined, only the first one is returned. For an
      undefined attribute the method returns a null.


    **Returns:**
    - the actual value or null.


---

### getStringValue(String)
- getStringValue(defaultValue: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the value of the current HttpParameter attribute. If there is
      more than one value defined, only the first one is returned. For an
      undefined attribute the method returns the given default value.


    **Parameters:**
    - defaultValue - the default value to use.

    **Returns:**
    - the actual value or the default value.


---

### getStringValues()
- getStringValues(): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns a Collection of all defined values for this HTTP parameter.

    **Returns:**
    - the actual values as Collection.


---

### getValue()
- getValue(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the value of the current HttpParameter attribute. If there is
      more than one value defined, only the first one is returned. For an
      undefined attribute the method returns null.


    **Returns:**
    - the actual value or null.


---

### getValues()
- getValues(): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns a Collection of all defined values for this current HTTP parameter.

    **Returns:**
    - the actual values as Collection.

    **See Also:**
    - [getStringValues()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.HttpParameter.md#getstringvalues)


---

### isChecked(String)
- isChecked(value: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Identifies if the given String is an actual value of this http parameter.

    **Parameters:**
    - value - the value to check.

    **Returns:**
    - true if the value is among the actual values, false otherwise.


---

### isEmpty()
- isEmpty(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Identifies if there is a value for the http parameter attribute
      and whether the value is empty.
      A value is treated as empty if it's not blank.


    **Returns:**
    - true if a value is empty, false otherwise.


---

### isSubmitted()
- isSubmitted(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Identifies if the parameter was submitted. This is equivalent to the
      check, whether the parameter has a value.


    **Returns:**
    - true if a value is there, false otherwise.


---

### toString()
- toString(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the value of the current HttpParameter attribute. If there is
      more than one value defined, only the first one is returned. For an
      undefined attribute the method returns an empty string.


    **Returns:**
    - the actual value or an empty String.


---


