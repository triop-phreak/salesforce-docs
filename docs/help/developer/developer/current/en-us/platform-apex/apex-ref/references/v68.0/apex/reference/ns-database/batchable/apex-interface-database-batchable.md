---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5cc64092cb0942b1a31a275e2f67a8f40a558bd9b39de4483240e072b4fc515c
title: Batchable Interface
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-database/batchable/apex-interface-database-batchable.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-interface-database-batchable.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4cfbdb930a2abb1f3651f3276c8973e7b561d5c164ff50e5f7ff9f5c9189543f
products:
  - Salesforce Platform
---

# Batchable Interface

The class that implements this interface can be executed as a batch Apex job.

## Namespace

[Database](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-database.md)

**See Also**  


-   [*Apex Developer Guide*: Using Batch](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-batch-interface.html)

## Batchable Methods

The following are methods for `Batchable`.

-   **[execute(jobId, recordList)](#executejobid-recordlist)**  


    Gets invoked when the batch job executes and operates on one batch of records. Contains or calls the main execution logic for the batch job.

-   **[finish(jobId)](#finishjobid)**  


    Gets invoked when the batch job finishes. Place any clean up code in this method.

-   **[start(jobId)](#startjobid)**  


    Gets invoked when the batch job starts. Returns the record set as an iterable that will be batched for execution.

-   **[start(jobId)](#startjobid)**  


    Gets invoked when the batch job starts. Returns the record set as a QueryLocator object that will be batched for execution.


### execute(jobId, recordList)

Gets invoked when the batch job executes and operates on one batch of records. Contains or calls the main execution logic for the batch job.

#### Signature

`public Void execute(Database.BatchableContext jobId, List<sObject> recordList)`



#### Parameters

-   **_jobId_**: Type: [Database.BatchableContext](https://developer.salesforce.com/docs/platform/apex-ref/references/batchablecontext/apex-interface-database-batchablecontext.md#batchablecontext-interface) Contains the job ID.
-   **_recordList_**: Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[sObject](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/sobject/apex-methods-system-sobject.md#sobject-class)\> Contains the batch of records to process.

#### Return Value

Type: Void

### finish(jobId)

Gets invoked when the batch job finishes. Place any clean up code in this method.

#### Signature

`public Void finish(Database.BatchableContext jobId)`



#### Parameters

-   **_jobId_**: Type: [Database.BatchableContext](https://developer.salesforce.com/docs/platform/apex-ref/references/batchablecontext/apex-interface-database-batchablecontext.md#batchablecontext-interface) Contains the job ID.

#### Return Value

Type: Void

### start(jobId)

Gets invoked when the batch job starts. Returns the record set as an iterable that will be batched for execution.

#### Signature

`public System.Iterable start(Database.BatchableContext jobId)`



#### Parameters

-   **_jobId_**: Type: [Database.BatchableContext](https://developer.salesforce.com/docs/platform/apex-ref/references/batchablecontext/apex-interface-database-batchablecontext.md#batchablecontext-interface) Contains the job ID.

#### Return Value

Type: System.Iterable

### start(jobId)

Gets invoked when the batch job starts. Returns the record set as a QueryLocator object that will be batched for execution.

#### Signature

`public Database.QueryLocator start(Database.BatchableContext jobId)`



#### Parameters

-   **_jobId_**: Type: [Database.BatchableContext](https://developer.salesforce.com/docs/platform/apex-ref/references/batchablecontext/apex-interface-database-batchablecontext.md#batchablecontext-interface) Contains the job ID.

#### Return Value

Type: [Database.QueryLocator](https://developer.salesforce.com/docs/platform/apex-ref/references/querylocator/apex-methods-system-database-batch.md#querylocator-class)

