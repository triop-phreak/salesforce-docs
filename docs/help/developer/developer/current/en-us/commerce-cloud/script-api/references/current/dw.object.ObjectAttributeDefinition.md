---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 796e1874d33a3e7731330b418cd975189446e4ec5fb884d01b7975f3b17637ce
title: Class ObjectAttributeDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.object.ObjectAttributeDefinition.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ObjectAttributeDefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 411917e114b2ff207dfa3606ff3b173aab27f908bcd5b275e20aca166610a2f7
products:
  - B2C Commerce
---

# Class ObjectAttributeDefinition

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.object.ObjectAttributeDefinition](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ObjectAttributeDefinition.md)

Represents the definition of an object's attribute.


## Constant Summary

| Constant | Description |
| --- | --- |
| [VALUE_TYPE_BOOLEAN](#value_type_boolean): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 8 | Boolean value type. |
| [VALUE_TYPE_DATE](#value_type_date): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 6 | Date value type. |
| [VALUE_TYPE_DATETIME](#value_type_datetime): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 11 | Date and Time value type. |
| [VALUE_TYPE_EMAIL](#value_type_email): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 12 | Email value type. |
| [VALUE_TYPE_ENUM_OF_INT](#value_type_enum_of_int): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 31 | Enum of int value type. |
| [VALUE_TYPE_ENUM_OF_STRING](#value_type_enum_of_string): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 33 | Enum of String value type. |
| [VALUE_TYPE_HTML](#value_type_html): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 5 | HTML value type. |
| [VALUE_TYPE_IMAGE](#value_type_image): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 7 | Image value type. |
| [VALUE_TYPE_INT](#value_type_int): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 1 | int value type. |
| [VALUE_TYPE_MONEY](#value_type_money): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 9 | Money value type. |
| [VALUE_TYPE_NUMBER](#value_type_number): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 2 | Number value type. |
| [VALUE_TYPE_PASSWORD](#value_type_password): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 13 | Password value type. |
| [VALUE_TYPE_QUANTITY](#value_type_quantity): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 10 | Quantity value type. |
| [VALUE_TYPE_SET_OF_INT](#value_type_set_of_int): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 21 | Set of int value type. |
| [VALUE_TYPE_SET_OF_NUMBER](#value_type_set_of_number): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 22 | Set of Number value type. |
| [VALUE_TYPE_SET_OF_STRING](#value_type_set_of_string): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 23 | Set of String value type. |
| [VALUE_TYPE_STRING](#value_type_string): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 3 | String value type. |
| [VALUE_TYPE_TEXT](#value_type_text): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 4 | Text value type. |

## Property Summary

| Property | Description |
| --- | --- |
| [ID](#id): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the ID of the attribute definition. |
| [attributeGroups](#attributegroups): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)` | Returns all attribute groups the attribute is assigned to. |
| [defaultValue](#defaultvalue): [ObjectAttributeValueDefinition](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ObjectAttributeValueDefinition.md) `(read-only)` | Return the default value for the attribute or null if none is defined. |
| [displayName](#displayname): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the display name for the attribute, which can be used in the  user interface. |
| [key](#key): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Identifies if the attribute represents the primary key of the object. |
| [mandatory](#mandatory): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Checks if this attribute is mandatory. |
| [multiValueType](#multivaluetype): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | <p>Returns `true` if the attribute can have multiple values. |
| [objectTypeDefinition](#objecttypedefinition): [ObjectTypeDefinition](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ObjectTypeDefinition.md) `(read-only)` | Returns the object type definition in which this attribute is defined. |
| ~~[setValueType](#setvaluetype): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)~~ `(read-only)` | Returns `true` if the attribute is of type 'Set of'. |
| [system](#system): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Indicates if the attribute is a pre-defined system attribute  or a custom attribute. |
| [unit](#unit): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the attribute's unit representation such as  inches for length or pounds for weight. |
| [valueTypeCode](#valuetypecode): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns a code for the data type stored in the attribute. |
| [values](#values): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)` | Returns the list of attribute values. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| [getAttributeGroups](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ObjectAttributeDefinition.md#getattributegroups)() | Returns all attribute groups the attribute is assigned to. |
| [getDefaultValue](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ObjectAttributeDefinition.md#getdefaultvalue)() | Return the default value for the attribute or null if none is defined. |
| [getDisplayName](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ObjectAttributeDefinition.md#getdisplayname)() | Returns the display name for the attribute, which can be used in the  user interface. |
| [getID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ObjectAttributeDefinition.md#getid)() | Returns the ID of the attribute definition. |
| [getObjectTypeDefinition](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ObjectAttributeDefinition.md#getobjecttypedefinition)() | Returns the object type definition in which this attribute is defined. |
| [getUnit](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ObjectAttributeDefinition.md#getunit)() | Returns the attribute's unit representation such as  inches for length or pounds for weight. |
| [getValueTypeCode](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ObjectAttributeDefinition.md#getvaluetypecode)() | Returns a code for the data type stored in the attribute. |
| [getValues](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ObjectAttributeDefinition.md#getvalues)() | Returns the list of attribute values. |
| [isKey](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ObjectAttributeDefinition.md#iskey)() | Identifies if the attribute represents the primary key of the object. |
| [isMandatory](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ObjectAttributeDefinition.md#ismandatory)() | Checks if this attribute is mandatory. |
| [isMultiValueType](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ObjectAttributeDefinition.md#ismultivaluetype)() | <p>Returns `true` if the attribute can have multiple values. |
| ~~[isSetValueType](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ObjectAttributeDefinition.md#issetvaluetype)()~~ | Returns `true` if the attribute is of type 'Set of'. |
| [isSystem](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ObjectAttributeDefinition.md#issystem)() | Indicates if the attribute is a pre-defined system attribute  or a custom attribute. |
| [requiresEncoding](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ObjectAttributeDefinition.md#requiresencoding)() | Returns a boolean flag indicating whether or not values of this attribute  definition should be encoded using the encoding="off" flag in ISML  templates. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constant Details

### VALUE_TYPE_BOOLEAN

- VALUE_TYPE_BOOLEAN: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 8
  - : Boolean value type.


---

### VALUE_TYPE_DATE

- VALUE_TYPE_DATE: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 6
  - : Date value type.


---

### VALUE_TYPE_DATETIME

- VALUE_TYPE_DATETIME: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 11
  - : Date and Time value type.


---

### VALUE_TYPE_EMAIL

- VALUE_TYPE_EMAIL: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 12
  - : Email value type.


---

### VALUE_TYPE_ENUM_OF_INT

- VALUE_TYPE_ENUM_OF_INT: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 31
  - : Enum of int value type.


---

### VALUE_TYPE_ENUM_OF_STRING

- VALUE_TYPE_ENUM_OF_STRING: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 33
  - : Enum of String value type.


---

### VALUE_TYPE_HTML

- VALUE_TYPE_HTML: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 5
  - : HTML value type.


---

### VALUE_TYPE_IMAGE

- VALUE_TYPE_IMAGE: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 7
  - : Image value type.


---

### VALUE_TYPE_INT

- VALUE_TYPE_INT: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 1
  - : int value type.


---

### VALUE_TYPE_MONEY

- VALUE_TYPE_MONEY: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 9
  - : Money value type.


---

### VALUE_TYPE_NUMBER

- VALUE_TYPE_NUMBER: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 2
  - : Number value type.


---

### VALUE_TYPE_PASSWORD

- VALUE_TYPE_PASSWORD: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 13
  - : Password value type.


---

### VALUE_TYPE_QUANTITY

- VALUE_TYPE_QUANTITY: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 10
  - : Quantity value type.


---

### VALUE_TYPE_SET_OF_INT

- VALUE_TYPE_SET_OF_INT: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 21
  - : Set of int value type.


---

### VALUE_TYPE_SET_OF_NUMBER

- VALUE_TYPE_SET_OF_NUMBER: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 22
  - : Set of Number value type.


---

### VALUE_TYPE_SET_OF_STRING

- VALUE_TYPE_SET_OF_STRING: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 23
  - : Set of String value type.


---

### VALUE_TYPE_STRING

- VALUE_TYPE_STRING: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 3
  - : String value type.


---

### VALUE_TYPE_TEXT

- VALUE_TYPE_TEXT: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 4
  - : Text value type.


---

## Property Details

### ID
- ID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the ID of the attribute definition.


---

### attributeGroups
- attributeGroups: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`
  - : Returns all attribute groups the attribute is assigned to.


---

### defaultValue
- defaultValue: [ObjectAttributeValueDefinition](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ObjectAttributeValueDefinition.md) `(read-only)`
  - : Return the default value for the attribute or null if none is defined.


---

### displayName
- displayName: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the display name for the attribute, which can be used in the
      user interface.



---

### key
- key: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Identifies if the attribute represents the primary key of the object.


---

### mandatory
- mandatory: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Checks if this attribute is mandatory.


---

### multiValueType
- multiValueType: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : 
      Returns `true` if the attribute can have multiple values.
      
      
      Attributes of the following types are multi-value capable:
      
      
      - [VALUE_TYPE_SET_OF_INT](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ObjectAttributeDefinition.md#value_type_set_of_int)
      - [VALUE_TYPE_SET_OF_NUMBER](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ObjectAttributeDefinition.md#value_type_set_of_number)
      - [VALUE_TYPE_SET_OF_STRING](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ObjectAttributeDefinition.md#value_type_set_of_string)
      
      
      Additionally, attributes of the following types can be multi-value
      enabled:
      
      
      - [VALUE_TYPE_ENUM_OF_INT](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ObjectAttributeDefinition.md#value_type_enum_of_int)
      - [VALUE_TYPE_ENUM_OF_STRING](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ObjectAttributeDefinition.md#value_type_enum_of_string)



---

### objectTypeDefinition
- objectTypeDefinition: [ObjectTypeDefinition](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ObjectTypeDefinition.md) `(read-only)`
  - : Returns the object type definition in which this attribute is defined.


---

### setValueType
- ~~setValueType: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)~~ `(read-only)`
  - : Returns `true` if the attribute is of type 'Set of'.

    **Deprecated:**
**warning:** Use [isMultiValueType()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ObjectAttributeDefinition.md#ismultivaluetype) instead.

---

### system
- system: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Indicates if the attribute is a pre-defined system attribute
      or a custom attribute.



---

### unit
- unit: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the attribute's unit representation such as
      inches for length or pounds for weight. The value returned by
      this method is based on the attribute itself.



---

### valueTypeCode
- valueTypeCode: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns a code for the data type stored in the attribute. See constants
      defined in this class.



---

### values
- values: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`
  - : Returns the list of attribute values. In the user interface only the
      values specified in this list should be offered as valid input values.
      
      The collection contains instances of ObjectAttributeValueDefinition.



---

## Method Details

### getAttributeGroups()
- getAttributeGroups(): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns all attribute groups the attribute is assigned to.

    **Returns:**
    - all attribute groups the attribute is assigned to.


---

### getDefaultValue()
- getDefaultValue(): [ObjectAttributeValueDefinition](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ObjectAttributeValueDefinition.md)
  - : Return the default value for the attribute or null if none is defined.

    **Returns:**
    - the default value for the attribute or null if none is defined.


---

### getDisplayName()
- getDisplayName(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the display name for the attribute, which can be used in the
      user interface.


    **Returns:**
    - the display name for the attribute, which can be used in the
      user interface.



---

### getID()
- getID(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the ID of the attribute definition.

    **Returns:**
    - the ID of the attribute definition.


---

### getObjectTypeDefinition()
- getObjectTypeDefinition(): [ObjectTypeDefinition](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ObjectTypeDefinition.md)
  - : Returns the object type definition in which this attribute is defined.

    **Returns:**
    - the object type definition in which this attribute is defined.


---

### getUnit()
- getUnit(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the attribute's unit representation such as
      inches for length or pounds for weight. The value returned by
      this method is based on the attribute itself.


    **Returns:**
    - the attribute's unit representation such as
      inches for length or pounds for weight.



---

### getValueTypeCode()
- getValueTypeCode(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns a code for the data type stored in the attribute. See constants
      defined in this class.


    **Returns:**
    - a code for the data type stored in the attribute. See constants
      defined in this class.



---

### getValues()
- getValues(): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns the list of attribute values. In the user interface only the
      values specified in this list should be offered as valid input values.
      
      The collection contains instances of ObjectAttributeValueDefinition.


    **Returns:**
    - a collection of ObjectAttributeValueDefinition instances representing
      the list of attribute values, or null if no values are specified.



---

### isKey()
- isKey(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Identifies if the attribute represents the primary key of the object.

    **Returns:**
    - true if the attribute represents the primary key, false otherwise.


---

### isMandatory()
- isMandatory(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Checks if this attribute is mandatory.

    **Returns:**
    - true, if this attribute is mandatory


---

### isMultiValueType()
- isMultiValueType(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : 
      Returns `true` if the attribute can have multiple values.
      
      
      Attributes of the following types are multi-value capable:
      
      
      - [VALUE_TYPE_SET_OF_INT](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ObjectAttributeDefinition.md#value_type_set_of_int)
      - [VALUE_TYPE_SET_OF_NUMBER](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ObjectAttributeDefinition.md#value_type_set_of_number)
      - [VALUE_TYPE_SET_OF_STRING](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ObjectAttributeDefinition.md#value_type_set_of_string)
      
      
      Additionally, attributes of the following types can be multi-value
      enabled:
      
      
      - [VALUE_TYPE_ENUM_OF_INT](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ObjectAttributeDefinition.md#value_type_enum_of_int)
      - [VALUE_TYPE_ENUM_OF_STRING](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ObjectAttributeDefinition.md#value_type_enum_of_string)


    **Returns:**
    - `true` if attributes can have multiple values,
      otherwise `false`



---

### isSetValueType()
- ~~isSetValueType(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)~~
  - : Returns `true` if the attribute is of type 'Set of'.

    **Deprecated:**
**warning:** Use [isMultiValueType()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ObjectAttributeDefinition.md#ismultivaluetype) instead.

---

### isSystem()
- isSystem(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Indicates if the attribute is a pre-defined system attribute
      or a custom attribute.


    **Returns:**
    - true if the the attribute is a pre-defined system attribute,
      false if it is a custom attribute.



---

### requiresEncoding()
- requiresEncoding(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns a boolean flag indicating whether or not values of this attribute
      definition should be encoded using the encoding="off" flag in ISML
      templates.


    **Returns:**
    - a boolean flag indicating whether or not values of this attribute
      definition should be encoded using the encoding="off" flag in ISML
      templates.



---


