---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 09cf26dbd119f7017733547e7de79715a3b793a3d4751061a1d5b7e43adb1a35
title: RestResponse Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-system/restresponse/apex-methods-system-restresponse.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-restresponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 95bc15cddfa8e6d24b33aebcddc2d48acaa49797486fc881d182e71daa3ab64c
products:
  - Salesforce Platform
---

# RestResponse Class

Represents an object used to pass data from an Apex RESTful Web service method to an HTTP response.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

## Usage

Use the `System.RestResponse` class to pass response data from an Apex RESTful web service method that is defined using one of the [REST annotations](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-annotations-rest.html).

-   **[RestResponse Constructors](#restresponse-constructors)**  

-   **[RestResponse Properties](#restresponse-properties)**  

-   **[RestResponse Methods](#restresponse-methods)**  


## RestResponse Constructors

The following are constructors for `RestResponse`.

-   **[RestResponse()](#restresponse)**  


    Creates a new instance of the `System.RestResponse` class.


### RestResponse()

Creates a new instance of the `System.RestResponse` class.

#### Signature

`public RestResponse()`



## RestResponse Properties

The following are properties for `RestResponse`.

**note:** Although the `RestResponse` Map properties are read-only, their contents are read-write. To modify a `RestResponse` header, use the associated `addHeader` method instead of the modifying the Map values directly.

-   **[responseBody](#responsebody)**  


    Returns or sets the body of the response.

-   **[headers](#headers)**  


    Returns the headers to be sent to the response.

-   **[statusCode](#statuscode)**  


    Returns or sets the response status code.


### responseBody

Returns or sets the body of the response.

#### Signature

`public Blob responseBody {get; set;}`



#### Property Value

Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/references/blob/apex-methods-system-blob.md#blob-class)

#### Usage

The response is either the serialized form of the method return value or it's the value of the `responseBody` property based on the following rules:

-   If the method returns void, then Apex REST returns the response in the `responseBody` property.
-   If the method returns a value, then Apex REST serializes the return value as the response. If the return value contains fields with null value, those fields are not serialized in the response.

### headers

Returns the headers to be sent to the response.

#### Signature

`public Map<String, String> headers {get; set;}`



#### Property Value

Type: [Map](https://developer.salesforce.com/docs/platform/apex-ref/references/map/apex-methods-system-map.md#map-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class), [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)>

### statusCode

Returns or sets the response status code.

#### Signature

`public Integer statuscode {get; set;}`



#### Property Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

#### Status Codes

The following are valid response status codes. The status code is returned by the `RestResponse.statusCode` property.

**note:** If you set the `RestResponse.statusCode` property to a value that's not listed in the table, then an HTTP status of 500 is returned with the error message “Invalid status code for HTTP response: nnn” where nnn is the invalid status code value.

|Status Code|Description|
|-----------|-----------|
|200|OK|
|201|CREATED|
|202|ACCEPTED|
|204|NO_CONTENT|
|206|PARTIAL_CONTENT|
|300|MULTIPLE_CHOICES|
|301|MOVED_PERMANENTLY|
|302|FOUND|
|304|NOT_MODIFIED|
|400|BAD_REQUEST|
|401|UNAUTHORIZED|
|403|FORBIDDEN|
|404|NOT_FOUND|
|405|METHOD_NOT_ALLOWED|
|406|NOT_ACCEPTABLE|
|409|CONFLICT|
|410|GONE|
|412|PRECONDITION_FAILED|
|413|REQUEST_ENTITY_TOO_LARGE|
|414|REQUEST_URI_TOO_LARGE|
|415|UNSUPPORTED_MEDIA_TYPE|
|417|EXPECTATION_FAILED|
|500|INTERNAL_SERVER_ERROR|
|503|SERVER_UNAVAILABLE|

## RestResponse Methods

The following are instance methods for `RestResponse`.

-   **[addHeader(name, value)](#addheadername-value)**  


    Adds a header to the response header map.


### addHeader(name, value)

Adds a header to the response header map.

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

The following headers aren't allowed:

-   cookie
-   set-cookie
-   set-cookie2
-   content-length
-   authorization
-   Header names that aren't RFC 7230 compliant

If any of these headers are used, an Apex exception is thrown.

