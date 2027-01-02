---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: be4999d7564cf2fac88e664d307a6b29a23576fa8c362914ce639bbbaab8876c
title: Care Plan Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/responses/connect-responses-care-plan.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-responses-care-plan.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bc4079caba9ee3a1bec26792e06d6467f9ac16d8e5b80b4d50714ab45e2cd3ee
products:
  - Public Sector
---

# Care Plan Output

Output representation of the care plan and the associated benefit assignment and goal assignment records.

## JSON Example


```nolang
{
  "benefitAssignments": {
    "records": [
      {
        "benefitAssignmentTasks": {
          "tasks": {
            "records": [
              {
                "dueDate": "2022-09-20",
                "id": "00TRM00000Jxna72AB",
                "priority": "Low",
                "relatedTo": "0nDRM0000004CGJ2A2",
                "status": "Not Started",
                "subject": "Benefit Task 1"
              },
              {
                "id": "00TRM00000K3a3c2AB",
                "priority": "Normal",
                "relatedTo": "0nDRM0000004CGJ2A2",
                "status": "In Progress",
                "subject": "test task 0"
              }
            ]
          }
        },
        "benefitId": "0jiRM00000000KGYAY",
        "benefitName": "Test Benefit 1",
        "customFields": {
          "records": [
            {
              "dataType": "Boolean",
              "fieldName": "CustomCheckbox__c",
              "fieldValue": false
            }
          ]
        },
        "id": "0nDRM0000004CGJ2A2",
        "participantId": "001RM000005LXQcYAO",
        "priority": "Low"
      }
    ]
  },
  "carePlanTasks": {
    "tasks": {
      "records": [
        {
          "dueDate": "2022-09-10",
          "id": "00TRM00000Jxna62AB",
          "priority": "Low",
          "relatedTo": "1spRM0000004CDZYA2",
          "status": "Not Started",
          "subject": "Test CPT task"
        }
      ]
    }
  },
  "carePlanTemplateId": "1stRM000000001nYAA",
  "carePlanTemplateName": "Test CPT_2",
  "caseId": "500RM000003nux7YAA",
  "customFields": {
    "records": [
      {
        "dataType": "Boolean",
        "fieldName": "CustomCheckBox__c",
        "fieldValue": false
      },
      {
        "dataType": "Boolean",
        "fieldName": "CustomCheckbox3__c",
        "fieldValue": false
      },
      {
        "dataType": "Boolean",
        "fieldName": "isChecked__c",
        "fieldValue": false
      },
      {
        "dataType": "Double",
        "fieldName": "testNum__c",
        "fieldValue": 433
      }
    ]
  },
  "goalAssignments": {
    "records": [
      {
        "completionPercentage": 0,
        "customFields": {
          "records": [
            {
              "dataType": "Boolean",
              "fieldName": "CustomCheckbox2__c",
              "fieldValue": false
            }
          ]
        },
        "goalAssignmentTasks": {
          "tasks": {
            "records": [
              {
                "dueDate": "2022-10-01",
                "id": "00TRM00000Jxna32AB",
                "priority": "Low",
                "relatedTo": "1pgRM0000004CCCYA2",
                "status": "Not Started",
                "subject": "Goal Task 1"
              }
            ]
          }
        },
        "goalDefinitionId": "1gdRM0000004CBTYA2",
        "goalDefinitionName": "Test Stra Goal 1",
        "goalType": "Strategic",
        "id": "1pgRM0000004CCCYA2",
        "status": "Active"
      },
      {
        "completionPercentage": 0,
        "customFields": {
          "records": [
            {
              "dataType": "Boolean",
              "fieldName": "CustomCheckbox2__c",
              "fieldValue": false
            }
          ]
        },
        "goalAssigneeId": "001RM000005MZefYAG",
        "goalAssignmentTasks": {
          "tasks": {
            "records": [
              {
                "dueDate": "2022-10-01",
                "id": "00TRM00000Jxna52AB",
                "priority": "Low",
                "relatedTo": "1pgRM0000004CCDYA2",
                "status": "Not Started",
                "subject": "Goal Task 1"
              }
            ]
          }
        },
        "goalDefinitionId": "1gdRM000000001OYAQ",
        "goalDefinitionName": "Test Ind Goal 1",
        "goalType": "Individual",
        "id": "1pgRM0000004CCDYA2",
        "priority": "Low",
        "status": "Active"
      }
    ]
  },
  "id": "1spRM0000004CDZYA2",
  "name": "test CP",
  "participantId": "001RM000005LXQcYAO",
  "status": "Started",
  "taskJobStatus": "Completed"
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`benefitAssignments`|[Benefit Assignment List](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-responses-benefit-assignment-list.md)|List of benefit assignments associated with the care plan record.|Small, 55.0|55.0|
|`carePlanTasks`|[Care Plan Tasks](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-responses-care-plan-tasks.md)|Tasks for a care plan.|Small, 56.0|56.0|
|`carePlanTemplateId`|String|ID of the service plan template associated with the care plan.|Small, 55.0|55.0|
|`carePlanTemplate​Name`|String|Name of the service plan template associated with the care plan.|Small, 55.0|55.0|
|`caseId`|String|Case associated with the care plan record.|Small, 55.0|55.0|
|`customFields`|[Custom Field List](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-responses-custom-field-list.md)|Custom fields details of the care plan.|Small, 56.0|56.0|
|`description`|String|Description of the care plan record.|Small, 55.0|55.0|
|`endDate`|String|Date until when the care plan is effective.|Small, 55.0|55.0|
|`goalAssignments`|[Goal Assignment List](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-responses-goal-assignment-list.md)|List of goal assignments associated with this care plan record.|Small, 55.0|55.0|
|`id`|String|ID of the care plan record.|Small, 55.0|55.0|
|`name`|String|Name of the care plan record.|Small, 55.0|55.0|
|`participantId`|String|ID of the account associated with the care plan.|Small, 55.0|55.0|
|`startDate`|String|Date from when the care plan is effective.|Small, 55.0|55.0|
|`status`|String|Status of the care plan.|Small, 55.0|55.0|
|taskJobAggregatedStatus|String|The aggregated status of the tasks associated with the care plan record.|Small, 57.0|58.0|
|`taskJobStatus`|String|Reserved for internal use.|Small, 56.0|56.0|
|`taskJobStatusReason`|String|Reserved for internal use.|Small, 56.0|56.0|

