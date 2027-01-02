---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 15a78f64a0d4337fd887c22c7ba83404d7eb2ec77cfb3c8e8b8f83b5b831dafa
title: Eligibility Rule Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/unified-catalog/business-apis/responses/connect-responses-eligibility-rule-details.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-eligibility-rule-details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eb3dab3049ee47459913765bc0d9c5760bb08977770e527ff94757f737d44133
products:
  - Industry Solutions
---

# Eligibility Rule Details

Output representation of eligibility rule details for qualification or disqualification decision tables.

## JSON Example



```nolang
{
  "message": "Records fetched successfully",
  "status": "success",
  "qualificationDecisionTableDetails": [
    {
      "conditionCriteria": "1 AND 2 AND 3",
      "conditionType": "All",
      "createdDate": "2025-09-10T08:30:00Z",
      "decisionTableId": "0lDZ80000004CAN",
      "decisionTableName": "ProductQualificationDT",
      "description": "Product Qualification Decision Table",
      "hasIncrementalSyncFailed": false,
      "isIncrementalSyncEnabled": true,
      "lastIncrementalSyncDate": "2025-09-15T06:10:00Z",
      "lastModifiedDate": "2025-09-14T12:45:00Z",
      "lastSyncDate": "2025-09-15T06:10:00Z",
      "refreshFailureReason": null,
      "refreshStatus": "Queued",
      "rowLevelOverrideType": "None",
      "sourceObject": "ProductQualification",
      "sourceType": "SingleSobject",
      "status": "Active",
      "usageType": "ProductQualification",
      "sourceCriteria": [
        {
          "sourceFieldName": "Country__c",
          "operator": "Equals",
          "valueType": "Literal",
          "value": "USA",
          "sequence": 1
        }
      ],
      "parameters": [
        {
          "columnMapping": "ProductId",
          "dataType": "String",
          "fieldName": "ProductId",
          "isRequired": true,
          "operator": "Equals",
          "sequence": 1,
          "targetLookupObject": "Product2",
          "usage": "Input"
        }
      ]
    }
  ],
  "disQualificationDecisionTableDetails": [
    {
      "conditionCriteria": "1 OR 2",
      "conditionType": "Any",
      "createdDate": "2025-09-05T09:15:00Z",
      "decisionTableId": "0lDZ80000005XYZ",
      "decisionTableName": "ProductDisQualificationDT",
      "description": "Product Disqualification Decision Table",
      "hasIncrementalSyncFailed": false,
      "isIncrementalSyncEnabled": true,
      "lastIncrementalSyncDate": "2025-09-15T06:20:00Z",
      "lastModifiedDate": "2025-09-13T10:30:00Z",
      "lastSyncDate": "2025-09-15T06:20:00Z",
      "refreshFailureReason": null,
      "refreshStatus": "Queued",
      "rowLevelOverrideType": "None",
      "sourceObject": "ProductDisQualification",
      "sourceType": "SingleSobject",
      "status": "Active",
      "usageType": "ProductDisQualification",
      "sourceCriteria": [
        {
          "sourceFieldName": "Status__c",
          "operator": "Equals",
          "valueType": "PickList",
          "value": "Inactive",
          "sequence": 1
        }
      ],
      "parameters": [
        {
          "columnMapping": "ProductId",
          "dataType": "String",
          "fieldName": "ProductId",
          "isRequired": true,
          "operator": "Equals",
          "sequence": 1,
          "usage": "Input"
        }
      ]
    }
  ]
}
```

## Properties

| Property Name              | Type                                                                                                                                    | Description                                                                                                                                                                        | Filter Group and Version | Available Version |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `conditionCriteria`        | String                                                                                                                                  | Custom logic that's used to decide how the input fields are processed.                                                                                                             | Small, 66.0              | 66.0              |
| `conditionType`            | String                                                                                                                                  | Condition logic that's used for input fields. Valid values are:<ul><li>`All`</li><li>`Any`</li><li>`Custom`</li></ul>                                                              | Small, 66.0              | 66.0              |
| `createdDate`              | String                                                                                                                                  | Date and time when the decision table was created                                                                                                                                  | Small, 66.0              | 66.0              |
| `decisionTableId`          | String                                                                                                                                  | The unique identifier of the decision table that's associated with the eligibility rule.                                                                                           | Small, 66.0              | 66.0              |
| `decisionTableName`        | String                                                                                                                                  | Name of the decision table.                                                                                                                                                        | Small, 66.0              | 66.0              |
| `description`              | String                                                                                                                                  | Description of the condition.                                                                                                                                                      | Small, 66.0              | 66.0              |
| `hasIncrementalSyncFailed` | Boolean                                                                                                                                 | Indicates if the incremental sync has failed (`true`) or not (`false`).                                                                                                            | Small, 66.0              | 66.0              |
| `isIncrementalSyncEnabled` | Boolean                                                                                                                                 | Indicates if the incremental sync is enabled (`true`) or not (`false`).                                                                                                            | Small, 66.0              | 66.0              |
| `lastIncrementalSyncDate`  | String                                                                                                                                  | Date and time when the decision table was last incrementally refreshed                                                                                                             | Small, 66.0              | 66.0              |
| `lastModifiedDate`         | String                                                                                                                                  | Date and time when the decision table was last modified                                                                                                                            | Small, 66.0              | 66.0              |
| `lastSyncDate`             | String                                                                                                                                  | Date and time when the decision table was last refreshed.                                                                                                                          | Small, 66.0              | 66.0              |
| `parameters`               | [Eligibility Rule Parameter](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-eligibility-rule-parameter.md)[]                                                         | Description of the input and output variables for the decision table.                                                                                                              | Small, 66.0              | 66.0              |
| `refreshFailureReason`     | String                                                                                                                                  | Reason for the decision table refresh failure.                                                                                                                                     | Small, 66.0              | 66.0              |
| `refreshStatus`            | String                                                                                                                                  | Returns Queued if the refresh request is successful, or Failed if an error is encountered.                                                                                         | Small, 66.0              | 66.0              |
| `rowLevelOverrideType`     | String                                                                                                                                  | Specifies row-level override behavior for Decision Table cells, allowing granular control at the cell level.                                                                       | Small, 66.0              | 66.0              |
| `sourceCriteria`           | [Decision Table Source Criteria](https://developer.salesforce.com/docs/business-rules-engine/responses/connect-responses-decision-table-source-criteria-output.md)[] | Criteria used to filter and select a specific type of rule for an application.                                                                                                     | Small, 66.0              | 66.0              |
| `sourceObject`             | String                                                                                                                                  | Name of the source object associated with the decision table.                                                                                                                      | Small, 66.0              | 66.0              |
| `sourceType`               | String                                                                                                                                  | Type of data source that's used to create a decision table. Valid values are:<ul><li>`SingleSobject`</li><li>`MultipleSobjects`</li><li>`CSV Upload`</li></ul>                     | Small, 66.0              | 66.0              |
| `status`                   | String                                                                                                                                  | Status of the decision table. Valid values are:<ul><li>`Active`</li><li>`Inactive`</li><li>`Draft`</li><li>`ActivationInProgress`</li></ul>                                        | Small, 66.0              | 66.0              |
| `usageType`                | String                                                                                                                                  | Type of industry or the application that's using a decision table. Valid values are:<ul><li>`ProductQualification`</li><li>`ProductCategoryQualification`</li><li>`None`</li></ul> | Small, 66.0              | 66.0              |
