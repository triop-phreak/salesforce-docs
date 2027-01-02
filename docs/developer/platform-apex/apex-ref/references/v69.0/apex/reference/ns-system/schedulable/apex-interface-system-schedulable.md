---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5b942e75275cd315118da3958175e75d586047363ceb69af198b01a80490feae
title: Schedulable Interface
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-system/schedulable/apex-interface-system-schedulable.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-interface-system-schedulable.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 404e37262c415be57986f2b757a7b85acc697660b150150dc0d5309dedf21a12
products:
  - Salesforce Platform
---

# Schedulable Interface

The class that implements this interface can be scheduled to run at different intervals.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

**See Also**  


-   [*Apex Developer Guide*: Scheduler](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-scheduler.html)

## Schedulable Methods

The following are methods for `Schedulable`.

-   **[execute(context)](#executecontext)**  


    Executes the scheduled Apex job.


### execute(context)

Executes the scheduled Apex job.

#### Signature

`public Void execute(SchedulableContext context)`



#### Parameters

-   **_context_**: Type: [System.SchedulableContext](https://developer.salesforce.com/docs/platform/apex-ref/references/schedulablecontext/apex-interface-system-schedulablecontext.md#schedulablecontext-interface) Contains the job ID.

#### Return Value

Type: Void

