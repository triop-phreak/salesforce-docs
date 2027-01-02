---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a768558358f242f34ea38114c12d6679d67150c8cfa8d01f60d91d3ff1425549
title: Continuation Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-system/continuation/apex-class-system-continuation.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-system-continuation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ddcdd7db8ce9431251279a6e8a9d7f5bb034f17d78e3440f6f1f28ff40ce4485
products:
  - Salesforce Platform
---

# Continuation Class

Use the `Continuation` class to make callouts asynchronously to a SOAP or REST Web service.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

## Example

For a code example, see [Make Long-Running Callouts from a Visualforce Page](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-continuation-overview.html).

-   **[Continuation Constructors](#continuation-constructors)**  

-   **[Continuation Properties](#continuation-properties)**  

-   **[Continuation Methods](#continuation-methods)**  


## Continuation Constructors

The following are constructors for `Continuation`.

-   **[Continuation(timeout)](#continuationtimeout)**  


    Creates an instance of the `Continuation` class by using the specified timeout in seconds. The timeout maximum is 120 seconds.


### Continuation(timeout)

Creates an instance of the `Continuation` class by using the specified timeout in seconds. The timeout maximum is 120 seconds.

#### Signature

`public Continuation(Integer timeout)`



#### Parameters

-   **_timeout_**:

    Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

    The timeout for this continuation in seconds.


## Continuation Properties

The following are properties for `Continuation`.

-   **[continuationMethod](#continuationmethod)**  


    The name of the callback method that is called after the callout response returns.

-   **[timeout](#timeout)**  


    The timeout of the continuation in seconds. Maximum: 120 seconds.

-   **[state](#state)**  


    Data that is stored in this continuation and that can be retrieved after the callout is finished and the callback method is invoked.


### continuationMethod

The name of the callback method that is called after the callout response returns.

#### Signature

`public String continuationMethod {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Usage

**note:** If the `continuationMethod` property is not set for a Continuation, the same action method that made the asynchronous callout is called again when the callout response returns.

### timeout

The timeout of the continuation in seconds. Maximum: 120 seconds.

#### Signature

`public Integer timeout {get; set;}`



#### Property Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

### state

Data that is stored in this continuation and that can be retrieved after the callout is finished and the callback method is invoked.

#### Signature

`public Object state {get; set;}`



#### Property Value

Type: Object

#### Example

This example shows how to save state information for a continuation in a controller.


```apex
// Declare inner class to hold state info
private with sharing class StateInfo {
    String msg { get; set; }
    List<String> urls  { get; set; }
    StateInfo(String msg, List<String> urls) {
        this.msg = msg;
        this.urls = urls;
    }
}

// Then in the action method, set state for the continuation
continuationInstance.state = new StateInfo('Some state data', urls);
```

## Continuation Methods

The following are methods for `Continuation`.

-   **[addHttpRequest(request)](#addhttprequestrequest)**  


    Adds the HTTP request for the callout that is associated with this continuation.

-   **[getRequests()](#getrequests)**  


    Returns all labels and requests that are associated with this continuation as key-value pairs.

-   **[getResponse(requestLabel)](#getresponserequestlabel)**  


    Returns the response for the request that corresponds to the specified label.


### addHttpRequest(request)

Adds the HTTP request for the callout that is associated with this continuation.

#### Signature

`public String addHttpRequest(System.HttpRequest request)`



#### Parameters

-   **_request_**:

    Type: [HttpRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/httprequest/apex-classes-restful-http-httprequest.md#httprequest-class)

    The HTTP request to be sent to the external service by this continuation.


#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

A unique label that identifies the HTTP request that is associated with this continuation. This label is used in the map that [getRequests()](#getrequests) returns to identify individual requests in a continuation.

#### Usage

You can add up tothree requests to a continuation.

**note:** The timeout that is set in each passed-in request is ignored. Only the global timeout maximum of 120 seconds applies for a continuation.

### getRequests()

Returns all labels and requests that are associated with this continuation as key-value pairs.

#### Signature

`public Map<String,System.HttpRequest> getRequests()`



#### Return Value

Type: Map\<String,HttpRequest>

A map of all requests that are associated with this continuation. The map key is the request label, and the map value is the corresponding HTTP request.

### getResponse(requestLabel)

Returns the response for the request that corresponds to the specified label.

#### Signature

`public static HttpResponse getResponse(String requestLabel)`



#### Parameters

-   **_requestLabel_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

    The request label to get the response for.


#### Return Value

Type: [HttpResponse](https://developer.salesforce.com/docs/platform/apex-ref/references/httpresponse/apex-classes-restful-http-httpresponse.md#httpresponse-class)

#### Usage

The status code is returned in the HttpResponse object and can be obtained by calling `getStatusCode()` on the response. A status code of `200` indicates that the request was successful. Other status code values indicate the type of problem that was encountered.

**Sample of Error Status Codes**

When a problem occurs with the response, some possible status code values are:

-   `2000`: The timeout was reached, and the server didn’t get a chance to respond.
-   `2001`: There was a connection failure.
-   `2002`: Exceptions occurred.
-   `2003`: The response hasn’t arrived (which also means that the Apex asynchronous callout framework hasn’t resumed).
-   `2004`: The response size is too large (greater than 1 MB).

