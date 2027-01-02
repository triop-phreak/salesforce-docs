---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 41d914b80e2bd680370e3bebab7f87c975d06a15ef79820d61a5c193651e7b70
title: PaymentsHttp Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-commercepayments/paymentshttp/apex-class-commercepayments-paymentshttp.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-commercepayments-paymentshttp.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 16d3a3197dfec0593f54c96e384211404c1f0acad198be063480d2993072abc6
products:
  - Salesforce Platform
---

# PaymentsHttp Class

Makes an HTTP request to start the interaction with the payment gateway.

## Namespace

[CommercePayments](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-commercepayments.md)

## Usage

You must specify the `CommercePayments` namespace when creating an instance of this class. The constructor of this class takes no arguments. For example:

`CommercePayments.PaymentsHttp payhttp = new CommercePayments.PaymentsHttp();`

-   **[PaymentsHttp Methods](#paymentshttp-methods)**  

-   **[PaymentsHttp Constructors](#paymentshttp-constructors)**  


## PaymentsHttp Methods

The following are methods for `PaymentsHttp`. All methods are instance methods.

-   **[send(Request)](#sendrequest)**  


    Sends an HttpRequest and returns the response.


### send(Request)

Sends an HttpRequest and returns the response.

#### Signature

`global HttpResponse send(HttpRequest request)`



#### Parameters

-   **_request_**:

    Type: [System.HttpRequest](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_classes_restful_http_httprequest.htm#apex_classes_restful_http_httprequest)


#### Return Value

Type: [System.HttpResponse](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_classes_restful_http_httpresponse.htm#apex_classes_restful_http_httpresponse)

## PaymentsHttp Constructors

The following are constructors for `PaymentsHttp`.

-   **[PaymentsHttp()](#paymentshttp)**  


    Initiates an HTTP request and response.


### PaymentsHttp()

Initiates an HTTP request and response.

#### Signature

`global PaymentsHttp()`

