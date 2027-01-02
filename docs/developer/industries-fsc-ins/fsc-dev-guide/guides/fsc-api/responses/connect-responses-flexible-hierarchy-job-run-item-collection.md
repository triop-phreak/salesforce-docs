---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7ec7212ad32774830b9d8e3e480faf2ed5e3c4f1ed7652fb04a151f94c931209
title: Flexible Hierarchy Job Run Items Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-flexible-hierarchy-job-run-item-collection.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-job-run-item-collection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dd2eb6af9627a1ab21b52908a6cf8f381765e3ce33c018269e6f68b39bf3d593
products:
  - Financial Services
---

# Flexible Hierarchy Job Run Items Response

Output representation of the paginated list of job run items that are associated with a flexible hierarchy job run.

## JSON Example


```nolang
{
  "hasMoreJobRunItems": false,
  "jobRunItemCount": 2,
  "jobRunItemTotalCount": 2,
  "jobRunItems": [
    {
      "id": "1qOxx0000004ITMAA2",
      "name": "FHJRI-00000001",
      "flexibleHierarchyId": "a0Xxx0000004FH1EAM",
      "flexibleHierarchyName": "Test FH",
      "rootRecord": "001xx000003GZ39AAG",
      "rootRecordName": "Test Root",
      "rootRecordObject": "Account",
      "status": "Success",
      "errorMessage": null
    },
    {
      "id": "1qOxx0000004ITNAA2",
      "name": "FHJRI-00000002",
      "flexibleHierarchyId": null,
      "flexibleHierarchyName": null,
      "rootRecord": "001xx000003GZ40AAH",
      "rootRecordName": "Test Root 2",
      "rootRecordObject": "Account",
      "status": "Failed",
      "errorMessage": "The root filter did not match this record."
    }
  ],
  "responseStatus": {
    "statusCode": 200,
    "message": "Job run items retrieved."
  }
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`hasMoreJobRunItems`|Boolean|Indicates whether more job run items exist beyond the current page (`true`) or not (`false`).|Big, 68.0|68.0|
|`jobRunItemCount`|Integer|Number of job run items that are returned in the current page.|Big, 68.0|68.0|
|`jobRunItemTotalCount`|Integer|Total number of job run items that are associated with the specified parent job run.|Big, 68.0|68.0|
|`jobRunItems`|[Flexible Hierarchy Job Run Item Details](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-job-run-item-list-item.md)[]|List of job run items, including their details, that are associated with the parent job run.|Big, 68.0|68.0|
|`responseStatus`|[Flexible Hierarchy Status](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-status.md)|Status code and message for the API request.|Big, 68.0|68.0|

