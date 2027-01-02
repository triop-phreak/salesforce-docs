---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 17bbea60b13477f93bc3fc15b0c4a5fb8d398bc488217bfe64cd75598771e183
title: RestRequest Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-system/restrequest/apex-methods-system-restrequest.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-restrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f931f177a2531a56c50cceab64685433ba61e3ca8b88a067a0ea875115634bf2
products:
  - Salesforce Platform
---

# RestRequest Class

Use the `System.RestRequest` class to access and pass request data in a RESTful Apex method.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

## Usage

An Apex RESTful Web service method is defined using one of the REST annotations. For more information about Apex RESTful Web service, see [Exposing Apex Classes as REST Web Services](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-rest.html).

## Example: An Apex Class with REST Annotated Methods

The following example shows you how to implement the Apex REST API in Apex. This class exposes three methods that each handle a different HTTP request: GET, DELETE, and POST. You can call these annotated methods from a client by issuing HTTP requests.


```apex
@RestResource(urlMapping='/Account/*')
global with sharing class MyRestResource {

    @HttpDelete
    global static void doDelete() {
        RestRequest req = RestContext.request;
        RestResponse res = RestContext.response;
        String accountId = req.requestURI.substring(req.requestURI.lastIndexOf('/')+1);
        Account account = [SELECT Id FROM Account WHERE Id = :accountId WITH USER_MODE];
        delete as user account;
    }
  
    @HttpGet
    global static Account doGet() {
        RestRequest req = RestContext.request;
        RestResponse res = RestContext.response;
        String accountId = req.requestURI.substring(req.requestURI.lastIndexOf('/')+1);
        Account result = [SELECT Id, Name, Phone, Website FROM Account WHERE Id = :accountId WITH USER_MODE];
        return result;
    }
  
  @HttpPost
    global static String doPost(String name,
        String phone, String website) {
        Account account = new Account();
        account.Name = name;
        account.phone = phone;
        account.website = website;
        insert as user account;
        return account.Id;
    }
}
```

-   **[RestRequest Constructors](#restrequest-constructors)**  

-   **[RestRequest Properties](#restrequest-properties)**  

-   **[RestRequest Methods](#restrequest-methods)**  


## RestRequest Constructors

The following are constructors for `RestRequest`.

-   **[RestRequest()](#restrequest)**  


    Creates a new instance of the `System.RestRequest` class.


### RestRequest()

Creates a new instance of the `System.RestRequest` class.

#### Signature

`public RestRequest()`



## RestRequest Properties

The following are properties for `RestRequest`.

**note:** Although the `RestRequest` Map properties are read-only, their contents are read-write. To modify a `RestRequest` header or parameter, use the associated `addHeader` and `addParameter` methods instead of modifying the Map values directly.

-   **[headers](#headers)**  


    Returns the headers that are received by the request.

-   **[httpMethod](#httpmethod)**  


    Returns one of the supported HTTP request methods.

-   **[params](#params)**  


    Returns the parameters that are received by the request.

-   **[remoteAddress](#remoteaddress)**  


    Returns the IP address of the client making the request.

-   **[requestBody](#requestbody)**  


    Returns or sets the body of the request.

-   **[requestURI](#requesturi)**  


    Returns or sets everything after the host in the HTTP request string.

-   **[resourcePath](#resourcepath)**  


    Returns the REST resource path for the request.


### headers

Returns the headers that are received by the request.

#### Signature

`public Map<String, String> headers {get; set;}`



#### Property Value

Type: [Map](https://developer.salesforce.com/docs/platform/apex-ref/references/map/apex-methods-system-map.md#map-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class), [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)>

### httpMethod

Returns one of the supported HTTP request methods.

#### Signature

`public String httpMethod {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

Possible values returned:

-   DELETE
-   GET
-   HEAD
-   PATCH
-   POST
-   PUT

### params

Returns the parameters that are received by the request.

#### Signature

`public Map <String, String> params {get; set;}`



#### Property Value

Type: [Map](https://developer.salesforce.com/docs/platform/apex-ref/references/map/apex-methods-system-map.md#map-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class), [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)>

### remoteAddress

Returns the IP address of the client making the request.

#### Signature

`public String remoteAddress {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

### requestBody

Returns or sets the body of the request.

#### Signature

`public Blob requestBody {get; set;}`



#### Property Value

Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/references/blob/apex-methods-system-blob.md#blob-class)

#### Usage

If the Apex method has no parameters, then Apex REST copies the HTTP request body into the `RestRequest.requestBody` property. If there are parameters, then Apex REST attempts to deserialize the data into those parameters and the data won't be deserialized into the `RestRequest.requestBody` property.

### requestURI

Returns or sets everything after the host in the HTTP request string.

#### Signature

`public String requestURI {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Example

For example, if the request string is _https://instance.salesforce.com/services/apexrest/Account/_ then the `requestURI` is _/Account/_.

### resourcePath

Returns the REST resource path for the request.

#### Signature

`public String resourcePath {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Example

For example, if the Apex REST class defines a `urlMapping` of `/MyResource/*`, the `resourcePath` property returns `/services/apexrest/MyResource/*`.

## RestRequest Methods

The following are methods for `RestRequest`. All are instance methods.

**note:** At run time, you typically don't add a header or parameter to the `RestRequest` object manually because they are automatically deserialized into the corresponding properties. The `addHeader` and `addParameter` methods are intended for unit testing, so you can add header or parameter values to the `RestRequest` object without recreating the REST method call. Use these methods instead of calling a Map method directly.

-   **[addHeader(name, value)](#addheadername-value)**  


    Adds a header to the request header map in an Apex test.

-   **[addParameter(name, value)](#addparametername-value)**  


    Adds a parameter to the request params map in an Apex test.


### addHeader(name, value)

Adds a header to the request header map in an Apex test.

#### Signature

`public Void addHeader(String name, String value)`



#### Parameters

-   **_name_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

-   **_value_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: Void

#### Usage

This method is intended for unit testing of Apex REST classes.

The following headers aren't allowed:

-   cookie
-   set-cookie
-   set-cookie2
-   content-length
-   authorization

If any of these headers are used, an Apex exception is thrown.

### addParameter(name, value)

Adds a parameter to the request params map in an Apex test.

#### Signature

`public Void addParameter(String name, String value)`



#### Parameters

-   **_name_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

-   **_value_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: Void

#### Usage

This method is intended for unit testing of Apex REST classes.

