---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2172ed20115a8e31c783b5ee90611e6999d02a8611235fd0bb3a034c7433d52b
title: Document Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-dom/document/apex-classes-xml-dom-document.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-classes-xml-dom-document.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3ea6223cfb75c06329ac4f892e3b96f7e3d0d6672185e2256f45198ea75f7552
products:
  - Salesforce Platform
---

# Document Class

Use the `Document` class to process XML content. You can parse nested XML content that’s up to 50 nodes deep.

## Namespace

[Dom](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-dom.md)

## Usage

One common application is to use it to create the body of a request for [HttpRequest](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/httprequest/apex-classes-restful-http-httprequest.md#httprequest-class) or to parse a response accessed by [HttpResponse](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/httpresponse/apex-classes-restful-http-httpresponse.md#httpresponse-class).

-   **[Document Constructors](#document-constructors)**  

-   **[Document Methods](#document-methods)**  


**See Also**  


-   [Reading and Writing XML Using the DOM](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-xml-dom.html)

## Document Constructors

The following are constructors for `Document`.

-   **[Document()](#document)**  


    Creates a new instance of the `Dom.Document` class.


### Document()

Creates a new instance of the `Dom.Document` class.

#### Signature

`public Document()`



## Document Methods

The following are methods for `Document`. All are instance methods.

-   **[createRootElement(name, namespace, prefix)](#createrootelementname-namespace-prefix)**  


    Creates the top-level root element for a document.

-   **[getRootElement()](#getrootelement)**  


    Returns the top-level root element node in the document. If this method returns `null`, the root element has not been created yet.

-   **[load(xml)](#loadxml)**  


    Parse the XML representation of the document specified in the _xml_ argument and load it into a document.

-   **[toXmlString()](#toxmlstring)**  


    Returns the XML representation of the document as a String.


### createRootElement(name, namespace, prefix)

Creates the top-level root element for a document.

#### Signature

`public Dom.XmlNode createRootElement(String name, String namespace, String prefix)`



#### Parameters

-   **_name_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)
-   **_namespace_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)
-   **_prefix_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: [Dom.XmlNode](https://developer.salesforce.com/docs/platform/apex-ref/references/xmlnode/apex-classes-xml-dom-xmlnode.md#xmlnode-class)

#### Usage

For more information about namespaces, see [Reading and Writing XML Using the DOM](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-xml-dom.html).

Calling this method more than once on a document generates an error as a document can have only one root element.

### getRootElement()

Returns the top-level root element node in the document. If this method returns `null`, the root element has not been created yet.

#### Signature

`public Dom.XmlNode getRootElement()`



#### Return Value

Type: [Dom.XmlNode](https://developer.salesforce.com/docs/platform/apex-ref/references/xmlnode/apex-classes-xml-dom-xmlnode.md#xmlnode-class)

### load(xml)

Parse the XML representation of the document specified in the _xml_ argument and load it into a document.

#### Signature

`public Void load(String xml)`



#### Parameters

-   **_xml_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: Void

#### Example


```apex
Dom.Document doc = new Dom.Document();
doc.load(xml);
```

### toXmlString()

Returns the XML representation of the document as a String.

#### Signature

`public String toXmlString()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

