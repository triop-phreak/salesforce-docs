---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 042a7d9b099c64c13eb9c22c50776a52e62f9db782c7940c14309979d8d95fe6
title: Learner Restriction Violation (GET, POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/resources/connect-resources-restriction-violation.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-resources-restriction-violation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 20d735be5935bbc6baea3958c20554144d60182c77d076ecb192d44038f674a8
products:
  - Education
---

# Learner Restriction Violation (GET, POST)

Retrieve and apply a new restriction (hold) to a learner by their contact ID.

## Resource


```nolang
/connect/education/holds/assignees/${contactId}
```

## Resource Example for GET


```nolang
https://yourInstance.salesforce.com/services/data/v68.0/connect/education/holds/assignees/0x33445566778899AA
```

## Resource Example for POST


```nolang
https://yourInstance.salesforce.com/services/data/v68.0connect/education/holds/assignees/0x33445566778899AA
```

## Available Version

64.0

## HTTP Methods

GET POST

## Response Body for GET

[Hold Violation Result](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/responses/connect-responses-hold-violation-result.md)

## Request Body for POST

### JSON Example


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

### Properties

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

## Response Body for POST

[Hold Violation](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/responses/connect-responses-hold-violation-output.md)

