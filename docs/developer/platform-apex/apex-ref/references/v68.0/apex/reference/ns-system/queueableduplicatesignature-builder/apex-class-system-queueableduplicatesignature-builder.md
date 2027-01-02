---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c5e154c7d33d7dbee084cac988adfd67754538f02d2e7c7b44b3e3d276a9a4e0
title: QueueableDuplicateSignature.Builder Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-system/queueableduplicatesignature-builder/apex-class-system-queueableduplicatesignature-builder.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-system-queueableduplicatesignature-builder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 31cf8de7b60d4668bed964941723cbae46886830ea904277729294096bb4e744
products:
  - Salesforce Platform
---

# QueueableDuplicateSignature.Builder Class

Build a unique signature for your queueable job using this inner builder class. The `build()` class method builds a `QueueableDuplicateSignature` object, with input from the `addId()`, `addInteger()`, and `addString()` methods. Use the `DuplicateSignature` property in the `AsyncOptions` class to store the queueable job signature. Enqueue your job by using the `System.enqueueJob()` with the `AsyncOptions` parameter.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

## Examples

This example builds the async job signature with UserId and the string `MyQueueable`.


```apex
AsyncOptions options = new AsyncOptions();
options.DuplicateSignature = new System.QueueableDuplicateSignature.Builder()
                                .addId(UserInfo.getUserId())
                                .addString('MyQueueable')
                                .build();
try {
    System.enqueueJob(new MyQueueable(), options);
} catch (DuplicateMessageException ex) {
    //Exception is thrown if there is already an enqueued job with the same signature
    Assert.areEqual('Attempt to enqueue job with duplicate queueable signature',
        ex.getMessage());
}
```

This example builds the async job signature using ApexClass Id and the hash value of an sObject.


```apex
AsyncOptions options = new AsyncOptions();
options.DuplicateSignature = new QueueableDuplicateSignature.Builder()
                                .addInteger(System.hashCode(someAccount))
                                .addId([SELECT Id FROM ApexClass 
                                     WHERE Name='MyQueueable' WITH USER_MODE].Id)
                                .build();
System.enqueueJob(new MyQueueable(), options);
```

-   **[QueueableDuplicateSignature.Builder Methods](#queueableduplicatesignaturebuilder-methods)**  


**See Also**  


-   [*Apex Developer Guide*: Detecting Duplicate Queueable Jobs](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-dedupe-queueable.html)

## QueueableDuplicateSignature.Builder Methods

The following are methods for `QueueableDuplicateSignature.Builder`.

-   **[addId(inputId)](#addidinputid)**  


    Adds an ID to build a unique signature for a queueable job. You can then enqueue the job by using the signature as the `AsyncOptions` parameter to `System.enqueueJob()`.

-   **[addInteger(inputInteger)](#addintegerinputinteger)**  


    Adds an integer to build a unique signature for a queueable job. You can then enqueue the job by using the signature as the `AsyncOptions` parameter to `System.enqueueJob()`.

-   **[addString(inputString)](#addstringinputstring)**  


    Adds a string to build a unique signature for a queueable job. You can then enqueue the job by using the signature as the `AsyncOptions` parameter to `System.enqueueJob()`.

-   **[build()](#build)**  


    Builds a unique signature for a queueable job. You can then enqueue the job by using the signature as the `AsyncOptions` parameter to `System.enqueueJob()`.

-   **[getMaxSize()](#getmaxsize)**  


    Gets the maximum size of the queueable job signature in bytes.

-   **[getRemainingSize()](#getremainingsize)**  


    Gets the remaining size of the queueable job signature in bytes, after subtracting what is already used by the signature from the maximum allowed number.

-   **[getSize()](#getsize)**  


    Gets the size of the queueable job signature in bytes.


### `addId(inputId)`

Adds an ID to build a unique signature for a queueable job. You can then enqueue the job by using the signature as the `AsyncOptions` parameter to `System.enqueueJob()`.

#### Signature

`public System.QueueableDuplicateSignature.Builder addId(Id id)`



#### Parameters

-   **_inputId_**: Type: [Id](https://developer.salesforce.com/docs/platform/apex-ref/references/id/apex-methods-system-id.md#id-class)

#### Return Value

Type: [QueueableDuplicateSignature.Builder](#queueableduplicatesignaturebuilder-class)

### `addInteger(inputInteger)`

Adds an integer to build a unique signature for a queueable job. You can then enqueue the job by using the signature as the `AsyncOptions` parameter to `System.enqueueJob()`.

#### Signature

`public System.QueueableDuplicateSignature.Builder addInteger(Integer i)`



#### Parameters

-   **_inputInteger_**: Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

#### Return Value

Type: [QueueableDuplicateSignature.Builder](#queueableduplicatesignaturebuilder-class)

### `addString(inputString)`

Adds a string to build a unique signature for a queueable job. You can then enqueue the job by using the signature as the `AsyncOptions` parameter to `System.enqueueJob()`.

#### Signature

`public System.QueueableDuplicateSignature.Builder addString(String s)`



#### Parameters

-   **_inputString_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: [QueueableDuplicateSignature.Builder](#queueableduplicatesignaturebuilder-class)

### `build()`

Builds a unique signature for a queueable job. You can then enqueue the job by using the signature as the `AsyncOptions` parameter to `System.enqueueJob()`.

#### Signature

`public System.QueueableDuplicateSignature build()`



#### Return Value

Type: [QueueableDuplicateSignature Class](https://developer.salesforce.com/docs/platform/apex-ref/references/queueableduplicatesignature/apex-class-system-queueableduplicatesignature.md#queueableduplicatesignature-class)

### `getMaxSize()`

Gets the maximum size of the queueable job signature in bytes.

#### Signature

`public Integer getMaxSize()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

### `getRemainingSize()`

Gets the remaining size of the queueable job signature in bytes, after subtracting what is already used by the signature from the maximum allowed number.

#### Signature

`public Integer getRemainingSize()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

### `getSize()`

Gets the size of the queueable job signature in bytes.

#### Signature

`public Integer getSize()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

