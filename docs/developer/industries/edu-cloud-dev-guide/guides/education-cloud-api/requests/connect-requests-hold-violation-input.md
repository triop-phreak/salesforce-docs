---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a91e7e5e9a115d21a1cc981db23d203ed9e94806b559a8fe348caf70f5053869
title: Hold Violation Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/requests/connect-requests-hold-violation-input.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-requests-hold-violation-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 53cc2819636ecbe1e379a6d8c51bfd121b2a033b13f45b11c69e7f483f1250e4
products:
  - Education
---

# Hold Violation Input

Input representation of the request to assign a hold to a student.

## JSON Example


```nolang
{
  "caseStatus": "string",
  "caseOrigin": "string",
  "caseRecordTypeId": "string",
  "dateCreated": "2025-07-25",
  "description": "string",
  "complianceDueDate": "2025-07-25",
  "dateResolved": "2025-07-25",
  "status": "string",
  "type": "string",
  "regulatoryCodeId": "string",
  "reasons": [
    "string"
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`caseOrigin`|String|Origin of the case for the contact user.|Optional|65.0|
|`caseRecord​TypeId`|String|Record Type ID of the case for the contact user.|Optional|65.0|
|`caseStatus`|String|Status of the case for the contact user.|Optional|65.0|
|`compliance​DueDate`|String|Date by which compliance is expected for the hold violation.|Optional|65.0|
|`dateCreated`|String|Date from which the hold violation is effective.|Optional|65.0|
|`dateResolved`|String|Date on which the hold violation is resolved.|Optional|65.0|
|`description`|String|Description of the hold violation.|Optional|65.0|
|`reasons`|String[]|Reasons for the hold violation.|Optional|65.0|
|`regulatory​CodeId`|String|Unique ID for hold Definition.|Required|65.0|
|`status`|String|Status of the hold violation.|Optional|65.0|
|`type`|String|Type of the hold violation.|Optional|65.0|

