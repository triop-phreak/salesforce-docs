---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 38a11a30d35b168d17a3f86749a8265a69c1462a0fc82ae30d1d00b0c7c7c3e9
title: Finalizer Interface
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-system/finalizer/apex-interface-system-finalizer.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-interface-system-finalizer.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 173ba3d9f6c929d2142b02a2877dbbc380575788264cdecbc60c004e824b9d6a
products:
  - Salesforce Platform
---

# Finalizer Interface

Use this interface to attach actions that are executed at the end of asynchronous Queueable job executions. A specific use case is to design recovery actions when a Queueable job fails.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

## Usage

The `execute` method is called on the provided `Finalizer` instance for every enqueued job that has an attached finalizer. Within the `execute` method, you can define the actions to be taken at the end of the Queueable job. An instance of `System.FinalizerContext` is injected by the Apex runtime engine as an argument to the `execute` method.

-   **[Finalizer Methods](#finalizer-methods)**  

-   **[Finalizer Example Implementation](#finalizer-example-implementation)**  


## Finalizer Methods

The following are methods for `Finalizer`.

-   **[execute(finalizerContext)](#executefinalizercontext)**  


    The `execute` method is called on the provided `Finalizer` instance for every enqueued job that has an attached finalizer. Within the `execute` method, you can define the actions to be taken at the end of the Queueable job.


### `execute(finalizerContext)`

The `execute` method is called on the provided `Finalizer` instance for every enqueued job that has an attached finalizer. Within the `execute` method, you can define the actions to be taken at the end of the Queueable job.

#### Signature

`public void execute(System.FinalizerContext finalizerContext)`



#### Parameters

-   **_finalizerContext_**: Type: [FinalizerContext Interface](https://developer.salesforce.com/docs/platform/apex-ref/references/finalizercontext/apex-interface-system-finalizercontext.md#finalizercontext-interface)

#### Return Value

Type: void

## Finalizer Example Implementation

For a sample implementation of the `System.Finalizer` interface, see the Logging Finalizer Example in [Transaction Finalizers](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-transaction-finalizers.html).

