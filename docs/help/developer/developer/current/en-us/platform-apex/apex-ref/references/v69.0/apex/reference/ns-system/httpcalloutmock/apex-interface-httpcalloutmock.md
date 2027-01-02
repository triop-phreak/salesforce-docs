---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f782aa7ea110f9930fed8bb9e7d6673690e56e37a096ffeb21d7c6beaecb2e59
title: HttpCalloutMock Interface
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-system/httpcalloutmock/apex-interface-httpcalloutmock.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-interface-httpcalloutmock.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0221e5bdc3344cf02deb67b4852a7ee5d6fe3145e468d74ef734ab8022125dba
products:
  - Salesforce Platform
---

# HttpCalloutMock Interface

Enables sending fake responses when testing HTTP callouts.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

## Usage

For an implementation example, see [Testing HTTP Callouts by Implementing the `HttpCalloutMock` Interface](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-restful-http-testing-httpcalloutmock.html).

## HttpCalloutMock Methods

The following are methods for `HttpCalloutMock`.

-   **[respond(request)](#respondrequest)**  


    Returns an HTTP response for the given request. The implementation of this method is called by the Apex runtime to send a fake response when an HTTP callout is made after `Test.setMock` has been called.


### respond(request)

Returns an HTTP response for the given request. The implementation of this method is called by the Apex runtime to send a fake response when an HTTP callout is made after `Test.setMock` has been called.

#### Signature

`public HttpResponse respond(HttpRequest request)`



#### Parameters

-   **_request_**:

    Type: [System.HttpRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/httprequest/apex-classes-restful-http-httprequest.md#httprequest-class)


#### Return Value

Type: [System.HttpResponse](https://developer.salesforce.com/docs/platform/apex-ref/references/httpresponse/apex-classes-restful-http-httpresponse.md#httpresponse-class)

