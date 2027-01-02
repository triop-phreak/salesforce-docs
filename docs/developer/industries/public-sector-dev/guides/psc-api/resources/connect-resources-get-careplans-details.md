---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5112849f3399ff71efe9862f3582e400d206ee8a8a44a645dcb03937829970ae
title: Care Plans (GET, PATCH)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/resources/connect-resources-get-careplans-details.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-resources-get-careplans-details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8c359dc5f9730f17a1a544738cf9f05b13a5c2a1b40f3c83bb4b4e4f3732123e
products:
  - Public Sector
---

# Care Plans (GET, PATCH)

Retrieve the care plan details. Fetches benefit assignments and goal assignments associated with the given care plan. Update a care plan record.

## Resource


```nolang
/connect/careplan/care-plans/${carePlanId}
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/68.0
/connect/careplan/care-plans/1spRM0000004CDZYA2
```

## Available Version

55.0

## Requires Chatter

No

## HTTP Methods

GET, PATCH

PATCH is available in version 56.0 and later.

## Response Body for GET

[Care Plan Output](https://developer.salesforce.com/docs/industries/public-sector-dev/responses/connect-responses-care-plan.md)

## Request Body for PATCH

[Care Plan Input](https://developer.salesforce.com/docs/industries/public-sector-dev/requests/connect-requests-care-plan-input.md)


```nolang
{
  "id": "1spxx000000026fAAA",
  "name": "CP-(-678",
  "participantId": "001xx000003HTqdAAG",
  "status": "Draft",
  "description": "CP Created from workbench",
  "startDate": "2022-04-15T20:00:00.000Z",
  "endDate": "2025-04-15T20:00:00.000Z",
  "caseId": "500xx000000d0SXAAY",
  "carePlanTemplateId": "1stxx0000000149AAA",
  "goalAssignments": {
    "records": [
      {
        "startDate": "2022-07-05T00:00:00.000Z",
        "targetCompletionDate": "2022-07-09T00:00:00.000Z",
        "completionPercentage": 34,
        "status": "In Progress",
        "goalDefinitionId": "1gdxx0000000G1ZAAU",
        "id": "1pgxx00000000zJAAQ",
        "priority": "High",
        "customFields": {
          "records": []
        },
        "goalAssignmentTasks": {
          "excludedTasks": {
            "tasks": [
              "00Txx000003rMTaEAM",
              "00Txx000003rMTxEAM",
              "00Txx000003rMTdEAM"
            ]
          },
          "adhocTasks": {
            "records": [
              {
                "subject": "GA Adhoc Task 14567deesfdf",
                "dueDate": "2022-09-08T00:00:00.000Z",
                "status": "Not Started",
                "priority": "Low",
                "comment": "First BA Adhoc task 34567",
                "assignedTo": "005xx000001YkA1AAK"
              },
              {
                "subject": "GA Adhoc Task 2345sdsd",
                "dueDate": "2022-12-08T00:00:00.000Z",
                "status": "In Progress",
                "priority": "High",
                "comment": "Second Adhoc task 5678asdsfdas",
                "assignedTo": "005xx000001YkA1AAK"
              },
              {
                "subject": "GA Adhoc Task 34567sadsd",
                "dueDate": "2022-11-08T00:00:00.000Z",
                "status": "Not Started",
                "priority": "Medium",
                "comment": "Third Adhoc task 123456sadadasdasd",
                "assignedTo": "005xx000001YkA1AAK"
              },
              {
                "subject": "GA Adhoc Task 44567sadwqdwqd",
                "dueDate": "2022-08-10T00:00:00.000Z",
                "status": "Not Started",
                "priority": "High",
                "comment": "Fourth Adhoc task 34567sdsadasdasd",
                "assignedTo": "005xx000001YkA1AAK"
              }
            ]
          },
          "tasks": {
            "records": [
              {
                "subject": "Update CP Edit GOAL ASSIGNEMENT Task 990",
                "dueDate": "2022-19-08T00:00:00.000Z",
                "status": "Not Started",
                "priority": "Low",
                "comment": "Update CP Edit GOAL ASSIGNEMENT Task 990",
                "assignedTo": "005xx000001YkA1AAK",
                "id": "00Txx000003rMTcEAM"
              },
              {
                "subject": "Update CP Edit GOAL ASSIGNMENT ADHOC TASK Task 7686970",
                "dueDate": "2022-19-08T00:00:00.000Z",
                "status": "In Progress",
                "priority": "High",
                "comment": "Update CP Edit GOAL ASSIGNMENT ADHOC TASK Task 7686970",
                "assignedTo": "005xx000001YkA1AAK",
                "id": "00Txx000003rMTuEAM"
              }
            ]
          }
        }
      },
      {
        "startDate": "2022-07-05T00:00:00.000Z",
        "targetCompletionDate": "2022-07-09T00:00:00.000Z",
        "completionPercentage": 78,
        "goalAssigneeId": "001xx000003HTqdAAG",
        "goalDefinitionId": "1gdxx0000000FzxAAE",
        "id": "1pgxx00000000zKAAQ",
        "priority": "Medium",
        "customFields": {
          "records": []
        },
        "goalAssignmentTasks": {
          "excludedTasks": {
            "tasks": [
              "00Txx000003rMTyEAM",
              "00Txx000003rMTXEA2",
              "00Txx000003rMTZEA2"
            ]
          },
          "adhocTasks": {
            "records": [
              {
                "subject": " GA Adhoc Task 14567dawasfdasf",
                "dueDate": "2022-09-08T00:00:00.000Z",
                "status": "Not Started",
                "priority": "Low",
                "comment": "First GA Adhoc task 34567asdasdfdasfdaf",
                "assignedTo": "005xx000001YkA1AAK"
              },
              {
                "subject": "BA Adhoc Task 2345wewrw",
                "dueDate": "2022-12-08T00:00:00.000Z",
                "status": "In Progress",
                "priority": "High",
                "comment": "Second Adhoc task 5678",
                "assignedTo": "005xx000001YkA1AAK"
              },
              {
                "subject": "BA Adhoc Task 3456713eqasdasfddf",
                "dueDate": "2022-11-08T00:00:00.000Z",
                "status": "Not Started",
                "priority": "Medium",
                "comment": "Third Adhoc task 123456",
                "assignedTo": "005xx000001YkA1AAK"
              },
              {
                "subject": "BA Adhoc Task 44567wqewqewqr",
                "dueDate": "2022-08-10T00:00:00.000Z",
                "status": "Not Started",
                "priority": "High",
                "comment": "Fourth Adhoc task 34567",
                "assignedTo": "005xx000001YkA1AAK"
              }
            ]
          },
          "tasks": {
            "records": [
              {
                "subject": "Update CP Edit GOAL ASSIGNEMENT Task 123124334",
                "dueDate": "2022-19-08T00:00:00.000Z",
                "status": "Not Started",
                "priority": "Low",
                "comment": "Update CP Edit GOAL ASSIGNEMENT Task 213213414",
                "assignedTo": "005xx000001YkA1AAK",
                "id": "00Txx000003rMTYEA2"
              },
              {
                "subject": "Update CP Edit GOAL ASSIGNMENT ADHOC TASK Task 7686970",
                "dueDate": "2022-19-08T00:00:00.000Z",
                "status": "In Progress",
                "priority": "High",
                "comment": "Update CP Edit GOAL ASSIGNMENT ADHOC TASK Task 7686970",
                "assignedTo": "005xx000001YkA1AAK",
                "id": "00Txx000003rMU1EAM"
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
        "participantId": "001xx000003HTqdAAG",
        "id": "0nDxx00000000uTEAQ",
        "benefitId": "0jixx00000000JNAAY",
        "customFields": {
          "records": []
        },
        "benefitAssignmentTasks": {
          "excludedTasks": {
            "tasks": [
              "00Txx000003rMTeEAM",
              "00Txx000003rMTfEAM",
              "00Txx000003rMTgEAM"
            ]
          },
          "adhocTasks": {
            "records": [
              {
                "subject": " BA Adhoc Task Rec1",
                "dueDate": "2022-09-08T00:00:00.000Z",
                "status": "Not Started",
                "priority": "Low",
                "comment": "First BA Adhoc task Rec 1234",
                "assignedTo": "005xx000001YkA1AAK"
              },
              {
                "subject": "BA Adhoc Task Rec 232143",
                "dueDate": "2022-12-08T00:00:00.000Z",
                "status": "In Progress",
                "priority": "High",
                "comment": "Second Adhoc task Rec 121324325",
                "assignedTo": "005xx000001YkA1AAK"
              },
              {
                "subject": "BA Adhoc Task Rec 21325346457",
                "dueDate": "2022-11-08T00:00:00.000Z",
                "status": "Not Started",
                "priority": "Medium",
                "comment": "Third Adhoc task Rec 2324234235",
                "assignedTo": "005xx000001YkA1AAK"
              },
              {
                "subject": "BA Adhoc Task Rec 1342432423",
                "dueDate": "2022-08-10T00:00:00.000Z",
                "status": "Not Started",
                "priority": "High",
                "comment": "Fourth Adhoc task Rec 2343242345",
                "assignedTo": "005xx000001YkA1AAK"
              }
            ]
          },
          "tasks": {
            "records": [
              {
                "subject": "Update CP Edit Benefit Task 440",
                "dueDate": "2022-19-08T00:00:00.000Z",
                "status": "Not Started",
                "priority": "Low",
                "comment": "Update CP Edit Task 123243124 comment",
                "assignedTo": "005xx000001YkA1AAK",
                "id": "00Txx000003rMTiEAM"
              },
              {
                "subject": "Update CP Edit Benefit Task 900",
                "dueDate": "2022-19-08T00:00:00.000Z",
                "status": "In Progress",
                "priority": "High",
                "comment": "Update CP Edit Benefit Task 12312312321 comment",
                "assignedTo": "005xx000001YkA1AAK",
                "id": "00Txx000003rMThEAM"
              }
            ]
          }
        }
      }
    ]
  },
  "customFields": {
    "records": []
  },
  "carePlanTasks": {
    "excludedTasks": {
      "tasks": [
        "00Txx000003rMTnEAM",
        "00Txx000003rMTUEA2",
        "00Txx000003rMTVEA2"
      ]
    },
    "adhocTasks": {
      "records": [
        {
          "subject": "Adhoc Task Update CP 121312321",
          "dueDate": "2022-08-09T00:00:00.000Z",
          "status": "In Progress",
          "priority": "Low",
          "comment": "Adhoc Task Update CP 121312321",
          "assignedTo": "005xx000001YkA1AAK"
        },
        {
          "subject": "Adhoc Task Update CP wdsf12312321",
          "dueDate": "2022-08-31T00:00:00.000Z",
          "status": "Not Started",
          "priority": "Low",
          "comment": "Adhoc Task Update CP wdsf12312321",
          "assignedTo": "005xx000001YkA1AAK"
        },
        {
          "subject": "Adhoc Task Update CP 21321312sdsd",
          "dueDate": "2022-08-08T00:00:00.000Z",
          "status": "Not Started",
          "priority": "Low",
          "comment": "Adhoc Task Update CP 21321312sdsd",
          "assignedTo": "005xx000001YkA1AAK"
        }
      ]
    },
    "tasks": {
      "records": [
        {
          "subject": "Update CP Edit Task One",
          "dueDate": "2022-19-08T00:00:00.000Z",
          "status": "Completed",
          "priority": "High",
          "comment": "Update CP Edit Task One",
          "assignedTo": "005xx000001YkA1AAK",
          "id": "00Txx000003rMTWEA2"
        }
      ]
    }
  }
}
```

## Response Body for PATCH

[Generic Output](https://developer.salesforce.com/docs/industries/public-sector-dev/responses/connect-responses-generic-output.md)

