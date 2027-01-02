---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1a48a9caad6b6258b42a1a436150e92933f4d92e918d358543d71a13baa775ae
title: Flexible Hierarchy Job Run Item Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-flexible-hierarchy-job-run-item.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-job-run-item.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eb6908f984412e551c5ba03362d0474f90c17287fdd218663452642ec216c728
products:
  - Financial Services
---

# Flexible Hierarchy Job Run Item Response

Details of a single flexible hierarchy job run item, including processing status, the parent job run, and the related hierarchy and root record.

## JSON Example


```nolang
{
  "id": "1qOxx0000004ITMAA2",
  "name": "FHJRI-00000042",
  "flexHierJobRunId": "1qGRG00000001AMA2",
  "flexHierJobRunName": "FHJR-00000042",
  "flexibleHierarchyId": "a0Xxx0000004FH1EAM",
  "flexibleHierarchyName": "Test FH",
  "status": "Success",
  "errorMessage": null,
  "rootRecord": "001xx000003GZ39AAG",
  "rootRecordName": "Test Root",
  "rootRecordObject": "Account",
  "createdDate": "2026-07-09T12:34:56.000Z",
  "lastModifiedDate": "2026-07-09T12:38:00.000Z",
  "responseStatus": {
    "statusCode": 200,
    "message": "Job run item retrieved."
  }
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`createdDate`|String|Date and time when the job run item was created.|Big, 68.0|68.0|
|`errorMessage`|String|Error message describing the reason for failure.|Big, 68.0|68.0|
|`flexHierJobRunId`|String|ID of the parent job run that's associated with the job run item.|Big, 68.0|68.0|
|`flexHierJobRunName`|String|Name of the parent job run that's associated with the job run item.|Big, 68.0|68.0|
|`flexibleHierarchyId`|String|ID of the flexible hierarchy created or updated for the processed record, if available.|Big, 68.0|68.0|
|`flexibleHierarchyName`|String|Name of the flexible hierarchy that this job run item is associated with.|Big, 68.0|68.0|
|`id`|String|ID of the job run item.|Big, 68.0|68.0|
|`lastModifiedDate`|String|Last modified date of the job run item, as an ISO-8601 UTC timestamp.|Big, 68.0|68.0|
|`name`|String|System-generated name of the job run item. The name uses the auto-number pattern `FHJRI-{00000000}`.|Big, 68.0|68.0|
|`responseStatus`|[Flexible Hierarchy Status](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-status.md)|HTTP status code and a message for the request.|Big, 68.0|68.0|
|`rootRecord`|String|ID of the root record that this job run item processed.|Big, 68.0|68.0|
|`rootRecordName`|String|Name of the root record that this job run item belongs to.|Big, 68.0|68.0|
|`rootRecordObject`|String|API name of the root record object, if specified.|Big, 68.0|68.0|
|`status`|String|Current processing status of the job run item. Valid values are: `InProgress`, `Success`, and `Failed`.|Big, 68.0|68.0|

