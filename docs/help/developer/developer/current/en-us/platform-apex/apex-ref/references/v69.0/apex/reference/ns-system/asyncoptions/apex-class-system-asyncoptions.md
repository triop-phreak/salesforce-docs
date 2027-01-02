---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f9bf0b6f6bba0cbd52ca723b3a5eeff862d34a30fa86f857949d8afbeeda958c
title: AsyncOptions Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-system/asyncoptions/apex-class-system-asyncoptions.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-system-asyncoptions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 01507f6bedda8621bf02d2575c7931c5dae27f3151920b552eb32ff307e76dd5
products:
  - Salesforce Platform
---

# AsyncOptions Class

Contains maximum stack depths for queueable transactions and the minimum queueable delay in minutes. Passed as parameter to the `System.enqueueJob()` method to define a unique queueable job signature, the maximum stack depth for queueable transactions and the minimum queueable delay in minutes.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

-   **[AsyncOptions Properties](#asyncoptions-properties)**  


**See Also**  


-   [*Apex Developer Guide*: Queueable Apex](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-queueing-jobs.html)
-   [*Apex Developer Guide*: Detecting Duplicate Queueable Jobs](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-dedupe-queueable.html)

## AsyncOptions Properties

The following are properties for `AsyncOptions`.

-   **[DuplicateSignature](#duplicatesignature)**  


    A unique signature for a Queueable job.

-   **[MaximumQueueableStackDepth](#maximumqueueablestackdepth)**  


    Maximum stack depth for queueable transactions.

-   **[MinimumQueueableDelayInMinutes](#minimumqueueabledelayinminutes)**  


    Minimum queueable delay for queueable transactions.


### `DuplicateSignature`

A unique signature for a Queueable job.

#### Signature

`public System.QueueableDuplicateSignature DuplicateSignature {get; set;}`



#### Property Value

Type: [QueueableDuplicateSignature Class](https://developer.salesforce.com/docs/platform/apex-ref/references/queueableduplicatesignature/apex-class-system-queueableduplicatesignature.md#queueableduplicatesignature-class)

### `MaximumQueueableStackDepth`

Maximum stack depth for queueable transactions.

#### Signature

`public Integer MaximumQueueableStackDepth {get; set;}`



#### Property Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

### `MinimumQueueableDelayInMinutes`

Minimum queueable delay for queueable transactions.

#### Signature

`public Integer MinimumQueueableDelayInMinutes {get; set;}`



#### Property Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

