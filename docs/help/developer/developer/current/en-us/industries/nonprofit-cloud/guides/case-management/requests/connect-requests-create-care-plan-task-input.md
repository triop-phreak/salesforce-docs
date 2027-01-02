---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 28478eeb7be83acbdd20d41f10b8adb432c9909b5df32591e4a6b41012719022
title: Create Care Plan Tasks Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/case-management/requests/connect-requests-create-care-plan-task-input.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-requests-create-care-plan-task-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ec6b5b08b68429863dc9570374802999b0d3f65ccd2e408272166334a86600a0
products:
  - Nonprofit
---

# Create Care Plan Tasks Input

Input representation of the request to create care plan task.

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
