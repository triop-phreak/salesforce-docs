---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9d0fa7b5e8b5a605417a44f09371a30940a17600e50d649c10fdce7a41104bf9
title: SchedulableContext Interface
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-system/schedulablecontext/apex-interface-system-schedulablecontext.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-interface-system-schedulablecontext.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 391f3a37f6dccaeddef2c255c7153ecb9e7bd14b06fa95e9ee51b9341fcf508d
products:
  - Salesforce Platform
---

# SchedulableContext Interface

Represents the parameter type of a method in a class that implements the `Schedulable` interface and contains the scheduled job ID. This interface is implemented internally by Apex.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

**See Also**  


-   [Schedulable Interface](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/schedulable/apex-interface-system-schedulable.md)

## SchedulableContext Methods

The following are methods for `SchedulableContext`.

-   **[getTriggerId()](#gettriggerid)**  


    Returns the ID of the CronTrigger scheduled job.


### getTriggerId()

Returns the ID of the CronTrigger scheduled job.

#### Signature

`public Id getTriggerId()`



#### Return Value

Type: [ID](https://developer.salesforce.com/docs/platform/apex-ref/references/id/apex-methods-system-id.md#id-class)

