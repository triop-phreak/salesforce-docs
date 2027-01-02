---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7c6763b0ad8a595adaf5a259b23697b960e344051c015dcc8251a751a78679ea
title: Class XMLStreamWriter
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.io.XMLStreamWriter.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.XMLStreamWriter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3163a434c9d00169501bbf56ffc95c53c1905d216819aa540ca7484ff4202007
products:
  - B2C Commerce
---

# Class XMLStreamWriter

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.io.XMLStreamWriter](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.XMLStreamWriter.md)

The XMLStreamWriter can be used to write small and large XML feeds.


**Note:** when this class is used with sensitive data, be careful in persisting sensitive information to disk.



The XMLStreamWriter does not perform well-formedness checking on its input.
However the writeCharacters method escapes '&' , '<' and '>'. For attribute
values the writeAttribute method escapes the above characters plus '"' to
ensure that all character content and attribute values are well formed.


The following example illustrates how to use this class:


```
var fileWriter : FileWriter = new FileWriter(file, "UTF-8");
var xsw : XMLStreamWriter = new XMLStreamWriter(fileWriter);

xsw.writeStartDocument();
xsw.writeStartElement("products");
  xsw.writeStartElement("product");
  xsw.writeAttribute("id", "p42");
    xsw.writeStartElement("name");
      xsw.writeCharacters("blue t-shirt");
    xsw.writeEndElement();
    xsw.writeStartElement("rating");
      xsw.writeCharacters("2.0");
    xsw.writeEndElement();
  xsw.writeEndElement();
xsw.writeEndElement();
xsw.writeEndDocument();

xsw.close();
fileWriter.close();
```





The code above will write the following to file:


```
<?xml version="1.0" ?>
<products>
  <product id="p42">
    <name>a blue t-shirt</name>
    <rating>2.0</rating>
  </product>
</products>
```


Note:  This output has been formatted for readability. See
[XMLIndentingStreamWriter](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.XMLIndentingStreamWriter.md).



## All Known Subclasses
[XMLIndentingStreamWriter](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.XMLIndentingStreamWriter.md)
## Property Summary

