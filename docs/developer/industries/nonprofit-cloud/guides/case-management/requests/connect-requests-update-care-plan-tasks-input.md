---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fcc46ce61a37e5c3f055581ea9453378bde30ff6a8ca009f15940d7b1c670b5f
title: Update Care Plan Tasks Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/case-management/requests/connect-requests-update-care-plan-tasks-input.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-requests-update-care-plan-tasks-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 100f735af4c9812341834fa9d612df1978bab611e25002de7a970bd0d8bb9568
products:
  - Nonprofit
---

# Update Care Plan Tasks Input

Input representation of the request to update care plan task.

## Root XML Tag

`<CarePlanTasksInputRepresentation>`

## JSON Example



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

## Properties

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
