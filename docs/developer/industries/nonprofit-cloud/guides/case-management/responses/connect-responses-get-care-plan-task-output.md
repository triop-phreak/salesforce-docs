---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 73f2a4bdd704b3af896170d35e29be884819c8a5b4135b11cec3ca23b4fb5691
title: Get Care Plan Tasks
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/case-management/responses/connect-responses-get-care-plan-task-output.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-responses-get-care-plan-task-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 51ff68fbfc0f394f2f58c2e828aba52e13287debaa50429068c620fb9de5a113
products:
  - Nonprofit
---

# Get Care Plan Tasks

Output representation of the request to get care plan task.

## JSON Example



```nolang
{
  "carePlanTasks": {
    "adhocTasks": {
      "records": [
        {
          "subject": "Adhoc Task 19087899",
          "dueDate": "2022-08-09T00:00:00.000Z",
          "status": "In Progress",
          "priority": "High",
          "comment": "First Adhoc task 19082343254325",
          "assignedTo": "005xx000001YkA1AAK"
        },
        {
          "subject": "Adhoc Task 290889999",
          "dueDate": "2022-08-31T00:00:00.000Z",
          "status": "Not Started",
          "priority": "High",
          "comment": "Second Adhoc task 29083424324",
          "assignedTo": "005xx000001YkA1AAK"
        },
        {
          "subject": "Adhoc Task 390821324324",
          "dueDate": "2022-08-08T00:00:00.000Z",
          "status": "Not Started",
          "priority": "Low",
          "comment": "Third Adhoc task 39082343243245",
          "assignedTo": "005xx000001YkA1AAK"
        }
      ]
    }
  }
}
```

## Properties

| Property Name | Type   | Description                                                                     | Filter Group and Version | Available Version |
| ------------- | ------ | ------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `subject`     | String | Subject of the task assigned to the care plan.                                  | Small, 56.0              | 56.0              |
| `dueDate`     | String | Due date of the task assigned to the care plan.                                 | Small, 56.0              | 56.0              |
| `status`      | String | Status of the task assigned to the care plan, such as In Progress or Completed. | Small, 56.0              | 56.0              |
| `priority`    | String | Priority of the task assigned to the care plan.                                 | Small, 56.0              | 56.0              |
| `comment`     | String | Comments made on the care plan task.                                            | Small, 56.0              | 56.0              |
| `assignedTo`  | String | ID of the user who is assigned the task.                                        | Small, 56.0              | 56.0              |
