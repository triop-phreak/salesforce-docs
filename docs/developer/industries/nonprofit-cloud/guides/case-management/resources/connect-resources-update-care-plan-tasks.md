---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f9ca785b39e328add455c09cc9fb70982b1f920213ee82a155af5f824d2dd099
title: Update Care Plan Tasks
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/case-management/resources/connect-resources-update-care-plan-tasks.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-resources-update-care-plan-tasks.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9ec1fb4f2bca954e2955f74ffc2cd0a0bc3f5b7ace3433aebba2d08d5d2088b1
products:
  - Nonprofit
---

# Update Care Plan Tasks

Resource for updating care plan task.

## Resource



```nolang
/connect/careplan/care-plans/{carePlanId}/tasks
```

## Resource Example



```nolang
https://{yourInstance}.salesforce.com/services/data/v56.0/connect/careplan/care-plans/{carePlanId}/tasks
```

## Available Version

56.0

## HTTP Methods

PATCH

## Request Body for PATCH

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

## Response Body for PATCH

[Update Care Plan Task Output](https://developer.salesforce.com/docs/industries/nonprofit-cloud/responses/connect-responses-update-care-plan-task-output.md)
