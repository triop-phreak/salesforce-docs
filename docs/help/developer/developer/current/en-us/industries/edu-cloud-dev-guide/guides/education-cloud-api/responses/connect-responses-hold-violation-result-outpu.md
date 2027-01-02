---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0b429b2cb503f30fb28ba1e517e0ecc964abf13f9cfc55a058a0caffb0c7751f
title: Hold Violation Result Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/responses/connect-responses-hold-violation-result-outpu.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-responses-hold-violation-result-outpu.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1ff4609838034fe10a768854aa4f37cacdbca5795e66ecea79a430b6f7991d4e
products:
  - Education
---

# Hold Violation Result Details

Output representation of the information related to the list of hold result items.

## JSON Example


```nolang
{
  "violations": [
    {
      "caseId": "string",
      "description": "string",
      "regulatoryCodeViolationId": "string",
      "regulatoryCodeId": "string",
      "regulatoryCodeName": "string",
      "dateCreated": "2025-07-24T18:35:18.820Z",
      "complianceDueDate": "2025-07-24T18:35:18.820Z",
      "dateResolved": "2025-07-24T18:35:18.820Z",
      "daysOpen": 0,
      "reasons": [
        {
          "name": "RegulationClauseName",
          "id": "0x6frr566",
          "isRuleDriven": false
        }
      ],
      "restrictions": [
        {
          "name": "Enrollment",
          "id": "0x7fsss66",
          "isRuleDriven": true,
          "isExecuted": true
        },
        {
          "name": "FeePayment",
          "id": "0x7fsss67",
          "isRuleDriven": false,
          "isExecuted": false
        }
      ],
      "resolution": {
        "id": "string",
        "name": "string",
        "numberOfTasks": 0,
        "numberOfOverdueTasks": 0,
        "status": "string",
        "startDate": "2025-07-24T18:35:18.820Z",
        "endDate": "2025-07-24T18:35:18.820Z",
        "allowOverride": true,
        "tasks": [
          {
            "id": "string",
            "taskParentName": "string",
            "relatedTo": "string",
            "subject": "string",
            "status": "string",
            "priority": "string",
            "dueDate": "2025-07-24T18:35:18.820Z",
            "createdDate": "2025-07-24T18:35:18.820Z",
            "description": "string",
            "completedDateTime": "2025-07-24T18:35:18.820Z"
          }
        ]
      }
    }
  ]
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`caseId`|String|Unique ID of the case associated with the hold violation.|Big, 64.0|64.0|
|`compliance​DueDate`|String|Date by which compliance is required to address the violation.|Big, 64.0|64.0|
|`dateCreated`|String|Date and time when the violation record was created.|Big, 64.0|64.0|
|`dateResolved`|String|Date and time when the violation was resolved.|Big, 64.0|64.0|
|`daysOpen`|Integer|Number of days the violation remained open before being resolved.|Big, 64.0|64.0|
|`description`|String|Description of the violation record.|Big, 64.0|64.0|
|`reasons`|[Hold Result Output Items](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-responses-hold-result-output-item.md)[]|Reason for the hold result.|Big, 64.0|64.0|
|`regulatoryCode​Id`|String|Unique ID of the regulatory code associated with the violation.|Big, 64.0|64.0|
|`regulatory​CodeName`|String|Name of the regulatory code associated with the violation.|Big, 64.0|64.0|
|`regulatoryCode​ViolationId`|String|Unique ID of the violation record.|Big, 64.0|64.0|
|`resolution`|[Action Plan](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-responses-action-pla.md)|Details about the action plan to resolve the violation.|Big, 64.0|64.0|
|`restrictions`|[Hold Result Output Items](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-responses-hold-result-output-item.md)[]|Restriction associated with the hold result.|Big, 64.0|64.0|

