---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5aa41de2a3d74bf203985775555c107705d399b2dd8037abc89d2530f3cdd1f1
title: Complaint Management Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-complaint-mgmt-output.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-complaint-mgmt-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9f9787502be4b2309edbaf361ab99a58b3099f6d5fd89629361077ee20a78fa8
products:
  - Financial Services
---

# Complaint Management Output

Output representation of the created public complaint.

## JSON Example


```nolang
{
   "caseId":"500RO000002QBFLYA4",
   "caseNumber":"00001762",
   "publicComplaintId":"PC-0000000250"
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`caseId`|String|ID of the case associated with the created complaint.|Big, 58.0|58.0|
|`caseNumber`|String|Case number associated with the created complaint.|Big, 58.0|58.0|
|`publicComplaintId`|String|ID of the created public complaint.|Big, 58.0|58.0|