| Property | Description |
| --- | --- |
| [defaultNamespace](#defaultnamespace): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | Returns the current default name space. |

## Constructor Summary

| Constructor | Description |
| --- | --- |
| [XMLStreamWriter](#xmlstreamwriterwriter)([Writer](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.Writer.md)) | Constructs the XMLStreamWriter for a writer. |

## Method Summary

| Method | Description |
| --- | --- |
| [close](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.XMLStreamWriter.md#close)() | Close this writer and free any resources associated with the  writer. |
| [flush](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.XMLStreamWriter.md#flush)() | Write any cached data to the underlying output mechanism. |
| [getDefaultNamespace](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.XMLStreamWriter.md#getdefaultnamespace)() | Returns the current default name space. |
| [getPrefix](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.XMLStreamWriter.md#getprefixstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Gets the prefix the URI is bound to. |
| [setDefaultNamespace](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.XMLStreamWriter.md#setdefaultnamespacestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Binds a URI to the default namespace. |
| [setPrefix](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.XMLStreamWriter.md#setprefixstring-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets the prefix the uri is bound to. |
| [writeAttribute](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.XMLStreamWriter.md#writeattributestring-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Writes an attribute to the output stream without  a prefix. |
| [writeAttribute](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.XMLStreamWriter.md#writeattributestring-string-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Writes an attribute to the output stream. |
| [writeAttribute](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.XMLStreamWriter.md#writeattributestring-string-string-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Writes an attribute to the output stream. |
| [writeCData](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.XMLStreamWriter.md#writecdatastring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Writes a CData section. |
| [writeCharacters](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.XMLStreamWriter.md#writecharactersstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Write text to the output. |
| [writeComment](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.XMLStreamWriter.md#writecommentstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Writes an XML comment with the data enclosed. |
| [writeDTD](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.XMLStreamWriter.md#writedtdstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Write a DTD section. |
| [writeDefaultNamespace](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.XMLStreamWriter.md#writedefaultnamespacestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Writes the default namespace to the stream. |
| [writeEmptyElement](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.XMLStreamWriter.md#writeemptyelementstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Writes an empty element tag to the output. |
| [writeEmptyElement](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.XMLStreamWriter.md#writeemptyelementstring-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Writes an empty element tag to the output. |
| [writeEmptyElement](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.XMLStreamWriter.md#writeemptyelementstring-string-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Writes an empty element tag to the output. |
| [writeEndDocument](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.XMLStreamWriter.md#writeenddocument)() | Closes any start tags and writes corresponding end tags. |
| [writeEndElement](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.XMLStreamWriter.md#writeendelement)() | Writes an end tag to the output relying on the internal  state of the writer to determine the prefix and local name  of the event. |
| [writeEntityRef](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.XMLStreamWriter.md#writeentityrefstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Writes an entity reference. |
| [writeNamespace](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.XMLStreamWriter.md#writenamespacestring-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Writes a namespace to the output stream. |
| [writeProcessingInstruction](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.XMLStreamWriter.md#writeprocessinginstructionstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Writes a processing instruction. |
| [writeProcessingInstruction](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.XMLStreamWriter.md#writeprocessinginstructionstring-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Writes a processing instruction. |
| [writeRaw](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.XMLStreamWriter.md#writerawstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Writes the given string directly into the output stream. |
| [writeStartDocument](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.XMLStreamWriter.md#writestartdocument)() | Write the XML Declaration. |
| [writeStartDocument](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.XMLStreamWriter.md#writestartdocumentstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Write the XML Declaration. |
| [writeStartDocument](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.XMLStreamWriter.md#writestartdocumentstring-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Write the XML Declaration. |
| [writeStartElement](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.XMLStreamWriter.md#writestartelementstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Writes a start tag to the output. |
| [writeStartElement](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.XMLStreamWriter.md#writestartelementstring-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Writes a start tag to the output. |
| [writeStartElement](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.XMLStreamWriter.md#writestartelementstring-string-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Writes a start tag to the output. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### defaultNamespace
- defaultNamespace: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the current default name space.


---

## Constructor Details

### XMLStreamWriter(Writer)
- XMLStreamWriter(writer: [Writer](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.io.Writer.md))
  - : Constructs the XMLStreamWriter for a writer.

    **Parameters:**
    - writer - the writer for which the XMLStreamWriter is constructed.


---

## Method Details

### close()
- close(): void
  - : Close this writer and free any resources associated with the
      writer.  This method does not close the underlying writer.



---

### flush()
- flush(): void
  - : Write any cached data to the underlying output mechanism.


---

### getDefaultNamespace()
- getDefaultNamespace(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the current default name space.

    **Returns:**
    - the current default name space.


---

### getPrefix(String)
- getPrefix(uri: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Gets the prefix the URI is bound to.

    **Parameters:**
    - uri - the URI to use.

    **Returns:**
    - the prefix or null.


---

### setDefaultNamespace(String)
- setDefaultNamespace(uri: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Binds a URI to the default namespace.
      This URI is bound
      in the scope of the current START\_ELEMENT / END\_ELEMENT pair.
      If this method is called before a START\_ELEMENT has been written
      the uri is bound in the root scope.


    **Parameters:**
    - uri - the uri to bind to the default namespace, may be null.


---

### setPrefix(String, String)
- setPrefix(prefix: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), uri: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the prefix the uri is bound to.  This prefix is bound
      in the scope of the current START\_ELEMENT / END\_ELEMENT pair.
      If this method is called before a START\_ELEMENT has been written
      the prefix is bound in the root scope.


    **Parameters:**
    - prefix - the prefix to bind to the uri, may not be null.
    - uri - the uri to bind to the prefix, may be null.


---

### writeAttribute(String, String)
- writeAttribute(localName: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), value: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Writes an attribute to the output stream without
      a prefix.


    **Parameters:**
    - localName - the local name of the attribute.
    - value - the value of the attribute.


---

### writeAttribute(String, String, String)
- writeAttribute(namespaceURI: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), localName: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), value: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Writes an attribute to the output stream.

    **Parameters:**
    - namespaceURI - the uri of the prefix for this attribute.
    - localName - the local name of the attribute.
    - value - the value of the attribute.


---

### writeAttribute(String, String, String, String)
- writeAttribute(prefix: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), namespaceURI: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), localName: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), value: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Writes an attribute to the output stream.

    **Parameters:**
    - prefix - the prefix for this attribute.
    - namespaceURI - the uri of the prefix for this attribute.
    - localName - the local name of the attribute.
    - value - the value of the attribute.


---

### writeCData(String)
- writeCData(data: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Writes a CData section.

    **Parameters:**
    - data - the data contained in the CData Section, may not be null.


---

### writeCharacters(String)
- writeCharacters(text: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Write text to the output.

    **Parameters:**
    - text - the value to write.


---

### writeComment(String)
- writeComment(data: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Writes an XML comment with the data enclosed.

    **Parameters:**
    - data - the data contained in the comment, may be null.


---

### writeDTD(String)
- writeDTD(dtd: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Write a DTD section.  This string represents the entire doctypedecl production
      from the XML 1.0 specification.


    **Parameters:**
    - dtd - the DTD to be written.


---

### writeDefaultNamespace(String)
- writeDefaultNamespace(namespaceURI: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Writes the default namespace to the stream.

    **Parameters:**
    - namespaceURI - the uri to bind the default namespace to.


---

### writeEmptyElement(String)
- writeEmptyElement(localName: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Writes an empty element tag to the output.

    **Parameters:**
    - localName - local name of the tag, may not be null.


---

### writeEmptyElement(String, String)
- writeEmptyElement(namespaceURI: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), localName: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Writes an empty element tag to the output.

    **Parameters:**
    - namespaceURI - the uri to bind the tag to, may not be null.
    - localName - local name of the tag, may not be null.


---

### writeEmptyElement(String, String, String)
- writeEmptyElement(prefix: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), localName: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), namespaceURI: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Writes an empty element tag to the output.

    **Parameters:**
    - prefix - the prefix of the tag, may not be null.
    - localName - local name of the tag, may not be null.
    - namespaceURI - the uri to bind the tag to, may not be null.


---

### writeEndDocument()
- writeEndDocument(): void
  - : Closes any start tags and writes corresponding end tags.


---

### writeEndElement()
- writeEndElement(): void
  - : Writes an end tag to the output relying on the internal
      state of the writer to determine the prefix and local name
      of the event.



---

### writeEntityRef(String)
- writeEntityRef(name: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Writes an entity reference.

    **Parameters:**
    - name - the name of the entity.


---

### writeNamespace(String, String)
- writeNamespace(prefix: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), namespaceURI: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Writes a namespace to the output stream.
      If the prefix argument to this method is the empty string,
      "xmlns", or null this method will delegate to writeDefaultNamespace.


    **Parameters:**
    - prefix - the prefix to bind this namespace to.
    - namespaceURI - the uri to bind the prefix to.


---

### writeProcessingInstruction(String)
- writeProcessingInstruction(target: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Writes a processing instruction.

    **Parameters:**
    - target - the target of the processing instruction, may not be null.


---

### writeProcessingInstruction(String, String)
- writeProcessingInstruction(target: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), data: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Writes a processing instruction.

    **Parameters:**
    - target - the target of the processing instruction, may not be null.
    - data - the data contained in the processing instruction, may not be null.


---

### writeRaw(String)
- writeRaw(raw: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Writes the given string directly into the output stream. No checks
      regarding the correctness of the XML are done. The caller must ensure
      that the final result is a correct XML.


    **Parameters:**
    - raw - the string to write to the output stream.


---

### writeStartDocument()
- writeStartDocument(): void
  - : Write the XML Declaration. Defaults the XML version to 1.0, and the encoding to utf-8


---

### writeStartDocument(String)
- writeStartDocument(version: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Write the XML Declaration. Defaults the XML version to 1.0

    **Parameters:**
    - version - version of the xml document.


---

### writeStartDocument(String, String)
- writeStartDocument(encoding: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), version: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Write the XML Declaration.  Note that the encoding parameter does
      not set the actual encoding of the underlying output.  That must
      be set when the instance of the XMLStreamWriter is created using the
      XMLOutputFactory.


    **Parameters:**
    - encoding - encoding of the xml declaration.
    - version - version of the xml document.


---

### writeStartElement(String)
- writeStartElement(localName: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Writes a start tag to the output.  All writeStartElement methods
      open a new scope in the internal namespace context.  Writing the
      corresponding EndElement causes the scope to be closed.


    **Parameters:**
    - localName - local name of the tag, may not be null.


---

### writeStartElement(String, String)
- writeStartElement(namespaceURI: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), localName: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Writes a start tag to the output.

    **Parameters:**
    - namespaceURI - the namespaceURI of the prefix to use, may not be null.
    - localName - local name of the tag, may not be null.


---

### writeStartElement(String, String, String)
- writeStartElement(prefix: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), localName: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), namespaceURI: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Writes a start tag to the output.

    **Parameters:**
    - prefix - the prefix of the tag, may not be null.
    - localName - local name of the tag, may not be null.
    - namespaceURI - the uri to bind the prefix to, may not be null.


---


