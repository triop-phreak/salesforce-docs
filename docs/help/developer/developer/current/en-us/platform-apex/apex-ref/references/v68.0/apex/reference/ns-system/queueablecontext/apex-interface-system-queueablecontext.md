---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1759f6c395a11d70d7163620fabd90807c804f9209d2e3d06fa9f515082c70f4
title: QueueableContext Interface
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-system/queueablecontext/apex-interface-system-queueablecontext.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-interface-system-queueablecontext.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9d7f14115fbe2d272045d8800d3507a68152158f52443ddbf477c908dae2afa7
products:
  - Salesforce Platform
---

# QueueableContext Interface

Represents the parameter type of the `execute()` method in a class that implements the `Queueable` interface and contains the job ID. This interface is implemented internally by Apex.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

## QueueableContext Methods

The following are methods for `QueueableContext`.

-   **[getJobId()](#getjobid)**  


    Returns the ID of the submitted job that uses the `Queueable` interface.


### getJobId()

Returns the ID of the submitted job that uses the `Queueable` interface.

#### Signature

`public ID getJobId()`



#### Return Value

Type: [ID](https://developer.salesforce.com/docs/platform/apex-ref/references/id/apex-methods-system-id.md#id-class)

The ID of the submitted job.

**See Also**  


-   [*Apex Developer Guide*: Queueable Apex](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-queueing-jobs.html)

