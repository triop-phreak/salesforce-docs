---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a84d3f105fa06fdca07080df55fb0c1fe3393634c821a67496034ac1ed587245
title: XmlStreamReader Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-system/xmlstreamreader/apex-classes-xml-xmlstream-reader.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-classes-xml-xmlstream-reader.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6b5c0f1005e12ade8b70f603766a7b2ad74e86c0b989c0d7e540e29fb215e0b0
products:
  - Salesforce Platform
---

# XmlStreamReader Class

The `XmlStreamReader` class provides methods for forward, read-only access to XML data. You can pull data from XML or skip unwanted events. You can parse nested XML content that’s up to 50 nodes deep.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

## Usage

The `XmlStreamReader` class is similar to the XMLStreamReader utility class from StAX (Streaming API for XML). StAX is an API to read and write XML documents, originating from the Java programming language community.

**note:** The `XmlStreamReader` class in Apex is based on its counterpart in Java. See [`Java XMLStreamReader class`](http://download.oracle.com/javase/6/docs/api/javax/xml/stream/XMLStreamReader.html).

-   **[XmlStreamReader Constructors](#xmlstreamreader-constructors)**  

-   **[XmlStreamReader Methods](#xmlstreamreader-methods)**  


**See Also**  


-   [*Apex Developer Guide*: Reading XML Using Streams](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-xml-streaming-reading.html)

## XmlStreamReader Constructors

The following are constructors for `XmlStreamReader`.

-   **[XmlStreamReader(xmlInput)](#xmlstreamreaderxmlinput)**  


    Creates a new instance of the `XmlStreamReader` class for the specified XML input.


### XmlStreamReader(xmlInput)

Creates a new instance of the `XmlStreamReader` class for the specified XML input.

#### Signature

`public XmlStreamReader(String xmlInput)`



#### Parameters

-   **_xmlInput_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

    The XML string input.


## XmlStreamReader Methods

The following are methods for `XmlStreamReader`. All are instance methods.

-   **[getAttributeCount()](#getattributecount)**  


    Returns the number of attributes on the start element, excluding namespace definitions.

-   **[getAttributeLocalName(index)](#getattributelocalnameindex)**  


    Returns the local name of the attribute at the specified index.

-   **[getAttributeNamespace(index)](#getattributenamespaceindex)**  


    Returns the namespace URI of the attribute at the specified index.

-   **[getAttributePrefix(index)](#getattributeprefixindex)**  


    Returns the prefix of this attribute at the specified index.

-   **[getAttributeType(index)](#getattributetypeindex)**  


    Returns the XML type of the attribute at the specified index.

-   **[getAttributeValue(namespaceUri, localName)](#getattributevaluenamespaceuri-localname)**  


    Returns the value of the attribute in the specified _localName_ at the specified URI.

-   **[getAttributeValueAt(index)](#getattributevalueatindex)**  


    Returns the value of the attribute at the specified index.

-   **[getEventType()](#geteventtype)**  


    Returns the type of XML event the cursor is pointing to.

-   **[getLocalName()](#getlocalname)**  


    Returns the local name of the current event.

-   **[getLocation()](#getlocation)**  


    Return the current location of the cursor.

-   **[getNamespace()](#getnamespace)**  


    If the current event is a start element or end element, this method returns the URI of the prefix or the default namespace.

-   **[getNamespaceCount()](#getnamespacecount)**  


    Returns the number of namespaces declared on a start element or end element.

-   **[getNamespacePrefix(index)](#getnamespaceprefixindex)**  


    Returns the prefix for the namespace declared at the index.

-   **[getNamespaceURI(prefix)](#getnamespaceuriprefix)**  


    Return the URI for the given prefix.

-   **[getNamespaceURIAt(index)](#getnamespaceuriatindex)**  


    Returns the URI for the namespace declared at the index.

-   **[getPIData()](#getpidata)**  


    Returns the data section of a processing instruction.

-   **[getPITarget()](#getpitarget)**  


    Returns the target section of a processing instruction.

-   **[getPrefix()](#getprefix)**  


    Returns the prefix of the current XML event or `null` if the event does not have a prefix.

-   **[getText()](#gettext)**  


    Returns the current value of the XML event as a string.

-   **[getVersion()](#getversion)**  


    Returns the XML version specified on the XML declaration. Returns `null` if none was declared.

-   **[hasName()](#hasname)**  


    Returns `true` if the current XML event has a name. Returns `false` otherwise.

-   **[hasNext()](#hasnext)**  


    Returns `true` if there are more XML events and `false` if there are no more XML events.

-   **[hasText()](#hastext)**  


    Returns `true` if the current event has text, `false` otherwise.

-   **[isCharacters()](#ischaracters)**  


    Returns `true` if the cursor points to a character data XML event. Otherwise, returns `false`.

-   **[isEndElement()](#isendelement)**  


    Returns `true` if the cursor points to an end tag. Otherwise, it returns `false`.

-   **[isStartElement()](#isstartelement)**  


    Returns `true` if the cursor points to a start tag. Otherwise, it returns `false`.

-   **[isWhiteSpace()](#iswhitespace)**  


    Returns `true` if the cursor points to a character data XML event that consists of all white space. Otherwise it returns `false`.

-   **[next()](#next)**  


    Reads the next XML event. A processor may return all contiguous character data in a single chunk, or it may split it into several chunks. Returns an integer which indicates the type of event.

-   **[nextTag()](#nexttag)**  


    Skips any white space (the `isWhiteSpace` method returns `true`), comment, or processing instruction XML events, until a start element or end element is reached. Returns the index for that XML event.

-   **[setCoalescing(returnAsSingleBlock)](#setcoalescingreturnassingleblock)**  


    If you specify `true` for _returnAsSingleBlock_, text is returned in a single block, from a start element to the first end element or the next start element, whichever comes first. If you specify it as `false`, the parser may return text in multiple blocks.

-   **[setNamespaceAware(isNamespaceAware)](#setnamespaceawareisnamespaceaware)**  


    If you specify `true` for _isNamespaceAware_, the parser recognizes namespace. If you specify it as `false`, the parser does not. The default value is `true`.

-   **[toString()](#tostring)**  


    Returns a string containing the length of the input XML given to `XmlStreamReader` and the first 50 characters of the input XML.


### getAttributeCount()

Returns the number of attributes on the start element, excluding namespace definitions.

#### Signature

`public Integer getAttributeCount()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

#### Usage

This method is only valid on a start element or attribute XML events. The count for the number of attributes for an attribute XML event starts with zero.

### getAttributeLocalName(index)

Returns the local name of the attribute at the specified index.

#### Signature

`public String getAttributeLocalName(Integer index)`



#### Parameters

-   **_index_**:

    Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)


#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Usage

If there is no name, an empty string is returned. This method is only valid with start element or attribute XML events.

### getAttributeNamespace(index)

Returns the namespace URI of the attribute at the specified index.

#### Signature

`public String getAttributeNamespace(Integer index)`



#### Parameters

-   **_index_**:

    Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)


#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Usage

If no namespace is specified, `null` is returned. This method is only valid with start element or attribute XML events.

### getAttributePrefix(index)

Returns the prefix of this attribute at the specified index.

#### Signature

`public String getAttributePrefix(Integer index)`



#### Parameters

-   **_index_**:

    Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)


#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Usage

If no prefix is specified, `null` is returned. This method is only valid with start element or attribute XML events.

### getAttributeType(index)

Returns the XML type of the attribute at the specified index.

#### Signature

`public String getAttributeType(Integer index)`



#### Parameters

-   **_index_**:

    Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)


#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Usage

For example, `id` is an attribute type. This method is only valid with start element or attribute XML events.

### getAttributeValue(namespaceUri, localName)

Returns the value of the attribute in the specified _localName_ at the specified URI.

#### Signature

`public String getAttributeValue(String namespaceUri, String localName)`



#### Parameters

-   **_namespaceUri_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

-   **_localName_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Usage

Returns `null` if the value is not found. You must specify a value for _localName_. This method is only valid with start element or attribute XML events.

### getAttributeValueAt(index)

Returns the value of the attribute at the specified index.

#### Signature

`public String getAttributeValueAt(Integer index)`



#### Parameters

-   **_index_**:

    Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)


#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Usage

This method is only valid with start element or attribute XML events.

### getEventType()

Returns the type of XML event the cursor is pointing to.

#### Signature

`public System.XmlTag getEventType()`



#### Return Value

Type: [System.XmlTag](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-classes-xml-xmlstream-reader.md#xmltag-enum)

#### `XmlTag` Enum

The values for `XmlTag` are:

-   `ATTRIBUTE`


    {% future %}

    ```apex
    system.xmltag, attribute
    ```

    {% endfuture %}

-   `CDATA`


    {% future %}

    ```apex
    system.xmltag, cdata
    ```

    {% endfuture %}

-   `CHARACTERS`


    {% future %}

    ```apex
    system.xmltag, characters
    ```

    {% endfuture %}

-   `COMMENT`


    {% future %}

    ```apex
    system.xmltag, comment
    ```

    {% endfuture %}

-   `DTD`


    {% future %}

    ```apex
    system.xmltag, dtd
    ```

    {% endfuture %}

-   `END_DOCUMENT`


    {% future %}

    ```apex
    system.xmltag, end_document
    ```

    {% endfuture %}

-   `END_ELEMENT`


    {% future %}

    ```apex
    system.xmltag, end_element
    ```

    {% endfuture %}

-   `ENTITY_DECLARATION`


    {% future %}

    ```apex
    system.xmltag, entity_declaration
    ```

    {% endfuture %}

-   `ENTITY_REFERENCE`


    {% future %}

    ```apex
    system.xmltag, entity_reference
    ```

    {% endfuture %}

-   `NAMESPACE`


    {% future %}

    ```apex
    system.xmltag, namespace
    ```

    {% endfuture %}

-   `NOTATION_DECLARATION`


    {% future %}

    ```apex
    system.xmltag, notation_declaration
    ```

    {% endfuture %}

-   `PROCESSING_INSTRUCTION`


    {% future %}

    ```apex
    system.xmltag, processing_instruction
    ```

    {% endfuture %}

-   `SPACE`


    {% future %}

    ```apex
    system.xmltag, space
    ```

    {% endfuture %}

-   `START_DOCUMENT`


    {% future %}

    ```apex
    system.xmltag, start_document
    ```

    {% endfuture %}

-   `START_ELEMENT`


    {% future %}

    ```apex
    system.xmltag, start_element
    ```

    {% endfuture %}


### getLocalName()

Returns the local name of the current event.

#### Signature

`public String getLocalName()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Usage

For start element or end element XML events, it returns the local name of the current element. For the entity reference XML event, it returns the entity name. The current XML event must be start element, end element, or entity reference.

### getLocation()

Return the current location of the cursor.

#### Signature

`public String getLocation()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Usage

If the location is unknown, returns -1. The location information is only valid until the `next` method is called.

### getNamespace()

If the current event is a start element or end element, this method returns the URI of the prefix or the default namespace.

#### Signature

`public String getNamespace()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Usage

Returns `null` if the XML event does not have a prefix.

### getNamespaceCount()

Returns the number of namespaces declared on a start element or end element.

#### Signature

`public Integer getNamespaceCount()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

#### Usage

This method is only valid on a start element, end element, or namespace XML event.

### getNamespacePrefix(index)

Returns the prefix for the namespace declared at the index.

#### Signature

`public String getNamespacePrefix(Integer index)`



#### Parameters

-   **_index_**:

    Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)


#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Usage

Returns `null` if this is the default namespace declaration. This method is only valid on a start element, end element, or namespace XML event.

### getNamespaceURI(prefix)

Return the URI for the given prefix.

#### Signature

`public String getNamespaceURI(String prefix)`



#### Parameters

-   **_prefix_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Usage

The returned URI depends on the current state of the processor.

### getNamespaceURIAt(index)

Returns the URI for the namespace declared at the index.

#### Signature

`public String getNamespaceURIAt(Integer index)`



#### Parameters

-   **_index_**:

    Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)


#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Usage

This method is only valid on a start element, end element, or namespace XML event.

### getPIData()

Returns the data section of a processing instruction.

#### Signature

`public String getPIData()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

### getPITarget()

Returns the target section of a processing instruction.

#### Signature

`public String getPITarget()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

### getPrefix()

Returns the prefix of the current XML event or `null` if the event does not have a prefix.

#### Signature

`public String getPrefix()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

### getText()

Returns the current value of the XML event as a string.

#### Signature

`public String getText()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Usage

The valid values for the different events are:

-   The string value of a character XML event
-   The string value of a comment
-   The replacement value for an entity reference. For example, assume `getText` reads the following XML snippet:

    
    ```xml
    <!ENTITY
      Title "Salesforce For Dummies" >
         ]>
      <moo a=\"b\">Name &Title;</moo>';
    ```

    The `getText` method returns `Salesforce for Dummies`, not `&Title`.

-   The string value of a CDATA section
-   The string value for a space XML event
-   The string value of the internal subset of the DTD

### getVersion()

Returns the XML version specified on the XML declaration. Returns `null` if none was declared.

#### Signature

`public String getVersion()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

### hasName()

Returns `true` if the current XML event has a name. Returns `false` otherwise.

#### Signature

`public Boolean hasName()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

#### Usage

This method is only valid for start element and stop element XML events.

### hasNext()

Returns `true` if there are more XML events and `false` if there are no more XML events.

#### Signature

`public Boolean hasNext()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

#### Usage

This method returns `false` if the current XML event is end document.

### hasText()

Returns `true` if the current event has text, `false` otherwise.

#### Signature

`public Boolean hasText()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

#### Usage

The following XML events have text: characters, entity reference, comment and space.

### isCharacters()

Returns `true` if the cursor points to a character data XML event. Otherwise, returns `false`.

#### Signature

`public Boolean isCharacters()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

### isEndElement()

Returns `true` if the cursor points to an end tag. Otherwise, it returns `false`.

#### Signature

`public Boolean isEndElement()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

### isStartElement()

Returns `true` if the cursor points to a start tag. Otherwise, it returns `false`.

#### Signature

`public Boolean isStartElement()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

### isWhiteSpace()

Returns `true` if the cursor points to a character data XML event that consists of all white space. Otherwise it returns `false`.

#### Signature

`public Boolean isWhiteSpace()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

### next()

Reads the next XML event. A processor may return all contiguous character data in a single chunk, or it may split it into several chunks. Returns an integer which indicates the type of event.

#### Signature

`public Integer next()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

### nextTag()

Skips any white space (the `isWhiteSpace` method returns `true`), comment, or processing instruction XML events, until a start element or end element is reached. Returns the index for that XML event.

#### Signature

`public Integer nextTag()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

#### Usage

This method throws an error if elements other than white space, comments, processing instruction, start elements or stop elements are encountered.

### setCoalescing(returnAsSingleBlock)

If you specify `true` for _returnAsSingleBlock_, text is returned in a single block, from a start element to the first end element or the next start element, whichever comes first. If you specify it as `false`, the parser may return text in multiple blocks.

#### Signature

`public Void setCoalescing(Boolean returnAsSingleBlock)`



#### Parameters

-   **_returnAsSingleBlock_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)


#### Return Value

Type: Void

### setNamespaceAware(isNamespaceAware)

If you specify `true` for _isNamespaceAware_, the parser recognizes namespace. If you specify it as `false`, the parser does not. The default value is `true`.

#### Signature

`public Void setNamespaceAware(Boolean isNamespaceAware)`



#### Parameters

-   **_isNamespaceAware_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)


#### Return Value

Type: Void

### toString()

Returns a string containing the length of the input XML given to `XmlStreamReader` and the first 50 characters of the input XML.

#### Signature

`public String toString()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

