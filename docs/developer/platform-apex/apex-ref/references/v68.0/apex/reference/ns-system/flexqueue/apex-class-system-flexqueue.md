---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4d1b404d4aed5c8b9aaf01d76a53009cbf3a5f42d098473e57412fefdc364dcc
title: FlexQueue Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-system/flexqueue/apex-class-system-flexqueue.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-system-flexqueue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bfac80bfcb2c084614d725b026651fd41fc794db3a98a06cca5374138cbeaec1
products:
  - Salesforce Platform
---

# FlexQueue Class

Contains methods that reorder batch jobs in the Apex flex queue.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

## Usage

You can place up to 100 batch jobs in a holding status for future execution. When system resources become available, the jobs are taken from the top of the Apex flex queue and moved to the batch job queue. Up to five queued or active jobs can be processed simultaneously for each org. When a job is moved out of the flex queue for processing, its status changes from Holding to Queued. Queued jobs are executed when the system is ready to process new jobs.

Use this class’s methods to reorder your `Holding` jobs in the flex queue. As best practice and for safe usage, a `FlexQueue` reorder method must be the final statement in a transaction.

## Example

This example moves a job to the front of the flex queue so that it’s executed immediately. The job is moved by calling the `System.FlexQueue.moveJobToFront()` method with the high priority job ID as the parameter.


```apex

ID highPriorityJobId = Database.executeBatch(new HighPriorityBatchClass(), 200);
boolean jobMovedToFrontOfQueue = FlexQueue.moveJobToFront(highPriorityJobId);
```

-   **[FlexQueue Methods](#flexqueue-methods)**  


**See Also**  


-   [Monitoring the Apex Flex Queue](https://help.salesforce.com/HTViewHelpDoc?id=code_apex_flex_queue.htm)
-   [*Apex Developer Guide*: Using Batch Apex](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-batch-interface.html)

## FlexQueue Methods

The following are methods for `FlexQueue`.

-   **[moveAfterJob(jobToMoveId, jobInQueueId)](#moveafterjobjobtomoveid-jobinqueueid)**  


    Moves the job with the ID _jobToMoveId_ immediately after the job with the ID _jobInQueueId_ in the flex queue. You can move _jobToMoveId_ forward or backward in the queue. If either job isn’t in the queue, it throws an element-not-found exception. Returns `true` if the job is moved, or `false` if _jobToMoveId_ is already immediately after _jobInQueueId_, so no change is made.

-   **[moveBeforeJob(jobToMoveId, jobInQueueId)](#movebeforejobjobtomoveid-jobinqueueid)**  


    Moves the job with the ID _jobToMoveId_ immediately before the job with the ID _jobInQueueId_ in the flex queue. You can move _jobToMoveId_ forward or backward in the queue. If either job isn’t in the queue, it throws an element-not-found exception. Returns `true` if the job is moved, or `false` if _jobToMoveId_ is already immediately before _jobInQueueId_, so no change is made.

-   **[moveJobToEnd(jobId)](#movejobtoendjobid)**  


    Moves the specified job the end of the flex queue, to index position `(size - 1)`. All jobs after the job’s starting position move one spot forward. If the job isn’t in the queue, it throws an element-not-found exception. Returns `true` if the job is moved, or `false` if the job is already at the end of the queue, so no change is made.

-   **[moveJobToFront(jobId)](#movejobtofrontjobid)**  


    Moves the specified job to the front of the flex queue, to index position `0`. All other jobs move back one spot. If the job isn’t in the queue, it throws an element-not-found exception. Returns `true` if the job is moved, or `false` if the job is already at the front of the queue, so no change is made.


### moveAfterJob(jobToMoveId, jobInQueueId)

Moves the job with the ID _jobToMoveId_ immediately after the job with the ID _jobInQueueId_ in the flex queue. You can move _jobToMoveId_ forward or backward in the queue. If either job isn’t in the queue, it throws an element-not-found exception. Returns `true` if the job is moved, or `false` if _jobToMoveId_ is already immediately after _jobInQueueId_, so no change is made.

#### Signature

`public static Boolean moveAfterJob(Id jobToMoveId, Id jobInQueueId)`



#### Parameters

-   **_jobToMoveId_**: Type: [Id](https://developer.salesforce.com/docs/platform/apex-ref/references/id/apex-methods-system-id.md#id-class) The ID of the job to move.
-   **_jobInQueueId_**: Type: [Id](https://developer.salesforce.com/docs/platform/apex-ref/references/id/apex-methods-system-id.md#id-class) The ID of the job to move after.

#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

### moveBeforeJob(jobToMoveId, jobInQueueId)

Moves the job with the ID _jobToMoveId_ immediately before the job with the ID _jobInQueueId_ in the flex queue. You can move _jobToMoveId_ forward or backward in the queue. If either job isn’t in the queue, it throws an element-not-found exception. Returns `true` if the job is moved, or `false` if _jobToMoveId_ is already immediately before _jobInQueueId_, so no change is made.

#### Signature

`public static Boolean moveBeforeJob(Id jobToMoveId, Id jobInQueueId)`



#### Parameters

-   **_jobToMoveId_**: Type: [Id](https://developer.salesforce.com/docs/platform/apex-ref/references/id/apex-methods-system-id.md#id-class) The ID of the job to move.
-   **_jobInQueueId_**: Type: [Id](https://developer.salesforce.com/docs/platform/apex-ref/references/id/apex-methods-system-id.md#id-class) The ID of the job to use as a reference point.

#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

### moveJobToEnd(jobId)

Moves the specified job the end of the flex queue, to index position `(size - 1)`. All jobs after the job’s starting position move one spot forward. If the job isn’t in the queue, it throws an element-not-found exception. Returns `true` if the job is moved, or `false` if the job is already at the end of the queue, so no change is made.

#### Signature

`public static Boolean moveJobToEnd(Id jobId)`



#### Parameters

-   **_jobId_**: Type: [Id](https://developer.salesforce.com/docs/platform/apex-ref/references/id/apex-methods-system-id.md#id-class) The ID of the job to move.

#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

### moveJobToFront(jobId)

Moves the specified job to the front of the flex queue, to index position `0`. All other jobs move back one spot. If the job isn’t in the queue, it throws an element-not-found exception. Returns `true` if the job is moved, or `false` if the job is already at the front of the queue, so no change is made.

#### Signature

`public static Boolean moveJobToFront(Id jobId)`



#### Parameters

-   **_jobId_**: Type: [Id](https://developer.salesforce.com/docs/platform/apex-ref/references/id/apex-methods-system-id.md#id-class) The ID of the job to move.

#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

