---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 73f7a4a86ffc865fb91a14a7fcd60c9b8221d4be4218047a5a7730cabcd7b8bf
title: Class QName
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/TopLevel.QName.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.QName.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: da7921148641aa04d63f4f7569d36f35a93a0424e67f036487453102ef90e6f8
products:
  - B2C Commerce
---

# Class QName

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [TopLevel.QName](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.QName.md)

QName objects are used to represent qualified names of XML 
elements and attributes. Each QName object has a local name 
of type string and a namespace URI of type string or null. 
When the namespace URI is null, this qualified name matches 
any namespace.

If the QName of an XML element is specified without identifying a 
namespace (i.e., as an unqualified identifier), the uri property 
of the associated QName will be set to the in-scope default 
namespace. If the QName of an XML attribute is 
specified without identifying a namespace, the uri property of 
the associated QName will be the empty string representing no namespace.



## Property Summary

| Property | Description |
| --- | --- |
| [localName](#localname): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the local name of the QName object. |
| [uri](#uri): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the Uniform Resource Identifier (URI) of the QName object. |

## Constructor Summary

| Constructor | Description |
| --- | --- |
| [QName](#qname)() | Constructs a QName object where _localName_  is set to an empty String. |
| [QName](#qnameqname)([QName](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.QName.md)) | Constructs a QName object that is a copy of the specified  _qname_. |
| [QName](#qnamenamespace-qname)([Namespace](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Namespace.md), [QName](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.QName.md)) | Creates a QName object with a uri from a Namespace object and  a localName from a QName object. |

## Method Summary

| Method | Description |
| --- | --- |
| [getLocalName](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.QName.md#getlocalname)() | Returns the local name of the QName object. |
| [getUri](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.QName.md#geturi)() | Returns the Uniform Resource Identifier (URI) of the QName object. |
| [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.QName.md#tostring)() | Returns a string composed of the URI, and the local name for the QName   object, separated by "::". |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### localName
- localName: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the local name of the QName object.


---

### uri
- uri: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the Uniform Resource Identifier (URI) of the QName object.


---

## Constructor Details

### QName()
- QName()
  - : Constructs a QName object where _localName_
      is set to an empty String.



---

### QName(QName)
- QName(qname: [QName](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.QName.md))
  - : Constructs a QName object that is a copy of the specified
      _qname_. If the argument is not
      a QName object, the argument is converted to a string and assigned
      to the localName property of the new QName instance.


    **Parameters:**
    - qname - the QName from which this QName will   be constructed.


---

### QName(Namespace, QName)
- QName(uri: [Namespace](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Namespace.md), localName: [QName](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.QName.md))
  - : Creates a QName object with a uri from a Namespace object and
      a localName from a QName object. If either argument is not
      the expected data type, the argument is converted to a string
      and assigned to the corresponding property of the new QName object.


    **Parameters:**
    - uri - a Namespace object from which to copy the uri value.  An argument of any other type is converted to a string.
    - localName - a QName object from which to copy the  localName value. An argument of any other type is converted to a string.


---

## Method Details

### getLocalName()
- getLocalName(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the local name of the QName object.

    **Returns:**
    - the local name of the QName object.


---

### getUri()
- getUri(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the Uniform Resource Identifier (URI) of the QName object.

    **Returns:**
    - the Uniform Resource Identifier (URI) of the QName object.


---

### toString()
- toString(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns a string composed of the URI, and the local name for the QName 
      object, separated by "::". The format depends on the uri property of 
      the QName object:
      If uri == ""
            toString returns localName
      else if uri == null 
            toString returns \*::localName
      else
         toString returns uri::localNam


    **Returns:**
    - a string composed of the URI, and the local name for the QName 
      object, separated by "::".



---


