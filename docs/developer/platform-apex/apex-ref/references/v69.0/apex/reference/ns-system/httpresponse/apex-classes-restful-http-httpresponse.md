---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 488359054365f426f7f9973a62fb7e1098f22a1195e14682d5b74d7d6d3d4600
title: HttpResponse Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-system/httpresponse/apex-classes-restful-http-httpresponse.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-classes-restful-http-httpresponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f419dc4fe9489f0e2741828d922210c6e81509274f3467cb2d8321b89443e5f7
products:
  - Salesforce Platform
---

# HttpResponse Class

Use the `HttpResponse` class to handle the HTTP response returned by the `Http` class.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

## Usage

Use the XML classes or JSON Classes to parse XML or JSON content in the body of a response accessed by `HttpResponse`.

## Example

In the following `getXmlStreamReader` example, content is retrieved via an HTTP callout, then the XML is parsed using the `XmlStreamReader` class.


```apex
public with sharing class ReaderFromCalloutSample {
    public void getAndParse() {
 
        // Get the XML document from the endpoint
        Http http = new Http();
        HttpRequest req = new HttpRequest();
        req.setEndpoint(URL.getOrgDomainUrl().toExternalForm() + '/services/data');
        req.setMethod('GET');
        req.setHeader('Accept', 'application/xml');
        HttpResponse res = http.send(req);

        // Log the XML content
        System.debug(res.getBody());
 
        // Generate the HTTP response as an XML stream
        XmlStreamReader reader = res.getXmlStreamReader();
 
        // Read through the XML
        while(reader.hasNext()) {
            System.debug('Event Type:' + reader.getEventType());
            if (reader.getEventType() == XmlTag.START_ELEMENT) {
            System.debug(reader.getLocalName());
            }
        reader.next();
        }
 
  }
}
```

**See Also**  


-   [*Apex Developer Guide*: JSON Support](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-methods-system-json-overview.html)
-   [*Apex Developer Guide*: XML Support](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-xml-support.html)

## HttpResponse Methods

The following are methods for `HttpResponse`. All are instance methods.

-   **[getBody()](#getbody)**  


    Retrieves the body returned in the response.

-   **[getBodyAsBlob()](#getbodyasblob)**  


    Retrieves the body returned in the response as a Blob.

-   **[getBodyDocument()](#getbodydocument)**  


    Retrieves the body returned in the response as a DOM document.

-   **[getHeader(key)](#getheaderkey)**  


    Retrieves the contents of the response header.

-   **[getHeaderKeys()](#getheaderkeys)**  


    Retrieves an array of header keys returned in the response.

-   **[getStatus()](#getstatus)**  


    Retrieves the status message returned for the response.

-   **[getStatusCode()](#getstatuscode)**  


    Retrieves the value of the status code returned in the response.

-   **[getXmlStreamReader()](#getxmlstreamreader)**  


    Returns an `XmlStreamReader` that parses the body of the callout response.

-   **[setBody(body)](#setbodybody)**  


    Specifies the body returned in the response.

-   **[setBodyAsBlob(body)](#setbodyasblobbody)**  


    Specifies the body returned in the response using a Blob.

-   **[setHeader(key, value)](#setheaderkey-value)**  


    Specifies the contents of the response header.

-   **[setStatus(status)](#setstatusstatus)**  


    Specifies the status message returned in the response.

-   **[setStatusCode(statusCode)](#setstatuscodestatuscode)**  


    Specifies the value of the status code returned in the response.

-   **[toString()](#tostring)**  


    Returns the status message and status code returned in the response, for example:


### getBody()

Retrieves the body returned in the response.

#### Signature

`public String getBody()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Usage

Limit 6 MB for synchronous Apex or 12 MB for asynchronous Apex. The HTTP request and response sizes count towards the total heap size.

### getBodyAsBlob()

Retrieves the body returned in the response as a Blob.

#### Signature

`public Blob getBodyAsBlob()`



#### Return Value

Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/references/blob/apex-methods-system-blob.md#blob-class)

#### Usage

Limit 6 MB for synchronous Apex or 12 MB for asynchronous Apex. The HTTP request and response sizes count towards the total heap size.

### getBodyDocument()

Retrieves the body returned in the response as a DOM document.

#### Signature

`public Dom.Document getBodyDocument()`



#### Return Value

Type: `Dom.Document`

#### Example

Use it as a shortcut for:


```apex
String xml = httpResponse.getBody();
Dom.Document domDoc = new Dom.Document(xml);
```

### getHeader(key)

Retrieves the contents of the response header.

#### Signature

`public String getHeader(String key)`



#### Parameters

-   **_key_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

### getHeaderKeys()

Retrieves an array of header keys returned in the response.

#### Signature

`public String[] getHeaderKeys()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)[]

### getStatus()

Retrieves the status message returned for the response.

#### Signature

`public String getStatus()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

### getStatusCode()

Retrieves the value of the status code returned in the response.

#### Signature

`public Integer getStatusCode()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

### getXmlStreamReader()

Returns an `XmlStreamReader` that parses the body of the callout response.

#### Signature

`public XmlStreamReader getXmlStreamReader()`



#### Return Value

Type: [System.XmlStreamReader](https://developer.salesforce.com/docs/platform/apex-ref/references/xmlstreamreader/apex-classes-xml-xmlstream-reader.md#xmlstreamreader-class)

#### Usage

Use it as a shortcut for:


```apex
String xml = httpResponse.getBody();
XmlStreamReader xsr = new XmlStreamReader(xml);
```

### setBody(body)

Specifies the body returned in the response.

#### Signature

`public Void setBody(String body)`



#### Parameters

-   **_body_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: Void

### setBodyAsBlob(body)

Specifies the body returned in the response using a Blob.

#### Signature

`public Void setBodyAsBlob(Blob body)`



#### Parameters

-   **_body_**: Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/references/blob/apex-methods-system-blob.md#blob-class)

#### Return Value

Type: Void

### setHeader(key, value)

Specifies the contents of the response header.

#### Signature

`public Void setHeader(String key, String value)`



#### Parameters

-   **_key_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)
-   **_value_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: Void

### setStatus(status)

Specifies the status message returned in the response.

#### Signature

`public Void setStatus(String status)`



#### Parameters

-   **_status_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: Void

### setStatusCode(statusCode)

Specifies the value of the status code returned in the response.

#### Signature

`public Void setStatusCode(Integer statusCode)`



#### Parameters

-   **_statusCode_**: Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

#### Return Value

Type: Void

### toString()

Returns the status message and status code returned in the response, for example:

#### Signature

`public String toString()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Example


```apex
Status=OK, StatusCode=200
```

