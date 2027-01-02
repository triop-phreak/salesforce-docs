---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 487a9981f2db92b9331bea69dc7243d00dcdbf60e2be22912c91e26c2784ced5
title: Care Plans (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/resources/connect-resources-create-careplans-records.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-resources-create-careplans-records.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5c5553ec5fbf28b982e21d86df462a4ab70f477c6c0210e3b178cb7a2ec70e04
products:
  - Public Sector
---

# Care Plans (POST)

Create care plan records. Associate benefit assignments and goal assignments when creating a care plan.

## Resource


```nolang
/connect/careplan/care-plans
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/vXX.X
/connect/careplan/care-plans
```

## Available Version

55.0

## Requires Chatter

No

## HTTP Methods

POST

## Request Body for POST

[Care Plan Input](https://developer.salesforce.com/docs/industries/public-sector-dev/requests/connect-requests-care-plan-input.md)


```nolang
{
  "id": "",
  "name": "Care Plan Success Demo",
  "participantId": "001x0000008mGwlAAE",
  "status": "Active",
  "description": "CP Created from workbench",
  "startDate": "2022-04-15T20:00:00.000Z",
  "endDate": "2025-04-15T20:00:00.000Z",
  "caseId": "500x0000004mPTVAA2",
  "carePlanTemplateId": "1stx0000000002vAAA",
  "goalAssignments": {
    "records": [
      {
        "startDate": "2022-07-05T00:00:00.000Z",
        "targetCompletionDate": "2022-07-09T00:00:00.000Z",
        "completionPercentage": 34,
        "status": "In Progress",
        "goalDefinitionId": "1gdx000000000OLAAY",
        "goalAssigneeId": "001x0000008mGwlAAE",
        "priority": "High",
        "customFields": {
          "records": [
            {
              "fieldName": "BirthDate__c",
              "fieldValue": "1996-01-01"
            },
            {
              "fieldName": "RequestedAmount__c",
              "fieldValue": 5
            }
          ]
        },
        "goalAssignmentTasks": {
          "adhocTasks": {
            "records": [
              {
                "subject": " GA Adhoc Task 14567deesfdf",
                "dueDate": "2022-09-08T00:00:00.000Z",
                "status": "Not Started",
                "priority": "Low",
                "comment": "First BA Adhoc task 34567",
                "assignedTo": "005x0000000DecJ"
              },
              {
                "subject": "GA Adhoc Task 2345sdsd",
                "dueDate": "2022-12-08T00:00:00.000Z",
                "status": "In Progress",
                "priority": "High",
                "comment": "Second Adhoc task 5678asdsfdas",
                "assignedTo": "005x0000000DecJ"
              },
              {
                "subject": "GA Adhoc Task 34567sadsd",
                "dueDate": "2022-11-08T00:00:00.000Z",
                "status": "Not Started",
                "priority": "Medium",
                "comment": "Third Adhoc task 123456sadadasdasd",
                "assignedTo": "005x0000000DecJ"
              },
              {
                "subject": "GA Adhoc Task 44567sadwqdwqd",
                "dueDate": "2022-08-10T00:00:00.000Z",
                "status": "Not Started",
                "priority": "High",
                "comment": "Fourth Adhoc task 34567sdsadasdasd",
                "assignedTo": "005x0000000DecJ"
              }
            ]
          }
        }
      },
      {
        "startDate": "2022-07-05T00:00:00.000Z",
        "targetCompletionDate": "2022-07-09T00:00:00.000Z",
        "completionPercentage": 78,
        "goalAssigneeId": "001x0000008mGwlAAE",
        "goalDefinitionId": "1gdx00000000QnKAAU",
        "priority": "Medium",
        "customFields": {
          "records": [
            {
              "fieldName": "BirthDate__c",
              "fieldValue": "1998-01-01"
            },
            {
              "fieldName": "RequestedAmount__c",
              "fieldValue": 5
            }
          ]
        },
        "goalAssignmentTasks": {
          "adhocTasks": {
            "records": [
              {
                "subject": " GA Adhoc Task 14567dawasfdasf",
                "dueDate": "2022-09-08T00:00:00.000Z",
                "status": "Not Started",
                "priority": "Low",
                "comment": "First GA Adhoc task 34567asdasdfdasfdaf",
                "assignedTo": "005x0000000DecJ"
              },
              {
                "subject": "BA Adhoc Task 2345wewrw",
                "dueDate": "2022-12-08T00:00:00.000Z",
                "status": "In Progress",
                "priority": "High",
                "comment": "Second Adhoc task 5678",
                "assignedTo": "005x0000000DecJ"
              },
              {
                "subject": "BA Adhoc Task 3456713eqasdasfddf",
                "dueDate": "2022-11-08T00:00:00.000Z",
                "status": "Not Started",
                "priority": "Medium",
                "comment": "Third Adhoc task 123456",
                "assignedTo": "005x0000000DecJ"
              },
              {
                "subject": "BA Adhoc Task 44567wqewqewqr",
                "dueDate": "2022-08-10T00:00:00.000Z",
                "status": "Not Started",
                "priority": "High",
                "comment": "Fourth Adhoc task 34567",
                "assignedTo": "005x0000000DecJ"
              }
            ]
          }
        }
      }
    ]
  },
  "benefitAssignments": {
    "records": [
      {
        "enrollmentCount": 5,
        "entitlementAmount": 100,
        "participantId": "001x0000008mGwlAAE",
        "benefitId": "0jix000000000LgAAI",
        "associatedGoalAssignment": {
          "goalDefinitionId": "1gdx000000000ItAAI",
          "startDate": "2022-07-05T00:00:00.000Z",
          "targetCompletionDate": "2022-07-09T00:00:00.000Z",
          "completionPercentage": "83",
          "status": "Active",
          "goalAssigneeId": "001x0000008mGwlAAE",
          "priority": "High",
          "goalAssignmentTasks": {
            "adhocTasks": {
              "records": [
                {
                  "subject": " GA Adhoc Task 14567dawasfdasf",
                  "dueDate": "2022-09-08T00:00:00.000Z",
                  "status": "Not Started",
                  "priority": "Low",
                  "comment": "First GA Adhoc task 34567asdasdfdasfdaf",
                  "assignedTo": "005x0000000DecJ"
                },
                {
                  "subject": "BA Adhoc Task 2345wewrw",
                  "dueDate": "2022-12-08T00:00:00.000Z",
                  "status": "In Progress",
                  "priority": "High",
                  "comment": "Second Adhoc task 5678",
                  "assignedTo": "005x0000000DecJ"
                },
                {
                  "subject": "BA Adhoc Task 3456713eqasdasfddf",
                  "dueDate": "2022-11-08T00:00:00.000Z",
                  "status": "Not Started",
                  "priority": "Medium",
                  "comment": "Third Adhoc task 123456",
                  "assignedTo": "005x0000000DecJ"
                },
                {
                  "subject": "BA Adhoc Task 44567wqewqewqr",
                  "dueDate": "2022-08-10T00:00:00.000Z",
                  "status": "Not Started",
                  "priority": "High",
                  "comment": "Fourth Adhoc task 34567",
                  "assignedTo": "005x0000000DecJ"
                }
              ]
            }
          },
          "customFields": {
            "records": [
              {
                "fieldName": "BirthDate__c",
                "fieldValue": "1998-01-01"
              },
              {
                "fieldName": "RequestedAmount__c",
                "fieldValue": 5
              }
            ]
          }
        },
        "customFields": {
          "records": [
            {
              "fieldName": "cust_date__c",
              "fieldValue": "1998-01-01"
            },
            {
              "fieldName": "cust_amount__c",
              "fieldValue": 5
            }
          ]
        },
        "benefitAssignmentTasks": {
          "adhocTasks": {
            "records": [
              {
                "subject": " BA Adhoc Task Rec1",
                "dueDate": "2022-09-08T00:00:00.000Z",
                "status": "Not Started",
                "priority": "Low",
                "comment": "First BA Adhoc task Rec 1234",
                "assignedTo": "005x0000000DecJ"
              },
              {
                "subject": "BA Adhoc Task Rec 232143",
                "dueDate": "2022-12-08T00:00:00.000Z",
                "status": "In Progress",
                "priority": "High",
                "comment": "Second Adhoc task Rec 121324325",
                "assignedTo": "005x0000000DecJ"
              },
              {
                "subject": "BA Adhoc Task Rec 21325346457",
                "dueDate": "2022-11-08T00:00:00.000Z",
                "status": "Not Started",
                "priority": "Medium",
                "comment": "Third Adhoc task Rec 2324234235",
                "assignedTo": "005x0000000DecJ"
              },
              {
                "subject": "BA Adhoc Task Rec 1342432423",
                "dueDate": "2022-08-10T00:00:00.000Z",
                "status": "Not Started",
                "priority": "High",
                "comment": "Fourth Adhoc task Rec 2343242345",
                "assignedTo": "005x0000000DecJ"
              }
            ]
          }
        }
      }
    ]
  },
  "customFields": {
    "records": [
      {
        "fieldName": "tests1234__c",
        "fieldValue": "demo text"
      }
    ]
  },
  "medicationTherapyReview": "",
  "carePlanTasks": {
    "adhocTasks": {
      "records": [
        {
          "subject": "Adhoc Task 19087899",
          "dueDate": "2022-08-09T00:00:00.000Z",
          "status": "In Progress",
          "priority": "High",
          "comment": "First Adhoc task 19082343254325",
          "assignedTo": "005x0000000DecJ"
        },
        {
          "subject": "Adhoc Task 290889999",
          "dueDate": "2022-08-31T00:00:00.000Z",
          "status": "Not Started",
          "priority": "High",
          "comment": "Second Adhoc task 29083424324",
          "assignedTo": "005x0000000DecJ"
        },
        {
          "subject": "Adhoc Task 390821324324",
          "dueDate": "2022-08-08T00:00:00.000Z",
          "status": "Not Started",
          "priority": "Low",
          "comment": "Third Adhoc task 39082343243245",
          "assignedTo": "005x0000000DecJ"
        }
      ]
    }
  }
}
```

## Response Body for POST

[Generic Output](https://developer.salesforce.com/docs/industries/public-sector-dev/responses/connect-responses-generic-output.md)

