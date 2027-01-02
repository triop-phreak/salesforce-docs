---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 74686026a5e0d0fb239fd18b4f5fef6f8c985104b97912a6f5cdd01d36b58a75
title: How Bulk API Works
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-asynch/guides/api-asynch/api-asynch-introduction-how-bulk-api-works.md
canonical_url: https://developer.salesforce.com/docs/platform/api-asynch/guide/api-asynch-introduction-how-bulk-api-works.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e3b8e6acbc62744c5468778e1e98d8866ba17b5f8d64181d5df75a5f9709ab25
products:
  - Salesforce Platform
---

# How Bulk API Works

You process a set of records by creating a job that contains one or more batches.

The job specifies which object is being processed and what type of operation is being used. A batch is a set of records sent to the server in an HTTP POST request. Each batch is processed independently by the server, not necessarily in the order it’s received. Batches can be processed in parallel. It's up to the client to decide how to divide the entire data set into a suitable number of batches.

A job is represented by the JobInfo resource. This resource is used to create a new job, get status for an existing job, and change status for a job. A batch is created by submitting a CSV, XML, or JSON representation of a set of records and any references to binary attachments in an HTTP POST request. When created, the status of a batch is represented by a BatchInfo resource. When a batch is complete, the result for each record is available in a result set resource.

Processing data typically consists of these steps.

1.  Create a new job that specifies the object and action.
2.  Send data to the server in a number of batches.
3.  After all data has been submitted, close the job. When closed, no more batches can be sent as part of the job.

    If using PK chunking, don't close the job until after you retrieve the results from all of the batches.

4.  Check status of all batches at a reasonable interval. Each status check returns the state of each batch.
5.  When all batches have completed or failed, retrieve the result for each batch.
6.  Match the result sets with the original data set to determine which records failed and succeeded, and take appropriate action.

You can abort the job at any point in this process. Aborting a job has the effect of preventing any unprocessed batches from being processed. It doesn't undo the effects of batches already processed.

