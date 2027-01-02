---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9fbff056ca2da88f01724892dd7138a77ebbf283f5c2753ff875f53510fcb8ff
title: XmlStreamWriter Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-system/xmlstreamwriter/apex-classes-xml-xmlstream-writer.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-classes-xml-xmlstream-writer.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 15ef9cbfa2ed13130aa73761cef7b09b49e7ab5014b8560ae0775a0c6cc84021
products:
  - Salesforce Platform
---

# XmlStreamWriter Class

The `XmlStreamWriter` class provides methods for writing XML data.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

## Usage

You can use the `XmlStreamWriter` class to programmatically construct an XML document, then use HTTP classes to send the document to an external server.

The `XmlStreamWriter` class is similar to the XMLStreamWriter utility class from StAX (Streaming API for XML). StAX is an API to read and write XML documents, originating from the Java programming language community.

**note:** The `XmlStreamWriter` class in Apex is based on its counterpart in Java. See [`Java XMLStreamWriter class`](http://docs.oracle.com/javase/6/docs/api/javax/xml/stream/XMLStreamWriter.html).

-   **[XmlStreamWriter Constructors](#xmlstreamwriter-constructors)**  

-   **[XmlStreamWriter Methods](#xmlstreamwriter-methods)**  


**See Also**  


-   [Http Class](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/http/apex-classes-restful-http-http.md)
-   [HttpRequest Class](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/httprequest/apex-classes-restful-http-httprequest.md)
-   [HttpResponse Class](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/httpresponse/apex-classes-restful-http-httpresponse.md)

## XmlStreamWriter Constructors

The following are constructors for `XmlStreamWriter`.

-   **[XmlStreamWriter()](#xmlstreamwriter)**  


    Creates a new instance of the `XmlStreamWriter` class.


### XmlStreamWriter()

Creates a new instance of the `XmlStreamWriter` class.

#### Signature

`public XmlStreamWriter()`



## XmlStreamWriter Methods

The following are methods for `XmlStreamWriter`. All are instance methods.

-   **[close()](#close)**  


    Closes this instance of an XmlStreamWriter and free any resources associated with it.

-   **[getXmlString()](#getxmlstring)**  


    Returns the XML written by the XmlStreamWriter instance.

-   **[setDefaultNamespace(uri)](#setdefaultnamespaceuri)**  


    Binds the specified URI to the default namespace. This URI is bound in the scope of the current START_ELEMENT – END_ELEMENT pair.

-   **[writeAttribute(prefix, namespaceUri, localName, value)](#writeattributeprefix-namespaceuri-localname-value)**  


    Writes an attribute to the output stream.

-   **[writeCData(data)](#writecdatadata)**  


    Writes the specified CData to the output stream.

-   **[writeCharacters(text)](#writecharacterstext)**  


    Writes the specified text to the output stream.

-   **[writeComment(comment)](#writecommentcomment)**  


    Writes the specified comment to the output stream.

-   **[writeDefaultNamespace(namespaceUri)](#writedefaultnamespacenamespaceuri)**  


    Writes the specified namespace to the output stream.

-   **[writeEmptyElement(prefix, localName, namespaceUri)](#writeemptyelementprefix-localname-namespaceuri)**  


    Writes an empty element tag to the output stream.

-   **[writeEndDocument()](#writeenddocument)**  


    Closes any start tags and writes corresponding end tags to the output stream.

-   **[writeEndElement()](#writeendelement)**  


    Writes an end tag to the output stream, relying on the internal state of the writer to determine the prefix and local name.

-   **[writeNamespace(prefix, namespaceUri)](#writenamespaceprefix-namespaceuri)**  


    Writes the specified namespace to the output stream.

-   **[writeProcessingInstruction(target, data)](#writeprocessinginstructiontarget-data)**  


    Writes the specified processing instruction.

-   **[writeStartDocument(encoding, version)](#writestartdocumentencoding-version)**  


    Writes the XML Declaration using the specified XML encoding and version.

-   **[writeStartElement(prefix, localName, namespaceUri)](#writestartelementprefix-localname-namespaceuri)**  


    Writes the start tag specified by _localName_ to the output stream.


### close()

Closes this instance of an XmlStreamWriter and free any resources associated with it.

#### Signature

`public Void close()`



#### Return Value

Type: Void

### getXmlString()

Returns the XML written by the XmlStreamWriter instance.

#### Signature

`public String getXmlString()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

### setDefaultNamespace(uri)

Binds the specified URI to the default namespace. This URI is bound in the scope of the current START_ELEMENT – END_ELEMENT pair.

#### Signature

`public Void setDefaultNamespace(String uri)`



#### Parameters

-   **_uri_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: Void

### writeAttribute(prefix, namespaceUri, localName, value)

Writes an attribute to the output stream.

#### Signature

`public Void writeAttribute(String prefix, String namespaceUri, String localName, String value)`



#### Parameters

-   **_prefix_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

-   **_namespaceUri_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

-   **_localName_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

    Specifies the name of the attribute.

-   **_value_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: Void

### writeCData(data)

Writes the specified CData to the output stream.

#### Signature

`public Void writeCData(String data)`



#### Parameters

-   **_data_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: Void

### writeCharacters(text)

Writes the specified text to the output stream.

#### Signature

`public Void writeCharacters(String text)`



#### Parameters

-   **_text_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: Void

### writeComment(comment)

Writes the specified comment to the output stream.

#### Signature

`public Void writeComment(String comment)`



#### Parameters

-   **_comment_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: Void

### writeDefaultNamespace(namespaceUri)

Writes the specified namespace to the output stream.

#### Signature

`public Void writeDefaultNamespace(String namespaceUri)`



#### Parameters

-   **_namespaceUri_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: Void

### writeEmptyElement(prefix, localName, namespaceUri)

Writes an empty element tag to the output stream.

#### Signature

`public Void writeEmptyElement(String prefix, String localName, String namespaceUri)`



#### Parameters

-   **_prefix_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

-   **_localName_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

    Specifies the name of the tag to be written.

-   **_namespaceUri_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: Void

### writeEndDocument()

Closes any start tags and writes corresponding end tags to the output stream.

#### Signature

`public Void writeEndDocument()`



#### Return Value

Type: Void

### writeEndElement()

Writes an end tag to the output stream, relying on the internal state of the writer to determine the prefix and local name.

#### Signature

`public Void writeEndElement()`



#### Return Value

Type: Void

### writeNamespace(prefix, namespaceUri)

Writes the specified namespace to the output stream.

#### Signature

`public Void writeNamespace(String prefix, String namespaceUri)`



#### Parameters

-   **_prefix_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

-   **_namespaceUri_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: Void

### writeProcessingInstruction(target, data)

Writes the specified processing instruction.

#### Signature

`public Void writeProcessingInstruction(String target, String data)`



#### Parameters

-   **_target_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

-   **_data_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: Void

### writeStartDocument(encoding, version)

Writes the XML Declaration using the specified XML encoding and version.

#### Signature

`public Void writeStartDocument(String encoding, String version)`



#### Parameters

-   **_encoding_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

-   **_version_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: Void

### writeStartElement(prefix, localName, namespaceUri)

Writes the start tag specified by _localName_ to the output stream.

#### Signature

`public Void writeStartElement(String prefix, String localName, String namespaceUri)`



#### Parameters

-   **_prefix_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

-   **_localName_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

-   **_namespaceUri_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: Void

