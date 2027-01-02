---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0a6af5241b1b130a211d94542d8f604cd480854ab56963b3e130cfd4f23bbed4
title: FinalizerContext Interface
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-system/finalizercontext/apex-interface-system-finalizercontext.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-interface-system-finalizercontext.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7289a9031e6fc1840a05e027459c7e8f4169d5b7bee353d9cb7d5730b321e130
products:
  - Salesforce Platform
---

# FinalizerContext Interface

Represents the parameter type of the `execute` method in a class that implements the Finalizer interface. This interface is implemented internally by Apex. The System.FinalizerContext interface contains four methods: `getAsyncApexJobId`, `getRequestId`, `getResult`, and `getException`. An instance of `System.FinalizerContext` is injected by the Apex runtime engine as an argument to the `Finalizer.execute` method.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

-   **[FinalizerContext Methods](#finalizercontext-methods)**  


## FinalizerContext Methods

The following are methods for `FinalizerContext`.

-   **[getAsyncApexJobId()](#getasyncapexjobid)**  


    Returns the ID of the Queueable job for which this finalizer is defined.

-   **[getException()](#getexception)**  


    Returns the exception with which the Queueable job failed when `getResult` is `UNHANDLED_EXCEPTION`, null otherwise.

-   **[getRequestId()](#getrequestid)**  


    Returns the request ID that can be correlated with Event Monitoring logs. To correlate the request with the AsyncApexJob table, use the `getAsyncApexJobId` method instead. The Queueable job and the Finalizer execution share the same request ID.

-   **[getResult()](#getresult)**  


    Returns the `System.ParentJobResult` enum, which represents the result of the parent asynchronous Apex Queueable job to which the finalizer is attached. The enum takes these values: `SUCCESS`, `UNHANDLED_EXCEPTION`.


### `getAsyncApexJobId()`

Returns the ID of the Queueable job for which this finalizer is defined.

#### Signature

`public Id getAsyncApexJobId()`



#### Return Value

Type: [Id](https://developer.salesforce.com/docs/platform/apex-ref/references/id/apex-methods-system-id.md#id-class)

### `getException()`

Returns the exception with which the Queueable job failed when `getResult` is `UNHANDLED_EXCEPTION`, null otherwise.

#### Signature

`public Exception getException()`



#### Return Value

Type: Exception

### `getRequestId()`

Returns the request ID that can be correlated with Event Monitoring logs. To correlate the request with the AsyncApexJob table, use the `getAsyncApexJobId` method instead. The Queueable job and the Finalizer execution share the same request ID.

#### Signature

`public String getRequestId()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

### `getResult()`

Returns the `System.ParentJobResult` enum, which represents the result of the parent asynchronous Apex Queueable job to which the finalizer is attached. The enum takes these values: `SUCCESS`, `UNHANDLED_EXCEPTION`.

#### Signature

`public System.ParentJobResult getResult()`



#### Return Value

Type: [System.ParentJobResult](https://developer.salesforce.com/docs/platform/apex-ref/references/parentjobresult/apex-enum-system-parentjobresult.md)

