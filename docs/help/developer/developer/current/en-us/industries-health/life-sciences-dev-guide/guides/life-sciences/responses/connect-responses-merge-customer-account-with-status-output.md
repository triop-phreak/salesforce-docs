---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0238dfd56856a46e93961ac522bfeb229e46c86aeda66ac91b648398981c3cb1
title: Merge Customer Account with Status Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/responses/connect-responses-merge-customer-account-with-status-output.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-merge-customer-account-with-status-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 351fd7bf98cd689cd67e90f81b3e254fabb8c697eb0a6437684d6c5ccb540efd
products:
  - Life Sciences
---

# Merge Customer Account with Status Output

The response body for the merge customer account with status request.

## JSON example


```nolang
{
  "code": "",
  "success": true,
  "message": "",
  "jobId": "01pxx000001T7QxxAK",
  "accepted": [
    "a3Lxx000000MbzxxAC",
    "a3Lxx000000MbzxxBC"
  ],
  "rejected": [
    {
      "winningId": "001xx00001STZUxxTR",
      "winningExternalIdField": null,
      "losingId": "001xx00001SYtgxxUI",
      "losingExternalIdField": null,
      "errorMessage": "Unable to find the Account with salesforce id 001xx00001STZVxxAS."
    }
  ]
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`code`|String|A code that represents the status of the operation.|Small, 65.0|65.0|
|`success`|Boolean|Indicates whether the operation was successful.|Small, 65.0|65.0|
|`message`|String|A message related to the status of the operation.|Small, 65.0|65.0|
|`jobId`|String|ID of the asynchronous job created to process the requests.|Small, 65.0|65.0|
|`accepted`|String[]|A list of the Consolidated Account IDs for which the merge request was successfully accepted for processing.|Small, 65.0|65.0|
|`rejected`|[RejectedMergeRequest](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-response-rejected-merge-request-representation.md)[]|A list of merge requests that were rejected due to invalid input.| |65.0|

