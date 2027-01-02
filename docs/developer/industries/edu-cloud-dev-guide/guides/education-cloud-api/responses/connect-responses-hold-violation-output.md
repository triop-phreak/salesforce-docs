---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ab4c51a710a9f9ec95dda750d1db26d65b32edbdeb0f4001a8564bf263b421c0
title: Hold Violation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/responses/connect-responses-hold-violation-output.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-responses-hold-violation-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 45f763d143531fd3c86839e6c4995ce7fa25f932dc3b71c028deb510cf04aa8a
products:
  - Education
---

# Hold Violation

Output representation of the response details for a newly created hold violation.

## JSON Example


```nolang
{
  "contactId": "string",
  "caseId": "string",
  "regulatoryCodeId": "string",
  "regulatoryCodeViolationId": "string",
  "regulatoryCodeViolRegClVerId": [
    "string"
  ],
  "actionPlanId": "string",
  "regulatoryCodeName": "string"
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`actionPlan​Id`|String|Unique ID of the action plan template assignment ID created for the hold violation.|Big, 65.0|65.0|
|`caseId`|String|ID of the case linked to hold violation.|Big, 65.0|65.0|
|`contactId`|String|Contact ID of the case linked to hold violation.|Big, 65.0|65.0|
|`regulatoryCode​ViolRegClVerId`|String[]|Unique ID of the regulatory clause version that has been breached by a learner.|Big, 65.0|65.0|
|`regulatoryCode​ViolationId`|String|ID of the hold violation that was created.|Big, 65.0|65.0|

