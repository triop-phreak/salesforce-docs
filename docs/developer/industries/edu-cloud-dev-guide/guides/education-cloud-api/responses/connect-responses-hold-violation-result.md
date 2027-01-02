---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 056904e4ac573f6672107391c8aeeac6502f94dfa98b975f511769a44f06109a
title: Hold Violation Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/responses/connect-responses-hold-violation-result.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-responses-hold-violation-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c8a47c35b6b4f2d7c829f072d771df98fe2eeb12143af4756a1300435194be13
products:
  - Education
---

# Hold Violation Result

Output representation of the response details to retrieve hold violation information.

## JSON Example


```nolang
{
  "contactId": "string",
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
|`contactId`|String|Unique ID of the contact associated with the hold violation.|Big, 64.0|64.0|
|`violations`|[Hold Violation Result](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-responses-hold-violation-result-outpu.md)[]|List of violations associated with the case and contact.|Big, 64.0|64.0|

