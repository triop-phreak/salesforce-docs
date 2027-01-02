---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 05fc7bb882930b4701fc5be654d525a5761f074ee8d04bafa6a2ca2e931855a7
title: AsyncInfo Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-system/asyncinfo/apex-class-system-asyncinfo.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-system-asyncinfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8a3e5355a4e562f65070f0001a9575232a968f2ce801c91fda696841abc40761
products:
  - Salesforce Platform
---

# AsyncInfo Class

Provides methods to get the current stack depth, maximum stack depth, and the minimum queueable delay for Queueable transactions, and to determine if maximum stack depth is set.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

-   **[AsyncInfo Methods](#asyncinfo-methods)**  


## AsyncInfo Methods

The following are methods for `AsyncInfo`.

-   **[getCurrentQueueableStackDepth()](#getcurrentqueueablestackdepth)**  


    Get the current queueable stack depth for queueable transactions.

-   **[getMaximumQueueableStackDepth()](#getmaximumqueueablestackdepth)**  


    Get the maximum queueable stack depth for queueable transactions.

-   **[getMinimumQueueableDelayInMinutes()](#getminimumqueueabledelayinminutes)**  


    Get the minimum queueable delay for queueable transactions (in minutes).

-   **[hasMaxStackDepth()](#hasmaxstackdepth)**  


    Determine if maximum stack depth is set for your queueable requests.


### `getCurrentQueueableStackDepth()`

Get the current queueable stack depth for queueable transactions.

#### Signature

`public static Integer getCurrentQueueableStackDepth()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

### `getMaximumQueueableStackDepth()`

Get the maximum queueable stack depth for queueable transactions.

#### Signature

`public static Integer getMaximumQueueableStackDepth()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

### `getMinimumQueueableDelayInMinutes()`

Get the minimum queueable delay for queueable transactions (in minutes).

#### Signature

`public static Integer getMinimumQueueableDelayInMinutes()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

Returns null if no delay is defined.

### `hasMaxStackDepth()`

Determine if maximum stack depth is set for your queueable requests.

#### Signature

`public static Boolean hasMaxStackDepth()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

