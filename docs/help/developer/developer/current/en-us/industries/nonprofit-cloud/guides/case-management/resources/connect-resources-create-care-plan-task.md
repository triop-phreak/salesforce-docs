---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8f0e3adb4cdbebdcf8467cff7822c5a053b6fa63e55e0ad0169a3c0bfad94293
title: Create Care Plan Tasks
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/case-management/resources/connect-resources-create-care-plan-task.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-resources-create-care-plan-task.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ebb8dec23b2415e5b8f2babf8112e3cbf826751132b551ec24501cc50439fb3f
products:
  - Nonprofit
---

# Create Care Plan Tasks

Create tasks for the benefits, goals and also at a care plan level.

## Resource



```nolang
/connect/careplan/care-plans/${carePlanId}/tasks
```

## Resource Example



```nolang
https://{yourInstance}.salesforce.com/services/data/v56.0/connect/careplan/care-plans/{carePlanId}/tasks
```

## Available Version

56.0

## HTTP Methods

POST

## Request Body for POST

`<CarePlanTasksInputRepresentation>`

### JSON Example



```nolang

{
  "tasks": {
    "records": [
      {
        "subject": "Update CP Edit GOAL ASSIGNEMENT Task 990",
        "dueDate": "2023-19-08T00:00:00.000Z",
        "status": "Not Started",
        "priority": "Low",
        "comment": "Update CP Edit GOAL ASSIGNEMENT Task 990",
        "assignedTo": "005xx000001YkA1AAK",
        "id": "00Txx000003rMTcEAM"
      }
    ]
  }
}
```

### Properties

| Parameter Name | Type   | Description                                                                     | Required or Optional | Available Version |
| -------------- | ------ | ------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `carePlanId`   | String | ID of the care plan or case for a given care team.                              | Required             | 56.0              |
| `subject`      | String | Subject of the task assigned to the care plan.                                  | Optional             | 56.0              |
| `dueDate`      | String | Due date of the task assigned to the care plan.                                 | Optional             | 56.0              |
| `status`       | String | Status of the task assigned to the care plan, such as In Progress or Completed. | Optional             | 56.0              |
| `priority`     | String | Priority of the task assigned to the care plan.                                 | Optional             | 56.0              |
| `comment`      | String | Comments made on the care plan task.                                            | Optional             | 56.0              |
| `assignedTo`   | String | ID of the user who is assigned the task.                                        | Optional             | 56.0              |
| `id`           | String | ID of the task record assigned to the care plan.                                | Optional             | 56.0              |

## Response Body for POST

[Create Care Plan Task Output](https://developer.salesforce.com/docs/industries/nonprofit-cloud/responses/connect-responses-create-care-plan-task-output.md)
