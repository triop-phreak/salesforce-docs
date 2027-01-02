---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 604454a0df0bcb8b5057b82307185a4b0d6cab4b2c51a265ef463cd0f429fc40
title: Flexible Hierarchy Job Run Item Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-flexible-hierarchy-job-run-item-list-item.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-job-run-item-list-item.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 802c54c62d65fc24c1845c89a0f08782738f2ae9f9c0cf34ffcd6facb0f4cb4e
products:
  - Financial Services
---

# Flexible Hierarchy Job Run Item Details

Details of a job run item in a paginated list, including processing status, the related hierarchy, and the root record that the item processed.

## JSON Example


```nolang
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
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errorMessage`|String|Message describing the reason for failure.|Big, 68.0|68.0|
|`flexibleHierarchyId`|String|ID of the flexible hierarchy that's created or updated for the root record.|Big, 68.0|68.0|
|`flexibleHierarchyName`|String|Name of the flexible hierarchy that this job run item belongs to.|Big, 68.0|68.0|
|`id`|String|ID of the job run item.|Big, 68.0|68.0|
|`name`|String|System-generated name of the job run item. The name uses the auto-number pattern `FHJRI-{00000000}`.|Big, 68.0|68.0|
|`rootRecord`|String|ID of the root record that this job run item processed.|Big, 68.0|68.0|
|`rootRecordName`|String|Name of the root record that this job run item is associated with.|Big, 68.0|68.0|
|`rootRecordObject`|String|API name of the object that the root record ID belongs to.|Big, 68.0|68.0|
|`status`|String|Current processing status of the job run item. Valid values are: `InProgress`, `Success`, and `Failed`.|Big, 68.0|68.0|

