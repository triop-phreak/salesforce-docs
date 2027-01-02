---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a914b6c49511b17c7c91ffaa6f764dd02e94bead8a727967041c3baea722095b
title: Http Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-system/http/apex-classes-restful-http-http.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-classes-restful-http-http.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 59317fc2ffb3f6f91e92f047d57b467bad6ed1670d76592047508558c559e37c
products:
  - Salesforce Platform
---

# Http Class

Use the `Http` class to initiate an HTTP request and response.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

## Http Methods

The following are methods for `Http`. All are instance methods.

-   **[send(request)](#sendrequest)**  


    Sends an HttpRequest and returns the response.

-   **[toString()](#tostring)**  


    Returns a string that displays and identifies the object's properties.


### send(request)

Sends an HttpRequest and returns the response.

#### Signature

`public HttpResponse send(HttpRequest request)`



#### Parameters

-   **_request_**:

    Type: [System.HttpRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/httprequest/apex-classes-restful-http-httprequest.md#httprequest-class)


#### Return Value

Type: [System.HttpResponse](https://developer.salesforce.com/docs/platform/apex-ref/references/httpresponse/apex-classes-restful-http-httpresponse.md#httpresponse-class)

### toString()

Returns a string that displays and identifies the object's properties.

#### Signature

`public String toString()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

