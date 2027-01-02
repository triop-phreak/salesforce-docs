---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c6ff32965dce5703e53d5630ebf93086d404590f8ac1f03c2121eb5709a3bce0
title: HttpRequest Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-system/httprequest/apex-classes-restful-http-httprequest.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-classes-restful-http-httprequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1d31fd3b1d36dfadc179185d26d2b5a2452e27374bc4c219e09851eb91aa9e6e
products:
  - Salesforce Platform
---

# HttpRequest Class

Use the `HttpRequest` class to programmatically create HTTP requests like GET, POST, PATCH, PUT, and DELETE.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

## Usage

Use the XML classes or JSON classes to parse XML or JSON content in the body of a request created by `HttpRequest`.

## Example

The following example illustrates how you can use an authorization header with a request and handle the response.



```apex
public with sharing class AuthCallout {

   public void basicAuthCallout(){
     HttpRequest req = new HttpRequest();
     req.setEndpoint('http://www.yahoo.com');
     req.setMethod('GET');

     // Specify the required user name and password to access the endpoint
     // As well as the header and header information

     String username = 'myname';
     String password = 'mypwd';

     Blob headerValue = Blob.valueOf(username + ':' + password);
     String authorizationHeader = 'Basic ' +
     EncodingUtil.base64Encode(headerValue);
     req.setHeader('Authorization', authorizationHeader);

     // Create a new http object to send the request object
     // A response object is generated as a result of the request

     Http http = new Http();
     HTTPResponse res = http.send(req);
     System.debug(res.getBody());
   }
}
```

**note:** You can set the endpoint as a named credential URL. A named credential URL contains the scheme `callout:`, the name of the named credential, and an optional path. For example: `callout:`_My_Named_Credential_`/`_some_path_. A named credential specifies the URL of a callout endpoint and its required authentication parameters in one definition. Salesforce manages all authentication for Apex callouts that specify a named credential as the callout endpoint so that your code doesn’t have to. See [Named Credentials as Callout Endpoints](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-callouts-named-credentials.html).

## Compression

To compress the data you send, use `setCompressed`. Here _my_endpoint_ is a placeholder value.



```apex
HttpRequest req = new HttpRequest();
req.setEndPoint('my_endpoint');
req.setCompressed(true);
req.setBody('some post body');


```

If a response comes back in compressed format, `getBody` recognizes the format, uncompresses it, and returns the uncompressed value.

