---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9e44ba8141d7a04237f039ac1fd9c64cdf4dae0e93a9216e1664dfb52195a478
title: Batch Job Cancel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/batch/resources/connect-resources-batch-job-cancel.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-batch-job-cancel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bc0399f9ac7eb04a7fdba52f7c6bdb01deb96065d0d98daa760497eaeaf44ec6
products:
  - Industry Solutions
---

# Batch Job Cancel

Cancel a batch job of type data processing engine (calc job) and batch management. A batch job with only the status Submitted or In Progress can be canceled.

## Special Access Rules

To know the permissions needed to access this resource, See [User Permissions for Data Processing Engine](https://help.salesforce.com/s/articleView?id=ind.dpe_setup.htm) or [User Permissions for Batch Management](https://help.salesforce.com/s/articleView?id=ind.concept_batch_management_editions.htm).

## Resource



```nolang
/connect/batch-job/{batchJobId}/cancel-job
```

The {batchJobId} parameter is the ID of the batch job.

## Resource Example



```nolang
/connect/batch-job/0mdxx00000000fxAAA/cancel-job
```

## Available Version

52.0

## Requires Chatter

No

## HTTP Methods

POST

**note:** POST doesn’t take request parameters or a request body.

## Response Body for POST

Returns HTTP 201 on success.

See [Batch Job Cancel Output](https://developer.salesforce.com/docs/industries/industries-common-dev/responses/connect-responses-batch-job-cancel.md) for HTTP code descriptions that are unique to this resource in case of failure of the batch job cancel request.
