---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3faa0779a3cac305841d35499cc61da86cb49072d73ccbb4c16cb8ed7e8ea17c
title: Class Namespace
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/TopLevel.Namespace.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Namespace.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6b1a44af755ccd1844377144a022a882220f9c2645cdddc838914d2eea70b404
products:
  - B2C Commerce
---

# Class Namespace

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [TopLevel.Namespace](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Namespace.md)

Namespace objects represent XML namespaces and provide an
association between a namespace prefix and a Unique Resource
Identifier (URI). The prefix is either the undefined value
or a string value that may be used to reference the namespace
within the lexical representation of an XML value. When an
XML object containing a namespace with an undefined prefix is
encoded as XML by the method toXMLString(), the implementation
will automatically generate a prefix.
The URI is a string value used to uniquely identify the namespace.



## Property Summary

| Property | Description |
| --- | --- |
| [prefix](#prefix): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the prefix of the Namespace object. |
| [uri](#uri): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the Uniform Resource Identifier (URI) of the Namespace object. |

## Constructor Summary

| Constructor | Description |
| --- | --- |
| [Namespace](#namespace)() | Constructs a simple namespace where the  _uri_ and _prefix_ properties are set to an empty string. |
| [Namespace](#namespaceobject)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Constructs a Namespace object and assigns values to the  _uri_ and _prefix_ properties based on the type  of _uriValue_. |
| [Namespace](#namespaceobject-object)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Constructs a Namespace object and assigns values to the  _uri_ and _prefix_ properties. |

## Method Summary

| Method | Description |
| --- | --- |
| [getPrefix](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Namespace.md#getprefix)() | Returns the prefix of the Namespace object. |
| [getUri](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Namespace.md#geturi)() | Returns the Uniform Resource Identifier (URI) of the Namespace object. |
| [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Namespace.md#tostring)() | Returns a string representation of this Namespace object. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### prefix
- prefix: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the prefix of the Namespace object.


---

### uri
- uri: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the Uniform Resource Identifier (URI) of the Namespace object.


---

## Constructor Details

### Namespace()
- Namespace()
  - : Constructs a simple namespace where the
      _uri_ and _prefix_ properties are set to an empty string.
      A namespace with URI set to the empty string represents no namespace.
      No namespace is used in XML objects to explicitly specify
      that a name is not inside a namespace and may never be
      associated with a prefix other than the empty string.



---

### Namespace(Object)
- Namespace(uriValue: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md))
  - : Constructs a Namespace object and assigns values to the
      _uri_ and _prefix_ properties based on the type
      of _uriValue_. If _uriValue_ is a
      Namespace object, a copy of the Namespace is constructed.
      If _uriValue_ is a QName object, the _uri_ property is
      set to the QName object's _uri_ property.
      Otherwise, _uriValue_ is converted into a string and
      assigned to the _uri_ property.


    **Parameters:**
    - uriValue - the value to use when constructing the Namespace.


---

### Namespace(Object, Object)
- Namespace(prefixValue: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), uriValue: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md))
  - : Constructs a Namespace object and assigns values to the
      _uri_ and _prefix_ properties.
      
      The value of the _prefixValue_ parameter is assigned to the
      _prefix_ property in the following manner:
      
      1. If undefined is passed, prefix is set to undefined.
      2. If the argument is a valid XML name, it is converted   to a string and assigned to the prefix property.
      3. If the argument is not a valid XML name, the prefix   property is set to undefined.
      
      The value of the _uriValue_ parameter is assigned
      to the _uri_ property in the following manner:
      
      1. If a QName object is passed for the uriValue parameter,   the uri property is set to the value of the QName object's uri property.
      2. If a QName object is not passed for the uriValue parameter,   the uriValue parameter is converted to a string and assigned to the uri property. 


    **Parameters:**
    - prefixValue - the prefix value to use when constructing the Namespace.
    - uriValue - the value to use when constructing the Namespace.


---

## Method Details

### getPrefix()
- getPrefix(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the prefix of the Namespace object.

    **Returns:**
    - the prefix of the Namespace object.


---

### getUri()
- getUri(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the Uniform Resource Identifier (URI) of the Namespace object.

    **Returns:**
    - the Uniform Resource Identifier (URI) of the Namespace object.


---

### toString()
- toString(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns a string representation of this Namespace object.

    **Returns:**
    - a string representation of this Namespace object.


---


