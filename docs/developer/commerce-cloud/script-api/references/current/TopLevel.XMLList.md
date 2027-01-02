---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 73275225745514a882563a373d57c902b46e304771a488aa5252d6b566a3ecf6
title: Class XMLList
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/TopLevel.XMLList.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.XMLList.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d6c4fbf8790329808c0750b87b2b0c36957f25540c3c90039acd646a46159f67
products:
  - B2C Commerce
---

# Class XMLList

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [TopLevel.XMLList](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.XMLList.md)

An XMLList object is an ordered collection of properties.
A XMLList object represents a XML document, an XML fragment,
or an arbitrary collection of XML objects.
An individual XML object is the same thing as an XMLList
containing only that XML object. All operations available
for the XML object are also available for an XMLList object
that contains exactly one XML object.



## Constructor Summary

| Constructor | Description |
| --- | --- |
| [XMLList](#xmllistobject)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Creates a new XMLList object using the  specified _value_. |

## Method Summary

| Method | Description |
| --- | --- |
| [attribute](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.XMLList.md#attributestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Returns the attribute associated with this XMLList object that  is identified by the specified name. |
| [attributes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.XMLList.md#attributes)() | Returns an XMList of the attributes in this XMLList Object. |
| [child](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.XMLList.md#childobject)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Returns the children of the XMLList object based on the specified  property name. |
| [children](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.XMLList.md#children)() | Returns an XMLList containing the children of this XMLList object, maintaing  the sequence in which they appear. |
| [comments](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.XMLList.md#comments)() | Returns the properties of the XMLList object that contain comments. |
| [contains](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.XMLList.md#containsxml)([XML](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.XML.md)) | Returns true if this XMLList object contains the specified  XML object, false otherwise. |
| [copy](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.XMLList.md#copy)() | Returns a deep copy of the this XMLList object. |
| [descendants](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.XMLList.md#descendants)() | Calls the _descendants()_ method of each XML object in this XMLList  object and returns an XMLList containing the  results concatenated in order. |
| [descendants](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.XMLList.md#descendantsstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Calls the _descendants(name)_ method of each XML object in this XMLList  object and returns an XMLList containing the  results concatenated in order. |
| [elements](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.XMLList.md#elements)() | Calls the _elements()_ method in each XML object in this XMLList  object and returns an XMLList containing the results concatenated in order. |
| [elements](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.XMLList.md#elementsobject)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Calls the _elements(name)_ method in each of the XML objects in  this XMLList object and returns an XMLList containing the results  concatenated in order. |
| [hasComplexContent](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.XMLList.md#hascomplexcontent)() | Returns a Boolean value indicating whether  this XMLList object contains complex content. |
| [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.XMLList.md#hasownpropertystring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Returns a Boolean value indicating whether this object has the  property specified by _prop_. |
| [hasSimpleContent](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.XMLList.md#hassimplecontent)() | Returns a Boolean value indicating whether this XML object contains  simple content. |
| [length](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.XMLList.md#length)() | Returns the number of children in this XMLList  object. |
| [normalize](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.XMLList.md#normalize)() | Puts all text nodes in this XMLList, all the XML objects it  contains and the descendents of all the XML objects it  contains into a normal form by merging adjacent text nodes  and eliminating empty text nodes. |
| [parent](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.XMLList.md#parent)() | Returns the parent of the XMLList object  or null if the XMLList object does not have  a parent. |
| [processingInstructions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.XMLList.md#processinginstructions)() | Calls the _processingInstructions()_ method of each XML object  in this XMLList object and returns an XMList containing the results  in order. |
| [processingInstructions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.XMLList.md#processinginstructionsstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Calls the _processingInstructions(name)_ method of each XML object  in this XMLList object and returns an XMList containing the results  in order. |
| [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.XMLList.md#propertyisenumerablestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Returns a Boolean indicating whether the specified  _property_ will be included in the set of properties iterated  over when this XML object is used in a _for..in_ statement. |
| [text](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.XMLList.md#text)() | Calls the _text()_ method of each XML object contained  in this XMLList object and returns an XMLList containing  the results concatenated in order. |
| [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.XMLList.md#tostring)() | Returns the String representation of this XMLList object. |
| [toXMLString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.XMLList.md#toxmlstring)() | Returns an XML-encoded String representation of the XMLList object  by calling the _toXMLString_ method on each property contained  within this XMLList object. |
| [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.XMLList.md#valueof)() | Returns this XMLList object. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constructor Details

### XMLList(Object)
- XMLList(value: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md))
  - : Creates a new XMLList object using the
      specified _value_.


    **Parameters:**
    - value - the value to use.


---

## Method Details

### attribute(String)
- attribute(attributeName: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [XMLList](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.XMLList.md)
  - : Returns the attribute associated with this XMLList object that
      is identified by the specified name.


    **Parameters:**
    - attributeName - the name of the attribute.

    **Returns:**
    - the value of the attribute as either an XMLList or an empty XMLList


---

### attributes()
- attributes(): [XMLList](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.XMLList.md)
  - : Returns an XMList of the attributes in this XMLList Object.

    **Returns:**
    - an XMList of the attributes in this XMLList Object.


---

### child(Object)
- child(propertyName: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [XMLList](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.XMLList.md)
  - : Returns the children of the XMLList object based on the specified
      property name.


    **Parameters:**
    - propertyName - the property name representing the  children of this XMLList object.

    **Returns:**
    - an XMLList of children that match the property name
      parameter.



---

### children()
- children(): [XMLList](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.XMLList.md)
  - : Returns an XMLList containing the children of this XMLList object, maintaing
      the sequence in which they appear.


    **Returns:**
    - an XMLList containing the children of this XMLList object.


---

### comments()
- comments(): [XMLList](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.XMLList.md)
  - : Returns the properties of the XMLList object that contain comments.

    **Returns:**
    - properties of the XMLList object that contain comments.


---

### contains(XML)
- contains(value: [XML](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.XML.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns true if this XMLList object contains the specified
      XML object, false otherwise.


    **Parameters:**
    - value - the object to locate in this XMLList object.

    **Returns:**
    - true if this XMLList object contains the specified
      XML object, false otherwise.



---

### copy()
- copy(): [XMLList](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.XMLList.md)
  - : Returns a deep copy of the this XMLList object.

    **Returns:**
    - the deep copy of the object.


---

### descendants()
- descendants(): [XMLList](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.XMLList.md)
  - : Calls the _descendants()_ method of each XML object in this XMLList
      object and returns an XMLList containing the
      results concatenated in order.


    **Returns:**
    - a list of all descendents of the XML objects in this XMLList object.


---

### descendants(String)
- descendants(name: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [XMLList](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.XMLList.md)
  - : Calls the _descendants(name)_ method of each XML object in this XMLList
      object and returns an XMLList containing the
      results concatenated in order.


    **Parameters:**
    - name - the name of the element to match. To return all descendents,  use \* as the _name_ parameter.

    **Returns:**
    - a list of all descendents of the XML objects in this XMLList
      constrained by the _name_ parameter.



---

### elements()
- elements(): [XMLList](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.XMLList.md)
  - : Calls the _elements()_ method in each XML object in this XMLList
      object and returns an XMLList containing the results concatenated in order.



---

### elements(Object)
- elements(name: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [XMLList](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.XMLList.md)
  - : Calls the _elements(name)_ method in each of the XML objects in
      this XMLList object and returns an XMLList containing the results
      concatenated in order. _name_ can be a
      QName, String, or any other data type that will be converted
      to a string prior to performing the search for elements of that
      name.
      
      To list all objects use \* for the value of _name_.


    **Parameters:**
    - name - the name of the elements to return.

    **Returns:**
    - a list of all elements of the XML objects in this XMLList
      constrained by the _name_ parameter.



---

### hasComplexContent()
- hasComplexContent(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns a Boolean value indicating whether
      this XMLList object contains complex content. An XMLList object is considered
      to contain complex content if it is not empty, contains a single XML item
      with complex content or contains elements.


    **Returns:**
    - a Boolean value indicating whether this XMLList object contains complex content.


---

### hasOwnProperty(String)
- hasOwnProperty(prop: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns a Boolean value indicating whether this object has the
      property specified by _prop_.


    **Parameters:**
    - prop - the property to locate.

    **Returns:**
    - true if the property exists, false otherwise.


---

### hasSimpleContent()
- hasSimpleContent(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns a Boolean value indicating whether this XML object contains
      simple content. An XMLList object is considered to contain simple
      content if it is empty, contains a single XML item with simple
      content or contains no elements.


    **Returns:**
    - a Boolean value indicating whether this XML object contains
      simple content.



---

### length()
- length(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the number of children in this XMLList
      object.


    **Returns:**
    - the number of children in this XMLList
      object.



---

### normalize()
- normalize(): [XMLList](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.XMLList.md)
  - : Puts all text nodes in this XMLList, all the XML objects it
      contains and the descendents of all the XML objects it
      contains into a normal form by merging adjacent text nodes
      and eliminating empty text nodes.


    **Returns:**
    - the XMLList object containing normailzed objects.


---

### parent()
- parent(): [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - : Returns the parent of the XMLList object
      or null if the XMLList object does not have
      a parent.


    **Returns:**
    - the parent of the XMLList object
      or null if the XMLList object does not have
      a parent.



---

### processingInstructions()
- processingInstructions(): [XMLList](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.XMLList.md)
  - : Calls the _processingInstructions()_ method of each XML object
      in this XMLList object and returns an XMList containing the results
      in order.


    **Returns:**
    - an XMLList contaiing the result of calling the
      _processingInstructions()_ method of each XML object
      in this XMLList object.



---

### processingInstructions(String)
- processingInstructions(name: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [XMLList](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.XMLList.md)
  - : Calls the _processingInstructions(name)_ method of each XML object
      in this XMLList object and returns an XMList containing the results
      in order.


    **Parameters:**
    - name - the name representing the processing-instructions  you want to retreive.

    **Returns:**
    - an XMLList containing the result of calling the
      _processingInstructions(name)_ method of each XML object
      in this XMLList object.



---

### propertyIsEnumerable(String)
- propertyIsEnumerable(property: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns a Boolean indicating whether the specified
      _property_ will be included in the set of properties iterated
      over when this XML object is used in a _for..in_ statement.


    **Parameters:**
    - property - the property to test.

    **Returns:**
    - true when the property can be iterated in a _for..in_
      statement, false otherwise.



---

### text()
- text(): [XMLList](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.XMLList.md)
  - : Calls the _text()_ method of each XML object contained
      in this XMLList object and returns an XMLList containing
      the results concatenated in order.


    **Returns:**
    - the concatenated results of calling the _text()_
      method of every XML object contained in this XMLList.



---

### toString()
- toString(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the String representation of this XMLList object.

    **Returns:**
    - the String representation of this XMLList object.


---

### toXMLString()
- toXMLString(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns an XML-encoded String representation of the XMLList object
      by calling the _toXMLString_ method on each property contained
      within this XMLList object.


    **Returns:**
    - an XML-encoded String representation of the XMLList object
      by calling the _toXMLString_ method on each property contained
      within this XMLList object.



---

### valueOf()
- valueOf(): [XMLList](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.XMLList.md)
  - : Returns this XMLList object.

    **Returns:**
    - this XMLList object.


---


