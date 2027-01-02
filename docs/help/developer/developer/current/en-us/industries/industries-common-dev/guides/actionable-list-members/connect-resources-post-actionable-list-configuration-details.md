---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b3530219c347ea25bc5c95060112faae64defc88d85645f0d27e0391a0f006ca
title: Actionable List Members Assignments Resource
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/actionable-list-members/connect-resources-post-actionable-list-configuration-details.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-post-actionable-list-configuration-details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 57599df7ed2d00b71ddf4d43f97848ef14104c3f6f922513a9b3d670d24fc1cd
products:
  - Industry Solutions
---

# Actionable List Members Assignments Resource

Update the priority and OmniScript key in the Actionable List object and update the assignee in the Actionable List Member object.

## Resource



```nolang
/connect/sales-excellence/actionable-list/assignment/{actionableListId}
```

The {actionableListId} parameter is the ID of the actionable list.

## Resource Example



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/sales-excellence/actionable-list/assignment/{actionableListId}
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

57.0

## Requires Chatter

No

## HTTP Methods

POST

## Request Body for POST

### JSON Example



```nolang

{
  "actionableListFields": {
    "priority": "medium",
    "omniScriptKey": "type/subtype/English",
    "sortField": "Phone",
    "sortOrder": "Ascending",
    "isAutoAssignmentAllowed": true
  },
  "actionableListMemberFields": {
    "assignee": {
      "type": "User",
      "name": "User1"
    }
  },
  "autoAssignee": {
    "type": "RecordOwner",
    "name": "RecordOwnerName"
  }
}
```

### Properties

| Name                         | Type                                                                                           | Description                                                                                        | Required or Optional | Available Version |
| ---------------------------- | ---------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `actionableListFields`       | [Actionable List Fields Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-actionable-list-fields-input.md)               | Details of the Actionable List fields                                                              | Required             | 57.0              |
| `actionableListMemberFields` | [Actionable List Member Fields Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-actionable-list-member-fields-input.md) | Details of the Actionable List Member fields                                                       | Required             | 57.0              |
| `autoAssignee`               | [Auto Assignee Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-auto-assignee-input.md)                                 | Details of the assignees to whom the new members in an actionable list are automatically assigned. | Optional             | 59.0              |

## Response Body for POST

[Assign Actionable List](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-assign-actionable-list.md)
