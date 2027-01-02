---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a4e27af7d8a877b76bbcca9e5d2b23a0198d89ef539dc1af0ecfede318b48365
title: Request Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-system/request/apex-class-system-request.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-system-request.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 712fb19c53cfd976f1924b672f3bd65e325292c4518468d63cc29844fdf5f76e
products:
  - Salesforce Platform
---

# Request Class

Contains methods to obtain the request ID and Quiddity value of the current Salesforce request.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

## Usage

Use the Request class to detect the current Apex context at runtime. The methods in the Request class obtain a unique request ID and the Quiddity value that represent the current Apex execution type. These values can also be used to correlate with debug and event logs.

-   The request ID represents an individual transaction, but may not be universally unique. The request ID is present in the debug logs that are triggered by the request.
-   The request ID and Quiddity values are the same as in the event log files of the Apex Execution event type used in Event Monitoring.

## Example

This example code shows how to obtain current Apex code context by retrieving the request ID and Quiddity value of the current request.


```apex
//Get info about the current request
Request reqInfo = Request.getCurrent();

//Get the identifier for this request, which is universally unique
//Same as REQUEST_ID in event monitoring
String currentRequestId = reqInfo.getRequestId();

//Enum representing how Apex is running. e.g. BULK_API vs LIGHTNING
Quiddity currentType = reqInfo.getQuiddity();
//Use this with a switch statement,
//instead of checking System.isFuture() || System.isQueueable() || ...
```

-   **[Request Methods](#request-methods)**  


## Request Methods

The following are methods for `Request`.

-   **[getCurrent()](#getcurrent)**  


    Returns the current Request object that contains the request ID and Quiddity value.

-   **[getQuiddity()](#getquiddity)**  


    Returns the Quiddity value of the current Request object.

-   **[getRequestId()](#getrequestid)**  


    Returns the request ID of the current Request object.


### getCurrent()

Returns the current Request object that contains the request ID and Quiddity value.

#### Signature

`public static System.Request getCurrent()`



#### Return Value

Type: [System.Request](#request-class)

### getQuiddity()

Returns the Quiddity value of the current Request object.

#### Signature

`public System.Quiddity getQuiddity()`



#### Return Value

Type: [System.Quiddity](https://developer.salesforce.com/docs/platform/apex-ref/references/quiddity/apex-enum-system-quiddity.md)

Uses the values from the Quiddity enum. This value identifies the type of execution event associated with the current request.

### getRequestId()

Returns the request ID of the current Request object.

#### Signature

`public String getRequestId()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

