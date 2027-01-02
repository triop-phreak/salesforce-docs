---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 76fc7f75c800e8ea3b1c373e0f4414148be3531cc17c633755907cf4665fc563
title: ExternalServiceTest Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-system/externalservicetest/apex-class-system-externalservicetest.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-system-externalservicetest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 66be707eb24223a8c1c937d84bbf1d893f3c7d71903a187dfcfe137d2d8ec435
products:
  - Salesforce Platform
---

# ExternalServiceTest Class

Provides methods to test an external service's asynchronous callouts, enables sending a mock request, asserts the expected request payload, then triggers the mocked external service’s asynchronous callback response.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

## Usage

See [Create Unit Testing for Asynchronous Callouts](https://help.salesforce.com/s/articleView?id=platform.external_services_aysnc_ops_testing.htm&type=5) in the "Extend Salesforce with Clicks, Not Code" Help Guide.

-   **[ExternalServiceTest Methods](#externalservicetest-methods)**  


    An instance of the ExternalServiceTest method is used when the test class triggers a mocked external service’s callback response. You can access ExternalServiceTest through `Test.getExternalService()`


## ExternalServiceTest Methods

An instance of the ExternalServiceTest method is used when the test class triggers a mocked external service’s callback response. You can access ExternalServiceTest through `Test.getExternalService()`

The following are methods for `ExternalServiceTest`.

-   **[sendCallback(request)](#sendcallbackrequest)**  


    Sends the HTTP request back as an external service asynchronous response.


### sendCallback(request)

Sends the HTTP request back as an external service asynchronous response.

#### Signature

`public System.HttpResponse sendCallback(System.HttpRequest request)`



#### Parameters

-   **_request_**: Type: [System.HttpRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/httprequest/apex-classes-restful-http-httprequest.md#httprequest-methods)

#### Return Value

Type: [System.HttpResponse](https://developer.salesforce.com/docs/platform/apex-ref/references/httpresponse/apex-classes-restful-http-httpresponse.md#httpresponse-methods)