- **[HttpRequest Constructors](#httprequest-constructors)**

- **[HttpRequest Methods](#httprequest-methods)**

**See Also**

- [_Apex Developer Guide_: JSON Support](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-methods-system-json-overview.html)
- [_Apex Developer Guide_: XML Support](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-xml-support.html)

## HttpRequest Constructors

The following are constructors for `HttpRequest`.

- **[HttpRequest()](#httprequest)**


    Creates a new instance of the `HttpRequest` class.

### HttpRequest()

Creates a new instance of the `HttpRequest` class.

#### Signature

`public HttpRequest()`


## HttpRequest Methods

The following are methods for `HttpRequest`. All are instance methods.

- **[getBody()](#getbody)**


    Retrieves the body of this request.

- **[getBodyAsBlob()](#getbodyasblob)**


    Retrieves the body of this request as a Blob.

- **[getBodyDocument()](#getbodydocument)**


    Retrieves the body of this request as a DOM document.

- **[getCompressed()](#getcompressed)**


    If `true`, the request body is compressed, `false` otherwise.

- **[getEndpoint()](#getendpoint)**


    Retrieves the URL for the endpoint of the external server for this request.

- **[getHeader(key)](#getheaderkey)**


    Retrieves the contents of the request header.

- **[getMethod()](#getmethod)**


    Returns the type of method used by `HttpRequest`.

- **[setBody(body)](#setbodybody)**


    Sets the contents of the body for this request.

- **[setBodyAsBlob(body)](#setbodyasblobbody)**


    Sets the contents of the body for this request using a Blob.

- **[setBodyDocument(document)](#setbodydocumentdocument)**


    Sets the contents of the body for this request. The contents represent a DOM document.

- **[setClientCertificate(clientCert, password)](#setclientcertificateclientcert-password)**


    This method is deprecated. Use `setClientCertificateName` instead.

- **[setClientCertificateName(certDevName)](#setclientcertificatenamecertdevname)**


    If the external service requires a client certificate for authentication, set the certificate name.

- **[setCompressed(flag)](#setcompressedflag)**


    If `true`, the data in the body is delivered to the endpoint in the gzip compressed format. If `false`, no compression format is used.

- **[setEndpoint(endpoint)](#setendpointendpoint)**


    Specifies the endpoint for this request.

- **[setHeader(key, value)](#setheaderkey-value)**


    Sets the contents of the request header.

- **[setMethod(method)](#setmethodmethod)**


    Sets the type of method to be used for the HTTP request.

- **[setTimeout(timeout)](#settimeouttimeout)**


    Sets a timeout for the request between 1 and 120,000 milliseconds. The timeout is the maximum time to wait for establishing the HTTP connection. The same timeout is used for waiting for the request to start. When the request is executing, such as retrieving or posting data, the connection is kept alive until the request finishes.

- **[toString()](#tostring)**


    Returns a string containing the URL for the endpoint of the external server for this request and the method used, for example, `Endpoint=http://YourServer, Method=POST`

### getBody()

Retrieves the body of this request.

#### Signature

`public String getBody()`


#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

### getBodyAsBlob()

Retrieves the body of this request as a Blob.

#### Signature

`public Blob getBodyAsBlob()`


#### Return Value

Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/references/blob/apex-methods-system-blob.md#blob-class)

### getBodyDocument()

Retrieves the body of this request as a DOM document.

#### Signature

`public Dom.Document getBodyDocument()`


#### Return Value

Type: [Dom.Document](https://developer.salesforce.com/docs/platform/apex-ref/ns-dom/document/apex-classes-xml-dom-document.md#document-class)

#### Example

Use this method as a shortcut for:



```apex
String xml = httpRequest.getBody();
Dom.Document domDoc = new Dom.Document(xml);
```

### getCompressed()

If `true`, the request body is compressed, `false` otherwise.

#### Signature

`public Boolean getCompressed()`


#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

### getEndpoint()

Retrieves the URL for the endpoint of the external server for this request.

#### Signature

`public String getEndpoint()`


#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

### getHeader(key)

Retrieves the contents of the request header.

#### Signature

`public String getHeader(String key)`


#### Parameters

- **_key_**:

  Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

### getMethod()

Returns the type of method used by `HttpRequest`.

#### Signature

`public String getMethod()`


#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Usage

Examples of return values:

- DELETE
- GET
- HEAD
- PATCH
- POST
- PUT
- TRACE

### setBody(body)

Sets the contents of the body for this request.

#### Signature

`public Void setBody(String body)`


#### Parameters

- **_body_**:

  Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: Void

#### Usage

Limit: 10 MB for synchronous Apex or 25 MB for asynchronous Apex.

The HTTP request and response sizes count towards the total heap size.

### setBodyAsBlob(body)

Sets the contents of the body for this request using a Blob.

#### Signature

`public Void setBodyAsBlob(Blob body)`


#### Parameters

- **_body_**:

  Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/references/blob/apex-methods-system-blob.md#blob-class)

#### Return Value

Type: Void

#### Usage

Limit: 10 MB for synchronous Apex or 25 MB for asynchronous Apex.

The HTTP request and response sizes count towards the total heap size.

### setBodyDocument(document)

Sets the contents of the body for this request. The contents represent a DOM document.

#### Signature

`public Void setBodyDocument(Dom.Document document)`


#### Parameters

- **_document_**:

  Type: [Dom.Document](https://developer.salesforce.com/docs/platform/apex-ref/ns-dom/document/apex-classes-xml-dom-document.md#document-class)

#### Return Value

Type: Void

#### Usage

Limit: 10 MB for synchronous Apex or 25 MB for asynchronous Apex.

### setClientCertificate(clientCert, password)

This method is deprecated. Use `setClientCertificateName` instead.

#### Signature

`public Void setClientCertificate(String clientCert, String password)`


#### Parameters

- **_clientCert_**:

  Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

- **_password_**:

  Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: Void

#### Usage

If the server requires a client certificate for authentication, set the client certificate PKCS12 key store and password.

### setClientCertificateName(certDevName)

If the external service requires a client certificate for authentication, set the certificate name.

#### Signature

`public Void setClientCertificateName(String certDevName)`


#### Parameters

- **_certDevName_**:

  Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: Void

#### Usage

See [Using Certificates with HTTP Requests](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-callouts-client-certs-http.html).

### setCompressed(flag)

If `true`, the data in the body is delivered to the endpoint in the gzip compressed format. If `false`, no compression format is used.

#### Signature

`public Void setCompressed(Boolean flag)`


#### Parameters

- **_flag_**:

  Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

#### Return Value

Type: Void

### setEndpoint(endpoint)

Specifies the endpoint for this request.

#### Signature

`public Void setEndpoint(String endpoint)`


#### Parameters

- **_endpoint_**:

  Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

  Possible values for the endpoint:

  - Endpoint URL

    

    ```apex
    https://my_endpoint.example.com/some_path
    ```

  - Named credential URL, which contains the scheme `callout`, the name of the named credential, and, optionally, an appended path

    

    ```apex
    callout:My_Named_Credential/some_path
    ```

#### Return Value

Type: Void

**See Also**

- [_Apex Developer Guide_: Named Credentials as Callout Endpoints](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-callouts-named-credentials.html)

### setHeader(key, value)

Sets the contents of the request header.

#### Signature

`public Void setHeader(String key, String value)`


#### Parameters

- **_key_**:

  Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

- **_value_**:

  Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: Void

#### Usage

Limit 100 KB.

### setMethod(method)

Sets the type of method to be used for the HTTP request.

#### Signature

`public Void setMethod(String method)`


#### Parameters

- **_method_**:

  Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

  Possible values for the method type include:

  - DELETE
  - GET
  - HEAD
  - PATCH
  - POST
  - PUT
  - TRACE

#### Return Value

Type: Void

#### Usage

You can also use this method to set any required options.

### setTimeout(timeout)

Sets a timeout for the request between 1 and 120,000 milliseconds. The timeout is the maximum time to wait for establishing the HTTP connection. The same timeout is used for waiting for the request to start. When the request is executing, such as retrieving or posting data, the connection is kept alive until the request finishes.

#### Signature

`public Void setTimeout(Integer timeout)`


#### Parameters

- **_timeout_**:

  Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

#### Return Value

Type: Void

### toString()

Returns a string containing the URL for the endpoint of the external server for this request and the method used, for example, `Endpoint=http://YourServer, Method=POST`

#### Signature

`public String toString()`


#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)
